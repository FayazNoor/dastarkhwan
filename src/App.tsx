import { useEffect, useMemo, useRef, useState } from 'react'
import { Trophy, User, Share2, Search, X, Volume2, VolumeX, CircleHelp } from 'lucide-react'
import { supabase } from './supabase'
import { MENU, ALL_DISHES, INFO, slug } from './dishes'
import Character from './Character'
import Rig from './Rig'

const guestArt = (i: number) => `/art/guests/g${String(((i % 12) + 12) % 12).padStart(2, '0')}`
import './cloth.css'

type Guest = {
  id: string; name: string; city: string | null; country: string | null; character: number
  dish: string | null; dish_category: string | null; dish_emoji: string | null; dish_desc?: string | null; dish_warm?: boolean | null
  col: number; side: number; points: number; created_at: string
}
type Round = {
  id: number; a: string; b: string; a_answer: string; b_answer: string
  a_points: number; b_points: number; outcome: string; elder: string | null; elder_line: string | null; created_at: string
}
type Stats = { decisions: number; offers: number; foreign_decisions: number; foreign_offers: number; hosts: { name: string; city: string | null; character: number; rounds: number; rate: number }[] }
type Sheet = null | 'name' | 'dish' | 'answer' | 'visit' | 'profile' | 'boards' | 'ratio' | 'roti'

const COL_W = 170
// design preview only: ?reveal=split|fall|grab|lost shows the reveal with a fake round (id -1, never stored)
const DEBUG = new URLSearchParams(location.search)
const DEMO_REVEAL: Round | null = DEBUG.get('reveal') ? (([x, y, px, py]) => ({ id: -1, a: 'demo', b: 'guest', a_answer: x, b_answer: y, a_points: px, b_points: py, outcome: '', elder: DEBUG.get('elder') || 'Dadi', elder_line: 'In my day we fought over the bones, and we said thank you.', created_at: '' }))(
  ({ split: ['offer', 'offer', 10, 10], fall: ['grab', 'grab', -5, -5], grab: ['grab', 'offer', 20, 5], lost: ['offer', 'grab', 5, 20] } as Record<string, [string, string, number, number]>)[DEBUG.get('reveal')!] || ['offer', 'offer', 10, 10]) : null
const pct = (a: number, b: number) => (b ? Math.round((100 * a) / b) : null)
const regionName = (code: string) => { try { return new Intl.DisplayNames(['en'], { type: 'region' }).of(code) || code } catch { return code } }

// one round from my side of the plate
function mine(r: Round, me: string) {
  const iAmA = r.a === me
  const myAns = iAmA ? r.a_answer : r.b_answer
  const theirAns = iAmA ? r.b_answer : r.a_answer
  return {
    opp: iAmA ? r.b : r.a, myAns, theirAns,
    myPts: iAmA ? r.a_points : r.b_points,
    kind: myAns === 'offer' && theirAns === 'offer' ? 'split' : myAns === 'grab' && theirAns === 'grab' ? 'fall' : myAns === 'grab' ? 'i_grabbed' : 'they_grabbed',
  }
}
function storyOf(r: Round, me: string, name: (id: string) => string) {
  const m = mine(r, me); const o = name(m.opp)
  if (m.kind === 'split') return `You and ${o} both offered. Half each. Suspiciously civil. +${m.myPts}`
  if (m.kind === 'they_grabbed') return `${o} grabbed it. You offered. Five points and the moral high ground. You cannot eat either. +${m.myPts}`
  if (m.kind === 'i_grabbed') return `You grabbed it. ${o} offered. Enjoy it while ${o} watches. +${m.myPts}`
  return `You and ${o} both grabbed. The kabab is on the floor. The stain is forever. ${m.myPts}`
}

// tiny sounds, muted by default
let audio: AudioContext | null = null
function beep(kind: 'clink' | 'thud') {
  audio ??= new AudioContext()
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime
  o.type = kind === 'clink' ? 'triangle' : 'sine'
  o.frequency.setValueAtTime(kind === 'clink' ? 2400 : 90, t)
  o.frequency.exponentialRampToValueAtTime(kind === 'clink' ? 1800 : 40, t + 0.25)
  g.gain.setValueAtTime(kind === 'clink' ? 0.15 : 0.5, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + (kind === 'clink' ? 0.4 : 0.3))
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + 0.5)
}

