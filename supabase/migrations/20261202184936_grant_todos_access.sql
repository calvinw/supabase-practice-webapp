-- Let signed-in people use the todos table. The rules in the first migration
-- still decide which rows (their own) they may see and change.
grant select, insert, update, delete on public.todos to authenticated;
