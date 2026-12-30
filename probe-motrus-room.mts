/* The Count That Locks, held to the MOTRUS page it rehearses (src/content/practice/motrus-rehearsal.ts).
   The room has one decision for each of the eight attacks under "Built To Hold Under Pressure", and each rule is
   the strongest answer exactly once, in the page's own words. Every decision also offers one rule that answers a
   different attack (it scores nothing) and two moves made under pressure (they score below nothing). Every decision
   has three authored voices from the room's own seats. The page's door into the room names the room's title and
   address, and the room's words carry no dashes.
   Run: npx tsx probe-motrus-room.mts */
(globalThis as any).self = globalThis;
const { FULL } = await import('./src/content/full');
const { COUNSEL_AUTHORED } = await import('./src/content/counsel/index');
const { DEF } = await import('./src/motrus/defense-copy');

const problems: string[] = [];
const ok = (c: boolean, m: string) => { if (!c) problems.push(m); };
const ID = 'sim-motrus-count-that-locks';
const room = (FULL.sims as any[]).find(m => m.id === ID);
const rules: string[] = DEF.holds.rows.map((r: any) => r.d);

if (!room) problems.push('the room ' + ID + ' is not among the rooms');
else {
  ok(room.chapterId === 'ch-intuition', 'the room stands on THE HONEST GRAPH (ch-intuition), not ' + room.chapterId);
  const calls = room.injects.filter((i: any) => i.decision).map((i: any) => i.decision);
  ok(calls.length === rules.length, 'one decision for each of the ' + rules.length + ' attacks: found ' + calls.length);
  const bestRules = new Map<number, string>();
  for (const d of calls) {
    const best = d.options.filter((o: any) => o.isBest);
    ok(d.options.length === 4, d.id + ': four options');
    ok(best.length === 1 && best[0].score === 3, d.id + ': one strongest answer, scored 3');
    const k = best[0] ? rules.indexOf(best[0].label) : -1;
    ok(k >= 0, d.id + ': the strongest answer is a rule from the page, word for word');
    if (k >= 0) { ok(!bestRules.has(k), 'rule ' + (k + 1) + ' is the strongest answer twice: ' + bestRules.get(k) + ' and ' + d.id); bestRules.set(k, d.id); }
    const other = d.options.filter((o: any) => !o.isBest && rules.includes(o.label));
    ok(other.length === 1 && other[0].score === 0, d.id + ': one rule that answers a different attack, scored 0');
    const moves = d.options.filter((o: any) => !rules.includes(o.label));
    ok(moves.length === 2 && moves.every((o: any) => o.score < 0), d.id + ': two moves made under pressure, each scored below 0');
    ok(d.prompt === 'Which rule holds this?', d.id + ': asks which rule holds it');
    const c = COUNSEL_AUTHORED.find((x: any) => x.simId === ID && x.decisionId === d.id);
    ok(!!c && c.voices.length === 3, d.id + ': three authored voices');
    for (const v of c?.voices || []) ok(room.roles.includes(v.member), d.id + ': ' + v.member + ' speaks from a seat the room has');
  }
  ok(bestRules.size === rules.length, 'every rule on the page is the strongest answer once: ' + bestRules.size + ' of ' + rules.length);
  ok(room.scoring.reduce((n: number, s: any) => n + s.weight, 0) === 100, 'the scoring weights add to 100');
  const words = JSON.stringify({ room, counsel: COUNSEL_AUTHORED.filter((x: any) => x.simId === ID) });
  ok(!/[\u2013\u2014]/.test(words), 'no dash in the room or its counsel');
  const door = (DEF.holds as any).room;
  ok(!!door && door.title === room.title && door.href === '/#/room/' + ID, 'the page\u2019s door names the room: ' + JSON.stringify(door));
}

console.log('rules ' + rules.length + ' | decisions ' + (room ? room.injects.filter((i: any) => i.decision).length : 0) + ' | injects ' + (room?.injects.length || 0));
console.log(problems.length ? 'PROBLEMS (' + problems.length + ')\n' + problems.map(p => ' - ' + p).join('\n') : 'PROBLEMS (0)');
process.exit(problems.length ? 1 : 0);