function DishPlate({ g, onOpen }: { g: Guest; onOpen: (g: Guest) => void }) {
  const [img, setImg] = useState(true)
  if (!g.dish) return <div className="dish"><div className="dish-plate bare" /><span className="dish-tag none">came empty-handed</span></div>
  const art = !g.dish_emoji && img
  return (
    <div className="dish tappable" title={`About ${g.dish}`} role="button" tabIndex={0}
      onClick={(e) => { e.stopPropagation(); onOpen(g) }} onKeyDown={(e) => { if (e.key === 'Enter') { e.stopPropagation(); onOpen(g) } }}>
      <div className={`dish-plate ${g.dish_emoji || art ? '' : 'noimg'}`} style={{ '--h': (g.dish.length * 37) % 50 - 25 } as React.CSSProperties}>
        {g.dish_emoji ? <span className="dish-emoji">{g.dish_emoji}</span>
          : img && <img src={`/art/dish/${slug(g.dish)}.webp`} alt="" width={64} height={64} onError={() => setImg(false)} />}
      </div>
      <span className="dish-tag">{g.dish}</span>
    </div>
  )
}

function KababPlate({ kind, anim }: { kind?: string; anim?: boolean }) {
  return (
    <div className="kabab-plate">
      {kind === 'split' ? <><div className="kabab half-left" /><div className="kabab half-right" /></>
        : kind === 'i_grabbed' ? <div className={`kabab ${anim ? 'slide-down' : 'gone'}`} />
        : kind === 'they_grabbed' ? <div className={`kabab ${anim ? 'slide-up' : 'gone'}`} />
        : kind === 'fall' ? <><div className="kabab fly" /><div className="stain" /></>
        : <div className="kabab" />}
      <div className={`bowl ${kind ? 'lifted' : ''}`} />
    </div>
  )
}

