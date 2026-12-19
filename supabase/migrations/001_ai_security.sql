create table if not exists public.ai_daily_budget (
    usage_date date primary key,
    reserved_micros bigint not null default 0,
    request_count integer not null default 0
);

create table if not exists public.ai_rate_limits (
    ip_hash text not null,
    window_start timestamptz not null,
    request_count integer not null default 0,
    primary key (ip_hash, window_start)
);

alter table public.ai_daily_budget
enable row level security;

alter table public.ai_rate_limits
enable row level security;

revoke all on public.ai_daily_budget
from anon, authenticated;

revoke all on public.ai_rate_limits
from anon, authenticated;

create or replace function public.reserve_ai_request(
    p_ip_hash text,
    p_daily_limit_micros bigint
)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
    v_today date :=
        (now() at time zone 'UTC')::date;

    v_window timestamptz :=
        date_trunc('minute', now());

    v_reservation bigint := 500000;

    v_rows integer;
begin
    if p_ip_hash is null
       or p_ip_hash !~ '^[a-f0-9]{64}$' then
        return 'invalid_request';
    end if;

    if p_daily_limit_micros is null
       or p_daily_limit_micros < 500000
       or p_daily_limit_micros > 5000000 then
        return 'invalid_budget';
    end if;

    insert into public.ai_rate_limits as limits (
        ip_hash,
        window_start,
        request_count
    )
    values (
        p_ip_hash,
        v_window,
        1
    )
    on conflict (ip_hash, window_start)
    do update set
        request_count = limits.request_count + 1
    where limits.request_count < 3;

    get diagnostics v_rows = row_count;

    if v_rows = 0 then
        return 'rate_limited';
    end if;

    insert into public.ai_daily_budget as budget (
        usage_date,
        reserved_micros,
        request_count
    )
    values (
        v_today,
        v_reservation,
        1
    )
    on conflict (usage_date)
    do update set
        reserved_micros =
            budget.reserved_micros + v_reservation,
        request_count = budget.request_count + 1
    where
        budget.reserved_micros + v_reservation
        <= p_daily_limit_micros;

    get diagnostics v_rows = row_count;

    if v_rows = 0 then
        return 'daily_limit_reached';
    end if;

    return 'allowed';
end;
$$;

revoke execute on function
public.reserve_ai_request(text, bigint)
from public, anon, authenticated;

grant execute on function
public.reserve_ai_request(text, bigint)
to service_role;