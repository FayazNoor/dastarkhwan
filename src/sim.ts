// In-browser stand-in for Supabase, used only with ?sim to record the how-to-play walkthrough.
// Same shapes as the real tables and functions; nothing leaves the browser, nothing touches the real database.
type Row = Record<string, any>
type Listener = { table: string; cb: (p: { eventType: string; new: Row; old?: Row }) => void }

const ME = 'me'
const listeners: Listener[] = []
const emit = (table: string, eventType: string, row: Row) => listeners.filter((l) => l.table === table).forEach((l) => l.cb({ eventType, new: { ...row } }))
const now = () => new Date().toISOString()

const seed = (id: string, name: string, city: string, country: string, character: number, dish: string, cat: string, col: number, side: number, points: number) =>
  ({ id, name, city, country, character, dish, dish_category: cat, dish_emoji: null, col, side, points, created_at: now() })
const guests: Row[] = [
  seed('g1', 'Gul Khan', 'Peshawar', 'Pakistan', 6, 'Chapli kabab', 'Meat', 0, 0, 30),
  seed('g2', 'Ayesha', 'Lahore', 'Pakistan', 2, 'Kabuli pulao', 'Rice', 0, 1, 20),
  seed('g3', 'Baba Jan', 'Mardan', 'Pakistan', 1, 'Shami kabab', 'Meat', 1, 0, 25),
  seed('g4', 'Sana', 'Karachi', 'Pakistan', 9, 'Biryani', 'Rice', 1, 1, 15),
  seed('g5', 'Tom', 'London', 'United Kingdom', 10, 'Naan', 'Bread', 2, 0, 20),
  seed('g6', 'Bilal', 'Quetta', 'Pakistan', 8, 'Sajji', 'Meat', 2, 1, 35),
  seed('g7', 'Zarmina', 'Swat', 'Pakistan', 7, 'Gulab jamun', 'Sweet', 3, 0, 10),
]
// hidden plate answers: Zarmina (the seat you land opposite) offers, Tom grabs
const answers: Record<string, string> = { g1: 'offer', g2: 'offer', g3: 'offer', g4: 'grab', g5: 'grab', g6: 'offer', g7: 'offer' }
let rid = 100
const rounds: Row[] = []
const mkRound = (a: string, b: string, aa: string, ba: string, extra: Row = {}) => {
  const [ap, bp, oc] = aa === 'offer' && ba === 'offer' ? [10, 10, 'split'] : aa === 'grab' && ba === 'offer' ? [20, 5, 'a_grab'] : aa === 'offer' ? [5, 20, 'b_grab'] : [-5, -5, 'fall']
  const r = { id: ++rid, a, b, a_answer: aa, b_answer: ba, a_points: ap, b_points: bp, outcome: oc, elder: null, elder_line: null, created_at: now(), ...extra }
  rounds.push(r); return r
}
// some earlier rounds between other guests, so the numbers on the boards are alive
;[['g1', 'g2', 'offer', 'offer'], ['g3', 'g4', 'offer', 'grab'], ['g5', 'g6', 'grab', 'offer'], ['g1', 'g3', 'offer', 'offer'], ['g2', 'g6', 'offer', 'offer'], ['g4', 'g7', 'grab', 'offer'], ['g1', 'g6', 'offer', 'offer'], ['g2', 'g3', 'offer', 'offer']]
  .forEach(([a, b, x, y]) => mkRound(a, b, x, y))
const stains: Row[] = [{ id: 1, x: .55, y: .5 }]
const roti: Row[] = [{ guest_id: 'g6', score: 91.4 }, { guest_id: 'g2', score: 84.0 }, { guest_id: 'g5', score: 62.5 }]
let signedIn = false

const byId = (id: string) => guests.find((g) => g.id === id)!
const ELDER: Record<string, (me: Row, opp: Row) => [string, string]> = {
  split: (me, opp) => ['chacha', `${me.name} and ${opp.name}, half each? Very good. Let me tell you how sharing built my 1994 shop.`],
  a_grab: (me, opp) => ['ammi', `${opp.name} grabbed it while ${me.name} smiled politely. Beta, even Khala's son is faster.`],
  b_grab: (me, opp) => ['chacha', `${me.name}, you grabbed ${opp.name}'s kabab? In 1994 I lost a shop for less.`],
  fall: (me) => ['dadi', `Both grabbed, and now the dastarkhwan has a stain forever. Hai, ${me.name}, hai.`],
}

function stats() {
  const d = rounds.flatMap((r) => [{ who: r.a, ans: r.a_answer, toward: r.b }, { who: r.b, ans: r.b_answer, toward: r.a }])
  const foreign = d.filter((x) => (byId(x.toward)?.country || 'Pakistan') !== 'Pakistan')
  const per: Record<string, { n: number; o: number }> = {}
  d.forEach((x) => { per[x.who] ??= { n: 0, o: 0 }; per[x.who].n++; if (x.ans === 'offer') per[x.who].o++ })
  const hosts = Object.entries(per).filter(([, v]) => v.n >= 3).map(([id, v]) => ({ name: byId(id).name, city: byId(id).city, character: byId(id).character, rounds: v.n, rate: Math.round(100 * v.o / v.n) }))
    .sort((a, b) => b.rate - a.rate || b.rounds - a.rounds)
  return { decisions: d.length, offers: d.filter((x) => x.ans === 'offer').length, foreign_decisions: foreign.length, foreign_offers: foreign.filter((x) => x.ans === 'offer').length, hosts }
}