export default function App() {
  const [uid, setUid] = useState<string | null>(null)
  const [guests, setGuests] = useState<Guest[]>([])
  const [stains, setStains] = useState<{ id: number; x: number; y: number }[]>([])
  const [rounds, setRounds] = useState<Round[]>([])
  const [answer, setAnswer] = useState<string | null>(null)
  const [stats, setStats] = useState<Stats | null>(null)
  const [roti, setRoti] = useState<{ guest_id: string; score: number }[]>([])
  const [sheet, setSheet] = useState<Sheet>(DEBUG.get('sheet') as Sheet) // ?sheet=boards: design preview only
  const [poster, setPoster] = useState(!location.search.includes('table'))
  const [note, setNote] = useState('')
  const [dishView, setDishView] = useState<Guest | null>(null)
  const [reveal, setReveal] = useState<Round | null>(DEMO_REVEAL)
  const [target, setTarget] = useState<Guest | null>(null)
  const [busy, setBusy] = useState(false)
  const [muted, setMuted] = useState(true)
  const geo = useRef({ city: '', country: '' })
  const shown = useRef(new Set<number>())

  const me = guests.find((g) => g.id === uid) || null
  const byId = useMemo(() => new Map(guests.map((g) => [g.id, g])), [guests])
  const name = (id: string) => byId.get(id)?.name || 'someone'
  const toast = (t: string) => { setNote(t); setTimeout(() => setNote((n) => (n === t ? '' : n)), 4000) }

  const loadStats = () => supabase.rpc('stats').then(({ data }) => data && setStats(data))
  const loadRoti = () => supabase.from('roti').select('guest_id, score').order('score', { ascending: false }).limit(200).then(({ data }) => data && setRoti(data))

  // public table: guests, stains, numbers
  useEffect(() => {
    // design preview only: ?demo fills the cloth with made-up guests, locally, nothing is written
    if (DEBUG.has('me')) setUid('demo0')
    if (DEBUG.has('demo')) setGuests(['Gul Khan|Peshawar|Chapli Kabab', 'Ayesha|Lahore|Kabuli Pulao', 'Baba Jan|Mardan|', 'Sana|Karachi|Biryani', 'Tom|London|Shami Kabab', 'Zarmina|Swat|Kheer', 'Bilal|Quetta|Sajji'].map((t, i) => { const [name, city, dish] = t.split('|'); return { id: `demo${i}`, name, city, country: i === 4 ? 'United Kingdom' : 'Pakistan', character: [0, 1, 2, 9, 7, 4, 3][i], dish: dish || null, dish_category: 'Meat', dish_emoji: null, col: i >> 1, side: i & 1, points: 10 * i, created_at: '' } }))
    else supabase.from('guests').select('*').order('col').then(({ data }) => data && setGuests(data))
    supabase.from('stains').select('id,x,y').then(({ data }) => data && setStains(data))
    loadStats(); loadRoti()
    fetch('/api/geo').then((r) => r.json()).then((d) => { geo.current = { city: d.city, country: d.country ? regionName(d.country) : '' } }).catch(() => {})
    if (!DEBUG.has('me')) supabase.auth.getSession().then(({ data }) => setUid(data.session?.user.id ?? null))
    let t: number | undefined
    const ch = supabase.channel('cloth')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'guests' }, (p) => {
        const g = p.new as Guest
        setGuests((list) => (p.eventType === 'DELETE' ? list.filter((x) => x.id !== (p.old as Guest).id) : [...list.filter((x) => x.id !== g.id), g]))
        clearTimeout(t); t = window.setTimeout(loadStats, 800)
      })
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'stains' }, (p) => setStains((s) => [...s, p.new as { id: number; x: number; y: number }]))
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'roti' }, loadRoti)
      .subscribe()
    return () => { supabase.removeChannel(ch) }
  }, [])

  // my private things: my plate answer and my rounds (RLS keeps everyone else's hidden)
  useEffect(() => {
    if (!uid) return
    supabase.from('answers').select('answer').maybeSingle().then(({ data }) => setAnswer(data?.answer ?? null))
    supabase.from('rounds').select('*').order('id').then(({ data }) => {
      if (!data) return
      setRounds(data)
      data.forEach((r) => shown.current.add(r.id))
      const seen = Number(localStorage.getItem('seen') || 0)
      const missed = data.filter((r) => r.id > seen && r.a === uid)
      if (missed.length) toast(`While you were away: ${storyOf(missed[missed.length - 1], uid, name)}${missed.length > 1 ? ` (+${missed.length - 1} more in your profile)` : ''}`)
      localStorage.setItem('seen', String(Math.max(seen, ...data.map((r) => r.id))))
    })
    const ch = supabase.channel('mine')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'rounds' }, (p) => {
        const r = p.new as Round
        setRounds((list) => [...list.filter((x) => x.id !== r.id), r])
        setReveal((cur) => (cur && cur.id === r.id ? r : cur))
        if (p.eventType === 'INSERT' && !shown.current.has(r.id)) { shown.current.add(r.id); show(r) }
        localStorage.setItem('seen', String(r.id))
      })
      .subscribe()
    return () => { supabase.removeChannel(ch) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uid])

  function show(r: Round) {
    setReveal(r)
    if (!muted) beep(mine(r, uid!).kind === 'fall' ? 'thud' : 'clink')
    loadStats()
  }

  async function sitDown(n: string) {
    if (!n.trim()) return
    setBusy(true)
    let id = uid
    if (!id) {
      const { data, error } = await supabase.auth.signInAnonymously()
      if (error) { setBusy(false); return toast(`The door is stuck: ${error.message}`) }
      id = data.user!.id
    }
    const { data: g, error } = await supabase.rpc('sit', { p_name: n.trim().slice(0, 24), p_city: geo.current.city, p_country: geo.current.country })
    setBusy(false)
    if (error) return toast(`Couldn't seat you: ${error.message}`)
    setGuests((list) => [...list.filter((x) => x.id !== g.id), g])
    setUid(id); setPoster(false); setSheet('dish')
    setTimeout(() => document.getElementById(`col-${g.col}`)?.scrollIntoView({ behavior: 'smooth', inline: 'center' }), 300)
  }

  async function play(mode: 'plate' | 'visit', ans: 'offer' | 'grab', opp?: Guest) {
    setBusy(true)
    const { data, error } = await supabase.functions.invoke('play', { body: { mode, answer: ans, opponent_id: opp?.id } })
    setBusy(false); setSheet(null)
    if (error || data?.error) {
      const msg = data?.error || (await error?.context?.json?.().catch(() => null))?.error || error?.message
      return toast(msg?.includes('already met') ? 'One kabab per pair. Do not be greedy. Well, greedier.' : `Kabab trouble: ${msg}`)
    }
    if (mode === 'plate') setAnswer(ans)
    const r: Round | null = data?.round
    if (r) {
      shown.current.add(r.id); setRounds((list) => [...list.filter((x) => x.id !== r.id), r]); show(r)
      supabase.functions.invoke('elder', { body: { round_id: r.id } }).then(({ data }) => data?.line && setReveal((cur) => (cur && cur.id === r.id ? { ...cur, elder: data.elder, elder_line: data.line } : cur)))
    } else if (mode === 'plate') toast('Hidden. Keep a straight face. The bowl stays down until someone sits opposite you.')
  }

  function tapGuest(g: Guest) {
    if (!me) return setSheet('name')
    if (g.id === me.id) return setSheet('profile')
    if (rounds.some((r) => (r.a === g.id && r.b === me.id) || (r.b === g.id && r.a === me.id))) return toast('One kabab per pair. Do not be greedy. Well, greedier.')
    setTarget(g); setSheet('visit')
  }

  async function share() {
    const data = { title: 'DastarKhwan', text: 'There is an empty seat opposite me at the DastarKhwan. Come sit. Bring a dish. Leave the kabab. (Or don\'t.)', url: location.origin }
    try { if (navigator.share) await navigator.share(data); else { await navigator.clipboard.writeText(data.url); toast('Link copied. Go drag a friend here.') } } catch { /* cancelled */ }
  }

  // layout: my row at the bottom so my character sits upright
  const bottomSide = me?.side ?? 1
  const cols = guests.length ? Math.max(...guests.map((g) => g.col)) + 1 : 1
  const seat = (col: number, side: number) => guests.find((g) => g.col === col && g.side === side)
  const hosp = stats ? pct(stats.offers, stats.decisions) : null
  const myRoundWith = (id?: string) => (id && me ? rounds.find((r) => (r.a === id && r.b === me.id) || (r.b === id && r.a === me.id)) : undefined)

  const dishCounts = useMemo(() => {
    const c: Record<string, number> = {}; const d: Record<string, number> = {}
    guests.forEach((g) => { if (g.dish) { c[g.dish_category || 'Other'] = (c[g.dish_category || 'Other'] || 0) + 1; d[g.dish] = (d[g.dish] || 0) + 1 } })
    const top = Object.entries(d).sort((a, b) => b[1] - a[1])[0]
    return { c, top, dishes: Object.values(d).reduce((a, b) => a + b, 0) }
  }, [guests])

  function Seat({ col, side }: { col: number; side: number }) {
    const g = seat(col, side)
    const pos = side === bottomSide ? 'bottom' : 'top'
    if (!g) return (
      <button className={`seat ${pos} empty`} onClick={me ? share : () => setSheet('name')}>
        <span className="cushion" />
        <span className="invite">{me ? <><Share2 size={12} /> drag a friend here</> : 'sit here'}</span>
      </button>
    )
    const played = !!myRoundWith(g.id)
    return (
      <div className={`seat ${pos} ${g.id === uid ? 'mine' : ''} ${played ? 'played' : ''}`} onClick={played ? undefined : () => tapGuest(g)} aria-disabled={played || undefined}>
        <Character idx={g.character} size={64} />
        <div className="guest-name">{g.name}{g.id === uid && <i className="you">you</i>}</div>
        <div className="guest-city">{[g.city, g.country].filter(Boolean).join(', ') || 'somewhere nice'}</div>
        {g.id !== uid && <span className={`play-chip ${played ? 'done' : ''}`}>{played ? '✓ Played' : '▶ Play'}</span>}
        <DishPlate g={g} onOpen={setDishView} />
      </div>
    )
  }

  return (
    <div className="cloth">
      <div className="table" onPointerMove={(e) => { if (e.pointerType === 'mouse' && e.buttons === 1) e.currentTarget.scrollLeft -= e.movementX }} style={{ gridTemplateColumns: `repeat(${cols}, ${COL_W}px)` }}>
        <div className="border-top" /><div className="border-bottom" />
        {stains.map((s) => <div key={s.id} className={`stain v${(s.id % 3) + 1}`} style={{ position: 'absolute', left: s.x * cols * COL_W, top: `${s.y * 100}%` }} />)}
        {Array.from({ length: cols }, (_, col) => {
          const top = seat(col, 1 - bottomSide), bot = seat(col, bottomSide)
          const r = me && (top?.id === me.id || bot?.id === me.id) ? myRoundWith(top?.id === me.id ? bot?.id : top?.id) : undefined
          return (
            <div className="pair" id={`col-${col}`} key={col}>
              <Seat col={col} side={1 - bottomSide} />
              <div className="middle"><KababPlate kind={r && uid ? mine(r, uid).kind : undefined} /></div>
              <Seat col={col} side={bottomSide} />
            </div>
          )
        })}
      </div>

      <button className="corner-tl" onClick={() => setSheet('ratio')} aria-label="Peshawar hospitality ratio">
        <b>{hosp ?? '?'}<i>%</i></b><small>offered<br />the kabab</small>
      </button>
      <div className="corner-tr">
        <a className="icon-btn" href="/presentation" aria-label="How to play"><CircleHelp size={18} /></a>
        <button className="icon-btn" onClick={() => setMuted((m) => !m)} aria-label={muted ? 'Sound on' : 'Sound off'}>{muted ? <VolumeX size={18} /> : <Volume2 size={18} />}</button>
        <button className="icon-btn" onClick={() => setSheet('boards')} aria-label="Leaderboards"><Trophy size={18} /></button>
        <button className="icon-btn" onClick={() => (me ? setSheet('profile') : setSheet('name'))} aria-label="Profile"><User size={18} /></button>
        <button className="gol-q" onClick={() => (me ? setSheet('roti') : toast('Sit down first. Ammi does not let strangers near her tawa.'))}>Are you the best roti maker in Peshawar?</button>
      </div>

      <div className="strip">
        {guests.length} guests · {dishCounts.dishes} dishes
        {Object.entries(dishCounts.c).map(([k, v]) => ` · ${k} ${v}`)}
        {dishCounts.top && ` · most brought: ${dishCounts.top[0]} (${dishCounts.top[1]})`}
      </div>

      {dishView && <DishModal g={dishView} onClose={() => setDishView(null)} />}
      {note && <div key={note} className="note" role="status">{note}</div>}

      {poster && !me && (
        <div className="poster">
          <a className="icon-btn help-poster" href="/presentation" aria-label="How to play"><CircleHelp size={22} /></a>
          <p className="kicker">Peshawar · one cloth · one last kabab</p>
          <h1>DastarKhwan</h1>
          <div className="teaser"><KababPlate /></div>
          <p className="question">How generous is Peshawar, really?</p>
          <p className="pct">{hosp ?? '?'}<i>%</i></p>
          <p className="sub">of guests offered the last kabab. The rest have explanations.{stats ? ` (${stats.decisions} decisions so far)` : ''}</p>
          <button className="btn" onClick={() => setSheet('name')}>Sit down</button>
          <button className="btn ghost" onClick={() => setPoster(false)}>Just looking at the food</button>
          <small>No sign-up. Just a name. We are not the bank.</small>
          <small className="by">Made by <a href="https://fayaznoor.com/">Fayaz Noor</a></small>
        </div>
      )}

      {reveal && (uid || reveal.id < 0) && (() => {
        const who = uid || 'demo'
        const m = mine(reveal, who)
        return (
          <div className={`reveal ${m.kind}`} role="dialog" onClick={() => setReveal(null)}>
            <div className="rays" />
            <h2>The bowl is lifted</h2>
            <div className="reveal-duel">
              <div className="who"><img className={`duel-pic pose-${m.myAns} toward-r`} src={`${guestArt(byId.get(who)?.character ?? 0)}.webp`} alt="" width={88} height={99} />you</div>
              <div className="reveal-plate"><KababPlate kind={m.kind} anim /></div>
              <div className="who"><img className={`duel-pic pose-${m.theirAns} toward-l`} src={`${guestArt(byId.get(m.opp)?.character ?? 1)}.webp`} alt="" width={88} height={99} />{name(m.opp)}</div>
            </div>
            <p className="reveal-pts">{m.myPts > 0 ? '+' : ''}{m.myPts}</p>
            <p className="reveal-story">{storyOf(reveal, who, name)}</p>
            <div className="elder-row">
              {reveal.elder && <ElderPic who={reveal.elder.toLowerCase()} situation={{ split: 'split', they_grabbed: 'grab-victim', i_grabbed: 'grab-grabber', fall: 'fell' }[m.kind]!} talking={!!reveal.elder_line} />}
              {reveal.elder_line
                ? <p className="elder-line"><span className="elder-name">{reveal.elder} says</span>{reveal.elder_line}</p>
                : <p className="elder-line waiting"><span className="elder-name">an elder</span>is clearing their throat…</p>}
            </div>
            <button className="btn">{m.kind === 'fall' ? 'Sorry about the cloth' : m.kind === 'i_grabbed' ? 'No regrets' : 'Fine'}</button>
          </div>
        )
      })()}

      {sheet && (
        <div className={`napkin sheet-${sheet}`} role="dialog">
          <button className="icon-btn close" onClick={() => setSheet(null)} aria-label="Close"><X size={18} /></button>
          {sheet === 'name' && <NameSheet busy={busy} onSit={sitDown} />}
          {sheet === 'dish' && me && <DishSheet me={me} guests={guests} onDone={() => setSheet(answer ? null : 'answer')} toast={toast} />}
          {sheet === 'answer' && (
            <>
              <h2>There is one chapli kabab left.</h2>
              <p>It is under the steel bowl, between you and whoever sits opposite. Decide now, in secret. Nobody can see this. Not the guest opposite, not the neighbours. Only the server, and it does not gossip.</p>
              <button className="btn offer" disabled={busy} onClick={() => play('plate', 'offer')}>"You have it, please"</button>
              <button className="btn grab" disabled={busy} onClick={() => play('plate', 'grab')}>Grab it</button>
              <small>Both offer: 10 each, kabab splits. One grabs: grabber 20, the polite one 5. Both grab: −5 each and the kabab hits the cloth.</small>
            </>
          )}
          {sheet === 'visit' && target && (
            <>
              <h2>Sit opposite {target.name}?</h2>
              <p>One round. One kabab. Your plate against theirs. {target.name} brought {target.dish || 'nothing yet (bold)'}. Their plate answers for them, even if they stepped out.</p>
              <button className="btn offer" disabled={busy} onClick={() => play('visit', 'offer', target)}>Offer it</button>
              <button className="btn grab" disabled={busy} onClick={() => play('visit', 'grab', target)}>Grab it</button>
            </>
          )}
          {sheet === 'profile' && me && <Profile me={me} rounds={rounds} answer={answer} name={name} busy={busy}
            onAnswer={(a) => play('plate', a)} onDish={() => setSheet('dish')} toast={toast} />}
          {sheet === 'boards' && <Boards guests={guests} stats={stats} roti={roti} byId={byId} />}
          {sheet === 'ratio' && (
            <>
              <h2>Peshawar's hospitality ratio</h2>
              <p className="pct">{hosp ?? '–'}%</p>
              <p>{stats?.offers ?? 0} offers out of {stats?.decisions ?? 0} kabab decisions. The rest have explanations.</p>
              <p>Offered to guests from outside Pakistan: <b>{stats && pct(stats.foreign_offers, stats.foreign_decisions) !== null ? `${pct(stats.foreign_offers, stats.foreign_decisions)}%` : 'no foreign guests yet'}</b>{stats?.foreign_decisions ? ` (${stats.foreign_offers} of ${stats.foreign_decisions})` : ''}. Mehmaan is mehmaan.</p>
            </>
          )}
          {sheet === 'roti' && <GolRoti onScore={loadRoti} />}
          {me && !me.dish && sheet !== 'dish' && sheet !== 'name' && <button className="btn ghost" onClick={() => setSheet('dish')}>You still haven't brought a dish</button>}
          {me && !['name', 'answer', 'visit', 'dish', 'roti'].includes(sheet) && <button className="btn ghost" onClick={share}><Share2 size={16} /> Invite someone to sit opposite</button>}
        </div>
      )}
    </div>
  )
}

