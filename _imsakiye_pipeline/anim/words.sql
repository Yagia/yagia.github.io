-- Word timings for a narration stored by `eltts` (replace anim-<id>). Output: "word|start|end word|start|end ..."
with j as (select convert_from(decode(b64,'base64'),'utf8')::jsonb as a from social_audio where name='anim-<id>.json'),
c as (select ord, ch, (s::text)::numeric st, (e::text)::numeric en
      from j, jsonb_array_elements_text(a->'characters') with ordinality as x(ch, ord)
      join lateral (select a->'character_start_times_seconds'->(ord::int-1) s, a->'character_end_times_seconds'->(ord::int-1) e) y on true),
w as (select ord, ch, st, en, sum(case when ch ~ '\s' then 1 else 0 end) over (order by ord) wid from c)
select string_agg(word || '|' || s || '|' || e, ' ' order by wid) from (
  select wid, string_agg(ch, '' order by ord) word, round(min(st),2) s, round(max(en),2) e from w where ch !~ '\s' group by wid) q;
