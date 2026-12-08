-- TAHT SAVASLARI: Supabase SQL Editor'de bir kez çalıştırın.
create extension if not exists pgcrypto;
create table if not exists public.ts_rooms (
 room_code text primary key,
 state jsonb not null,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
alter table public.ts_rooms enable row level security;
revoke all on public.ts_rooms from anon, authenticated;

create or replace function public.ts_public_state(s jsonb) returns jsonb
language sql immutable as $$
 select s - 'tokens' || jsonb_build_object('players',(
   select jsonb_agg(jsonb_build_object('name',p->>'name','budget',(p->>'budget')::int,'roster',p->'roster'))
   from jsonb_array_elements(s->'players') as x(p)
 ))
$$;

create or replace function public.ts_create_room(p_name text,p_deck jsonb)
returns jsonb language plpgsql security definer set search_path=public,extensions as $$
declare c text; t text:=gen_random_uuid()::text; s jsonb;
begin
 if jsonb_array_length(p_deck)<>13 then raise exception 'Karakter havuzu 13 isim olmalı.'; end if;
 loop c:=upper(substr(encode(gen_random_bytes(4),'hex'),1,6)); exit when not exists(select 1 from ts_rooms where room_code=c); end loop;
 s:=jsonb_build_object('phase','waiting','players',jsonb_build_array(jsonb_build_object('name',left(coalesce(nullif(trim(p_name),''),'Oyuncu 1'),18),'budget',20,'roster','[]'::jsonb)),'tokens',jsonb_build_array(t),'deck',p_deck,'index',0,'turn',0,'bid',0,'leader',null,'passed','[]'::jsonb,'battle_result',null);
 insert into ts_rooms(room_code,state) values(c,s);
 return jsonb_build_object('room_code',c,'player_token',t,'state',ts_public_state(s));
end $$;

create or replace function public.ts_join_room(p_room_code text,p_name text)
returns jsonb language plpgsql security definer set search_path=public as $$
declare r ts_rooms%rowtype; t text:=gen_random_uuid()::text; s jsonb;
begin
 select * into r from ts_rooms where room_code=upper(trim(p_room_code)) for update;
 if not found then raise exception 'Bu oda bulunamadı.'; end if;
 if jsonb_array_length(r.state->'players')<>1 or r.state->>'phase'<>'waiting' then raise exception 'Oda dolu veya oyun başlamış.'; end if;
 s:=r.state;
 s:=jsonb_set(s,'{players}',(s->'players')||jsonb_build_array(jsonb_build_object('name',left(coalesce(nullif(trim(p_name),''),'Oyuncu 2'),18),'budget',20,'roster','[]'::jsonb)));
 s:=jsonb_set(s,'{tokens}',(s->'tokens')||to_jsonb(t));
 s:=jsonb_set(s,'{phase}',to_jsonb('auction'::text));
 update ts_rooms set state=s,updated_at=now() where room_code=r.room_code;
 return jsonb_build_object('room_code',r.room_code,'player_token',t,'state',ts_public_state(s));
end $$;

create or replace function public.ts_get_room(p_room_code text,p_player_token text)
returns jsonb language plpgsql security definer set search_path=public as $$
declare s jsonb;
begin select state into s from ts_rooms where room_code=upper(trim(p_room_code));
 if s is null then raise exception 'Oda bulunamadı.'; end if;
 if not exists(select 1 from jsonb_array_elements_text(s->'tokens') as x(val) where val=p_player_token) then raise exception 'Oda erişim anahtarı geçersiz.'; end if;
 return ts_public_state(s);
end $$;

create or replace function public.ts_game_action(p_room_code text,p_player_token text,p_action text)
returns jsonb language plpgsql security definer set search_path=public as $$
declare r ts_rooms%rowtype; s jsonb; p int; other int; bid int; lead int; passed jsonb; players jsonb; deck jsonb; idx int;
begin
 select * into r from ts_rooms where room_code=upper(trim(p_room_code)) for update;
 if not found then raise exception 'Oda bulunamadı.'; end if; s:=r.state;
 select ordinality::int-1 into p from jsonb_array_elements_text(s->'tokens') with ordinality x(val,ordinality) where val=p_player_token;
 if p is null then raise exception 'Oda erişim anahtarı geçersiz.'; end if;
 if s->>'phase'<>'auction' then raise exception 'Açık artırma aktif değil.'; end if;
 if (s->>'turn')::int<>p then raise exception 'Sıra rakibinde.'; end if;
 players:=s->'players'; deck:=s->'deck';idx:=(s->>'index')::int;bid:=(s->>'bid')::int;lead:=case when s->'leader'='null'::jsonb then -1 else (s->>'leader')::int end;passed:=s->'passed';other:=1-p;
 if p_action='bid' then
  if exists(select 1 from jsonb_array_elements(players) with ordinality x(v,n) where n=p+1 and jsonb_array_length(v->'roster')>=5) then raise exception 'Beş komutanın zaten var.'; end if;
  if ((players->p->>'budget')::int)<bid+1+(4-jsonb_array_length(players->p->'roster')) then raise exception 'Kalan komutanların için en az birer altın ayırmalısın.'; end if;
  bid:=bid+1;lead:=p;passed:='[]'::jsonb;s:=jsonb_set(s,'{bid}',to_jsonb(bid));s:=jsonb_set(s,'{leader}',to_jsonb(lead));s:=jsonb_set(s,'{passed}',passed);s:=jsonb_set(s,'{turn}',to_jsonb(other));
  if jsonb_array_length(players->other->'roster')>=5 then p_action:='close_sale'; end if;
 elsif p_action='pass' then
  if passed @> jsonb_build_array(p) then raise exception 'Bu tur zaten pas geçtin.'; end if;
  passed:=passed||to_jsonb(p);s:=jsonb_set(s,'{passed}',passed);
  if lead>=0 then
    if lead<>p then p_action:='close_sale'; else raise exception 'Teklif lideri pas geçemez.'; end if;
  elsif jsonb_array_length(passed)=2 then
   if jsonb_array_length(deck)-idx-1 < (5-jsonb_array_length(players->0->'roster'))+(5-jsonb_array_length(players->1->'roster')) then p_action:='forced_sale'; else p_action:='skip'; end if;
  else s:=jsonb_set(s,'{turn}',to_jsonb(other));
  end if;
 else raise exception 'Bilinmeyen hamle.'; end if;
 if p_action in ('close_sale','skip','forced_sale') then
  if p_action='forced_sale' then
   if jsonb_array_length(players->0->'roster')<=jsonb_array_length(players->1->'roster') then lead:=0; else lead:=1; end if;
   players:=jsonb_set(players,array[lead::text,'roster'],(players->lead->'roster')||jsonb_build_array(deck->idx));
  elsif p_action='close_sale' and lead>=0 then
   players:=jsonb_set(players,array[lead::text,'budget'],to_jsonb((players->lead->>'budget')::int-bid));
   players:=jsonb_set(players,array[lead::text,'roster'],(players->lead->'roster')||jsonb_build_array(deck->idx));
  end if;
  idx:=idx+1;bid:=0;lead:=-1;passed:='[]'::jsonb;
  if jsonb_array_length(players->0->'roster')>=5 then p:=1; elsif jsonb_array_length(players->1->'roster')>=5 then p:=0; else p:=0; end if;
  if jsonb_array_length(players->0->'roster')=5 and jsonb_array_length(players->1->'roster')=5 then s:=jsonb_set(s,'{phase}',to_jsonb('battle'::text));
  elsif idx>=jsonb_array_length(deck) then s:=jsonb_set(s,'{phase}',to_jsonb('battle'::text));
  else s:=jsonb_set(s,'{turn}',to_jsonb(p)); end if;
  s:=jsonb_set(s,'{index}',to_jsonb(idx));s:=jsonb_set(s,'{bid}',to_jsonb(0));s:=jsonb_set(s,'{leader}','null'::jsonb);s:=jsonb_set(s,'{passed}','[]'::jsonb);
 end if;
 s:=jsonb_set(s,'{players}',players);
 update ts_rooms set state=s,updated_at=now() where room_code=r.room_code;
 return ts_public_state(s);
end $$;

create or replace function public.ts_resolve_battle(p_room_code text,p_player_token text)
returns jsonb language plpgsql security definer set search_path=public as $$
declare r ts_rooms%rowtype;s jsonb; p int; players jsonb; scores numeric[]; logs jsonb; win int; losses int[]; remaining int[]; result jsonb; i int; roster jsonb; v_score numeric;
begin
 select * into r from ts_rooms where room_code=upper(trim(p_room_code)) for update;
 if not found then raise exception 'Oda bulunamadı.'; end if;s:=r.state;
 select ordinality::int-1 into p from jsonb_array_elements_text(s->'tokens') with ordinality x(val,ordinality) where val=p_player_token;
 if p is null then raise exception 'Oda erişim anahtarı geçersiz.'; end if;
 if s->>'phase'<>'battle' then raise exception 'Savaş aşamasında değil.'; end if;
 if s->'battle_result'<>'null'::jsonb then return ts_public_state(s); end if;
 players:=s->'players';scores:=array[0::numeric,0::numeric];
 for i in 0..1 loop
  roster:=players->i->'roster';
  if jsonb_array_length(roster)<>5 then raise exception 'Her oyuncunun beş komutanı olmalı.'; end if;
  select avg(((c->4->>0)::numeric*.20)+((c->4->>1)::numeric*.23)+((c->4->>2)::numeric*.16)+((c->4->>3)::numeric*.17)+((c->4->>4)::numeric*.24)) into v_score from jsonb_array_elements(roster) as x(c);
  scores[i+1]:=v_score+(random()*8-4);
 end loop;
 win:=case when scores[1]>=scores[2] then 0 else 1 end;
 losses:=array[0,0];remaining:=array[0,0];
 for i in 0..1 loop
  if i=win then losses[i+1]:=round(50000*least(.30,greatest(.025,.12+abs(scores[1]-scores[2])*.006)))::int; else losses[i+1]:=round(50000*least(.30,greatest(.025,.12+abs(scores[1]-scores[2])*.006))*.58)::int; end if;
  remaining[i+1]:=50000-losses[i+1];
 end loop;
 logs:=jsonb_build_array(
 jsonb_build_object('title','İlk temas','text','Öncü birlikler düz ovada karşı karşıya geldi.','outcome','İlk hatlar çarpıştı.'),
 jsonb_build_object('title','Ana çatışma','text','Merkez kuvvetleri ve kanatlar savaşa girdi.','outcome','Komutanların taktik puanları etkili oldu.'),
 jsonb_build_object('title','Son hamle','text','Ordular son kuvvetlerini kullandı.','outcome','Savaş sona erdi.'));
 result:=jsonb_build_object('winner',win,'scores',jsonb_build_array(round(scores[1],1),round(scores[2],1)),'losses',to_jsonb(losses),'remaining',to_jsonb(remaining),'logs',logs);
 s:=jsonb_set(s,'{battle_result}',result);update ts_rooms set state=s,updated_at=now() where room_code=r.room_code;
 return ts_public_state(s);
end $$;

grant execute on function public.ts_create_room(text,jsonb) to anon,authenticated;
grant execute on function public.ts_join_room(text,text) to anon,authenticated;
grant execute on function public.ts_get_room(text,text) to anon,authenticated;
grant execute on function public.ts_game_action(text,text,text) to anon,authenticated;
grant execute on function public.ts_resolve_battle(text,text) to anon,authenticated;