function NameSheet({ busy, onSit }: { busy: boolean; onSit: (n: string) => void }) {
  const [n, setN] = useState('')
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSit(n) }}>
      <h2>Who is at the door?</h2>
      <p>Just a first name. Dadi will give you a nickname anyway.</p>
      <input autoFocus maxLength={24} placeholder="Your name, not your whole family tree" value={n} onChange={(e) => setN(e.target.value)} />
      <button className="btn" disabled={busy || !n.trim()}>{busy ? 'Finding you a place…' : 'Take off your shoes and come in'}</button>
    </form>
  )
}

function DishSheet({ me, guests, onDone, toast }: { me: Guest; guests: Guest[]; onDone: () => void; toast: (t: string) => void }) {
  const [cat, setCat] = useState('Meat')
  const [q, setQ] = useState('')
  const [dup, setDup] = useState<{ name: string; category: string; by: string } | null>(null)
  const [custom, setCustom] = useState('')
  const [busy, setBusy] = useState(false)
  const list = q ? ALL_DISHES.filter((d) => d.name.toLowerCase().includes(q.toLowerCase())) : MENU[cat].map((name) => ({ name, category: cat }))

  async function bring(d: { name: string; category: string }, force = false) {
    const other = guests.find((g) => g.dish === d.name && g.id !== me.id)
    if (other && !force) return setDup({ ...d, by: other.name })
    const { error } = await supabase.from('guests').update({ dish: d.name, dish_category: d.category }).eq('id', me.id)
    if (error) return toast(`The plate slipped: ${error.message}`)
    onDone()
  }
  async function bringCustom() {
    setBusy(true)
    const { data, error } = await supabase.functions.invoke('dish-check', { body: { name: custom } })
    setBusy(false)
    if (error || !data?.ok) return toast(data?.reason || `Ammi says "${custom}" is not food. Try again, and be serious.`)
    onDone()
  }

  if (dup) return (
    <>
      <h2>{dup.by} already brought {dup.name}</h2>
      <p>Two of the same dish. People will compare. Bring it anyway?</p>
      <button className="btn" onClick={() => bring(dup, true)}>Mine is better</button>
      <button className="btn ghost" onClick={() => setDup(null)}>Fine, something else</button>
    </>
  )
  return (
    <>
      <h2>You did not come empty-handed, did you?</h2>
      <label className="search"><Search size={16} /><input placeholder="Search 100 dishes" value={q} onChange={(e) => setQ(e.target.value)} /></label>
      {!q && <div className="chips">{Object.keys(MENU).map((c) => <button key={c} className={`chip ${c === cat ? 'active' : ''}`} onClick={() => setCat(c)}>{c}</button>)}</div>}
      <div className="dish-options">{list.map((d) => <button key={d.name} className="dish-option" onClick={() => bring(d)}>{d.name}</button>)}</div>
      <p><small>Not on the list? Type it. The elders will judge.</small></p>
      <form onSubmit={(e) => { e.preventDefault(); if (custom.trim()) bringCustom() }}>
        <input maxLength={30} placeholder="e.g. Nani's secret raita" value={custom} onChange={(e) => setCustom(e.target.value)} />
        <button className="btn ghost" disabled={busy || !custom.trim()}>{busy ? 'Ammi is checking if that is a real dish…' : custom.trim() ? `Bring "${custom.trim()}"` : 'Type a dish first'}</button>
      </form>
    </>
  )
}

