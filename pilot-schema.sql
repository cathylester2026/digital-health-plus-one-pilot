-- Dedicated +ONE tables; reviewed for an approved, retired AIMedX Hybrid database.
begin;
-- Preserve retired game rows and table definitions; lock browser clients out.
revoke all on public.hybrid_sessions,public.hybrid_participants,public.hybrid_responses from public,anon,authenticated;
create policy archived_no_client_access on public.hybrid_sessions as restrictive for all to anon,authenticated using (false) with check (false);
create policy archived_no_client_access on public.hybrid_participants as restrictive for all to anon,authenticated using (false) with check (false);
create policy archived_no_client_access on public.hybrid_responses as restrictive for all to anon,authenticated using (false) with check (false);

create table public.pilot_members (
 user_id uuid primary key references auth.users(id) on delete cascade,
 role text not null check (role in ('tester','admin'))
);
create table public.pilot_feedback (
 user_id uuid not null references auth.users(id) on delete cascade,
 task text not null check (task in ('translate','briefs','engage','futures','game','feedback')),
 role text not null check (role in ('Leadership','Account owner','Practitioner','Business development','Digital health practitioner','Other')),
 outcome text not null check (outcome in ('Improved a conversation','Identified a possible engagement','Identified a design question','Found a reusable resource','No clear benefit yet')),
 scores integer[] not null check (array_ndims(scores)=1 and cardinality(scores)=4 and array_position(scores,null) is null and scores <@ array[1,2,3,4,5]),
 note text not null default '' check (char_length(note)<=750),
 primary key(user_id,task)
);
create table public.pilot_events (
 user_id uuid not null references auth.users(id) on delete cascade,
 day date not null default (now() at time zone 'utc')::date check (day = (now() at time zone 'utc')::date),
 resource text not null check(resource in ('home','briefs','futures','translate','engage','game','feedback','email')),
 kind text not null check(kind in ('open','download')),
 primary key(user_id,day,resource,kind)
);
alter table public.pilot_members enable row level security;
alter table public.pilot_feedback enable row level security;
alter table public.pilot_events enable row level security;
revoke all on public.pilot_members,public.pilot_feedback,public.pilot_events from public,anon,authenticated;
grant select on public.pilot_members to authenticated;
grant select,insert,update on public.pilot_feedback to authenticated;
grant select,insert on public.pilot_events to authenticated;
create policy member_self on public.pilot_members for select to authenticated using (user_id=(select auth.uid()));
create policy feedback_read on public.pilot_feedback for select to authenticated using (
 exists (select 1 from public.pilot_members m where m.user_id=(select auth.uid()) and (m.role='admin' or pilot_feedback.user_id=m.user_id))
);
create policy feedback_insert on public.pilot_feedback for insert to authenticated with check (
 user_id=(select auth.uid()) and exists (select 1 from public.pilot_members m where m.user_id=(select auth.uid()))
);
create policy feedback_update on public.pilot_feedback for update to authenticated using (
 user_id=(select auth.uid()) and exists (select 1 from public.pilot_members m where m.user_id=(select auth.uid()))
) with check (
 user_id=(select auth.uid()) and exists (select 1 from public.pilot_members m where m.user_id=(select auth.uid()))
);
create policy event_read on public.pilot_events for select to authenticated using (
 exists (select 1 from public.pilot_members m where m.user_id=(select auth.uid()) and (m.role='admin' or pilot_events.user_id=m.user_id))
);
create policy event_insert on public.pilot_events for insert to authenticated with check (
 user_id=(select auth.uid()) and exists (select 1 from public.pilot_members m where m.user_id=(select auth.uid()))
);
commit;