function scoreRoti(pts: number[][]): number {
  const n = pts.length; if (n < 20) return 0
  const cx = pts.reduce((s, p) => s + p[0], 0) / n, cy = pts.reduce((s, p) => s + p[1], 0) / n
  const radii = pts.map(([x, y]) => Math.hypot(x - cx, y - cy)); const mean = radii.reduce((s, r) => s + r, 0) / n
  if (mean < 10) return 0
  const cv = Math.sqrt(radii.reduce((s, r) => s + (r - mean) ** 2, 0) / n) / mean
  const gap = Math.hypot(pts[0][0] - pts[n - 1][0], pts[0][1] - pts[n - 1][1]) / mean
  const bins = new Set(pts.map(([x, y]) => Math.floor(((Math.atan2(y - cy, x - cx) + Math.PI) / (2 * Math.PI)) * 36) % 36))
  let s = 100 - cv * 200 - Math.max(0, gap - .25) * 40; s *= Math.min(1, bins.size / 36 / .9) ** 2
  return Math.round(Math.max(0, Math.min(100, s)) * 10) / 10
}

function play(mode: string, answer: string, oppId?: string) {
  const me = byId(ME)
  if (mode === 'plate') {
    answers[ME] = answer
    const opp = guests.find((g) => g.col === me.col && g.side !== me.side)
    if (!opp || !answers[opp.id] || rounds.some((r) => [r.a, r.b].includes(opp.id) && [r.a, r.b].includes(ME))) return { round: null }
    return { round: settle(opp, answer) }
  }
  return { round: settle(byId(oppId!), answer) }
}
function settle(opp: Row, answer: string) {
  const r = mkRound(opp.id, ME, answers[opp.id], answer)
  opp.points += r.a_points; byId(ME).points += r.b_points
  emit('guests', 'UPDATE', opp); emit('guests', 'UPDATE', byId(ME))
  if (r.outcome === 'fall') { const s = { id: stains.length + 1, x: .3, y: .45 }; stains.push(s); emit('stains', 'INSERT', s) }
  return r
}

class Query {
  private filters: [string, any][] = []; private patch: Row | null = null; private single = false; private table: string
  constructor(table: string) { this.table = table }
  select() { return this } order() { return this } limit() { return this }
  eq(col: string, val: any) { this.filters.push([col, val]); return this }
  update(p: Row) { this.patch = p; return this }
  maybeSingle() { this.single = true; return this }
  then(res: (v: any) => any, rej?: (e: any) => any) { return Promise.resolve().then(() => this.run()).then(res, rej) }
  private run() {
    if (this.patch && this.table === 'guests') {
      const g = byId(this.filters.find(([c]) => c === 'id')?.[1]); Object.assign(g, this.patch); emit('guests', 'UPDATE', g); return { data: null, error: null }
    }
    const t = this.table
    if (t === 'guests') return { data: guests.map((g) => ({ ...g })), error: null }
    if (t === 'stains') return { data: [...stains], error: null }
    if (t === 'roti') return { data: [...roti].sort((a, b) => b.score - a.score), error: null }
    if (t === 'answers') return { data: answers[ME] && signedIn ? { answer: answers[ME] } : null, error: null }
    if (t === 'rounds') return { data: signedIn ? rounds.filter((r) => r.a === ME || r.b === ME) : [], error: null }
    return { data: this.single ? null : [], error: null }
  }
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
export const sim: any = {
  from: (t: string) => new Query(t),
  auth: {
    getSession: async () => ({ data: { session: signedIn ? { user: { id: ME } } : null } }),
    signInAnonymously: async () => { signedIn = true; return { data: { user: { id: ME } }, error: null } },
  },
  rpc: async (name: string, args: Row) => {
    if (name === 'stats') return { data: stats(), error: null }
    if (name === 'sit') {
      const waiting = guests.find((g) => !guests.some((o) => o.col === g.col && o.side !== g.side))
      const me = seed(ME, args.p_name, 'Peshawar', 'Pakistan', 0, '', '', waiting ? waiting.col : 4, waiting ? 1 - waiting.side : 0, 0)
      Object.assign(me, { dish: null, dish_category: null })
      guests.push(me); emit('guests', 'INSERT', me); return { data: { ...me }, error: null }
    }
    return { data: null, error: null }
  },
  functions: {
    invoke: async (name: string, { body }: { body: Row }) => {
      await wait(350)
      if (name === 'play') return { data: play(body.mode, body.answer, body.opponent_id), error: null }
      if (name === 'elder') {
        await wait(900); const r = rounds.find((x) => x.id === body.round_id)!; const me = byId(ME), opp = byId(r.a === ME ? r.b : r.a)
        const [elder, line] = ELDER[r.outcome](me, opp); r.elder = elder; r.elder_line = line; return { data: { elder, line }, error: null }
      }
      if (name === 'dish-check') { const me = byId(ME); Object.assign(me, { dish: body.name, dish_category: 'Other', dish_emoji: '🍽️', dish_desc: 'A home recipe the guest swears is famous in their family.', dish_warm: true }); emit('guests', 'UPDATE', me); return { data: { ok: true }, error: null } }
      if (name === 'roti') {
        const score = scoreRoti(body.points); roti.push({ guest_id: ME, score }); emit('roti', 'INSERT', { guest_id: ME, score })
        const result = score >= 90 ? 'puffed' : score >= 70 ? 'cloud' : 'burnt'
        const comment = { puffed: 'Mashallah, it puffed!\nNow show the khandaan.', cloud: 'Beta, this is a cloud.\nKhala\'s daughter\nmakes rounder ones.', burnt: 'Is this a roti\nor a map of Swat?\nAgain. Now.' }[result]
        return { data: { score, comment, result }, error: null }
      }
      return { data: null, error: null }
    },
  },
  channel: () => { const ch: any = { on: (_t: string, f: { table: string }, cb: Listener['cb']) => { listeners.push({ table: f.table, cb }); return ch }, subscribe: () => ch }; return ch },
  removeChannel: () => {},
}