function Profile({ me, rounds, answer, name, busy, onAnswer, onDish, toast }: {
  me: Guest; rounds: Round[]; answer: string | null; name: (id: string) => string; busy: boolean
  onAnswer: (a: 'offer' | 'grab') => void; onDish: () => void; toast: (t: string) => void
}) {
  const [city, setCity] = useState([me.city, me.country].filter(Boolean).join(', '))
  async function save(patch: Partial<Guest>) {
    const { error } = await supabase.from('guests').update(patch).eq('id', me.id)
    if (error) toast(error.message)
  }
  return (
    <>
      <h2>{me.name} · {me.points} points</h2>
      <p>Brought: <b>{me.dish || 'nothing (yet)'}</b> <button className="btn ghost" onClick={onDish}>Change dish</button></p>
      <form onSubmit={(e) => { e.preventDefault(); const [c, ...rest] = city.split(','); save({ city: c.trim().slice(0, 40), country: rest.join(',').trim().slice(0, 40) || me.country }); toast('Moved. Your new neighbours have been informed.') }}>
        <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City, Country" />
      </form>
      <p>Hidden on your plate: <b>{answer || 'nothing yet'}</b> (counts for whoever sits opposite you next)</p>
      <button className="btn offer" disabled={busy || answer === 'offer'} onClick={() => onAnswer('offer')}>Switch to offer</button>
      <button className="btn grab" disabled={busy || answer === 'grab'} onClick={() => onAnswer('grab')}>Switch to grab</button>
      <h2>Your look</h2>
      <div className="chips">{Array.from({ length: 12 }, (_, i) => <button key={i} className={`chip ${i === me.character ? 'active' : ''}`} onClick={() => save({ character: i })}><Character idx={i} size={40} /></button>)}</div>
      <h2>Your kababs</h2>
      {rounds.length ? [...rounds].reverse().map((r) => <p key={r.id}>{storyOf(r, me.id, name)}</p>) : <p>Nobody sat opposite you yet. The kabab is cold and so is this table.</p>}
    </>
  )
}

function Boards({ guests, stats, roti, byId }: { guests: Guest[]; stats: Stats | null; roti: { guest_id: string; score: number }[]; byId: Map<string, Guest> }) {
  const best = new Map<string, number>()
  roti.forEach((r) => { if (!best.has(r.guest_id)) best.set(r.guest_id, r.score) })
  const p = stats ? pct(stats.offers, stats.decisions) : null
  const f = stats ? pct(stats.foreign_offers, stats.foreign_decisions) : null
  return (
    <>
      <h2>Peshawar's number: {p ?? '–'}% offered</h2>
      <p>Offered to guests from outside Pakistan: {f ?? '–'}%</p>
      <h2>Points</h2>
      <ol>{[...guests].sort((a, b) => b.points - a.points).slice(0, 20).map((g) => <li key={g.id}>{g.name} <small>{g.city}</small> — {g.points}</li>)}</ol>
      <h2>Best host <small>(offers the most, min. 5 rounds)</small></h2>
      {stats?.hosts.length ? <ol>{stats.hosts.map((h, i) => <li key={i}>{h.name} <small>{h.city}</small> — {h.rate}% generous</li>)}</ol> : <p>Nobody has been polite five times yet.</p>}
      <h2>Roundest roti</h2>
      {best.size ? <ol>{[...best].slice(0, 20).map(([id, s]) => <li key={id}>{byId.get(id)?.name || 'someone'} — {s}% round</li>)}</ol> : <p>No roti yet. Ammi is waiting.</p>}
    </>
  )
}

function GolRoti({ onScore }: { onScore: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const pts = useRef<number[][]>([])
  const [res, setRes] = useState<{ score: number; comment: string; result: string } | null>(null)
  const [busy, setBusy] = useState(false)
  const size = Math.max(180, Math.min(250, window.innerWidth - 120))
  function draw(e: React.PointerEvent) {
    const r = canvas.current!.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top
    const ctx = canvas.current!.getContext('2d')!
    const last = pts.current[pts.current.length - 1]
    ctx.strokeStyle = '#6b4a2b'; ctx.lineWidth = 5; ctx.lineCap = 'round'
    if (last) { ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(x, y); ctx.stroke() }
    pts.current.push([Math.round(x), Math.round(y)])
  }
  async function done() {
    if (pts.current.length < 20) { pts.current = []; canvas.current!.getContext('2d')!.clearRect(0, 0, size, size); return }
    setBusy(true)
    const { data, error } = await supabase.functions.invoke('roti', { body: { points: pts.current, recent: JSON.parse(localStorage.getItem('roti-said') || '[]') } })
    setBusy(false)
    if (error || data?.error) setRes({ score: 0, comment: data?.error || 'The tawa is too hot. Try again.', result: 'burnt' })
    else { setRes(data); onScore(); localStorage.setItem('roti-said', JSON.stringify([...JSON.parse(localStorage.getItem('roti-said') || '[]'), data.comment].slice(-15))) }
  }
  function again() { pts.current = []; setRes(null); canvas.current?.getContext('2d')!.clearRect(0, 0, size, size) }
  return (
    <div className="roti-stage">
      <h2>Gol Roti</h2>
      <p className="roti-q">Are you the best roti maker in Peshawar?</p>
      <p>Draw one circle on the dough with your finger. Ammi is watching.</p>
      <div className="roti-row">
        <div className="tawa" style={{ width: size + 30, height: size + 30 }}>
          <canvas ref={canvas} width={size} height={size} className={`dough ${res?.result || ''}`} style={{ touchAction: 'none', width: size, height: size }}
            onPointerDown={(e) => { if (res) return; pts.current = []; (e.target as Element).setPointerCapture(e.pointerId); draw(e) }}
            onPointerMove={(e) => { if (e.buttons && !res) draw(e) }}
            onPointerUp={() => !res && done()} />
        </div>
        <div className="ammi">
          {(res || busy) && <p className="ammi-cloud talking" key={res?.comment || 'busy'}>
            <span>{busy ? 'Hmm.\nLet me see this…' : res!.comment}</span>
          </p>}
          <AmmiPic result={res?.result} talking={!!res || busy} />
        </div>
      </div>
      {res && <><p className="roti-score">{res.score}% round</p><button className="btn" onClick={again}>Another roti</button></>}
    </div>
  )
}

// an elder's picture for the situation, else their idle picture, else a drawn guest
function ElderPic({ who, situation, talking }: { who: string; situation: string; talking: boolean }) {
  const srcs = [`/art/elders/${who}-${situation}.webp`, `/art/elders/${who}-idle.webp`]
  const [i, setI] = useState(0)
  useEffect(() => setI(0), [who, situation])
  if (!new URLSearchParams(location.search).has('norig')) return <div className="ammi-pic"><Rig base={`/art/elders/${who}`} size={104} talking={talking} face={false} foreFront headDy={who === 'dadi' ? 16 : 0} /></div>
  if (i >= srcs.length) return <div className={`ammi-pic ${talking ? 'talking' : ''}`}><Character idx={who === 'chacha' ? 2 : who === 'dadi' ? 6 : 1} size={96} /></div>
  return <img className={`ammi-pic ${talking ? 'talking' : ''}`} src={srcs[i]} alt={who} width={112} height={112} onError={() => setI(i + 1)} />
}
const AmmiPic = ({ result, talking }: { result?: string; talking: boolean }) => <ElderPic who="ammi" situation={result ? `roti-${result}` : 'idle'} talking={talking} />

// tap a dish on the cloth: see it clearly, with a line or two about it (and steam if it's served warm)
function DishModal({ g, onClose }: { g: Guest; onClose: () => void }) {
  const [img, setImg] = useState(true)
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [onClose])
  const known = g.dish ? INFO[g.dish] : undefined
  const desc = known?.[0] || g.dish_desc || `${g.name}'s own recipe, brought with love and zero instructions.`
  const warm = known ? known[1] : !!g.dish_warm
  return (
    <div className="dish-modal" onClick={onClose} role="dialog" aria-label={g.dish || 'Dish'}>
      <div className="dish-card" onClick={(e) => e.stopPropagation()}>
        <button className="icon-btn close" onClick={onClose} aria-label="Close"><X size={18} /></button>
        <div className="plate-stage">
        {warm && <div className="steam" aria-hidden="true"><i /><i /><i /><i /></div>}
        <div className="big-plate">
          {g.dish_emoji ? <span className="big-emoji">{g.dish_emoji}</span>
            : img ? <img src={`/art/dish/${slug(g.dish || '')}.webp`} alt={g.dish || ''} onError={() => setImg(false)} /> : <span className="big-emoji">🍽️</span>}
        </div>
        </div>
        <h2>{g.dish}</h2>
        <p className="dish-meta">{g.dish_category || 'Other'} · brought by <b>{g.name}</b>{g.city ? ` from ${g.city}` : ''}</p>
        <p className="dish-desc">{desc}</p>
      </div>
    </div>
  )
}
