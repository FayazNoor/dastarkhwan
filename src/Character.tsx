import { useState } from 'react'
import Rig from './Rig'
type Head = 'none' | 'pakol' | 'turban' | 'topi' | 'dupatta' | 'sunhat'
type Variant = {
  skin: string
  hair: string
  kameez: string
  head: Head
  headColor?: string
  beard?: 0 | 1 | 2 | 3 // none, moustache, short beard, long beard
  vest?: string
  drape?: string // dupatta or chador over the shoulders
  longHair?: boolean
  glasses?: boolean
  camera?: boolean
  small?: boolean
}

const BLACK = '#2a1c14', GREY = '#d9d6d0', BROWN = '#4a2e1c'

const variants: Variant[] = [
  { skin: '#c98d5e', hair: BLACK, kameez: '#f3efe6', head: 'pakol', headColor: '#b79b72', beard: 2, vest: '#6b6f76' },
  { skin: '#e0ac7e', hair: BLACK, kameez: '#2f8f8a', head: 'dupatta', headColor: '#e2b13c', drape: '#e2b13c' },
  { skin: '#b97f55', hair: GREY, kameez: '#c9b08a', head: 'turban', headColor: '#f4f1ea', beard: 3, drape: '#8a6a45' },
  { skin: '#d49c6c', hair: BLACK, kameez: '#8fb8de', head: 'none', beard: 1, vest: '#26262b' },
  { skin: '#eec39c', hair: BROWN, kameez: '#6a4c93', head: 'dupatta', headColor: '#f7f3ea', drape: '#f7f3ea' },
  { skin: '#c98d5e', hair: BLACK, kameez: '#3f8f5a', head: 'none', small: true },
  { skin: '#d9a877', hair: GREY, kameez: '#7d8fb3', head: 'dupatta', headColor: '#cdb7e0', drape: '#cdb7e0', glasses: true },
  { skin: '#f6d3bd', hair: '#c9772e', kameez: '#fafafa', head: 'sunhat', headColor: '#e9d39a', vest: '#7a2f2f', camera: true },
  { skin: '#a9714b', hair: BLACK, kameez: '#4a4f57', head: 'topi', headColor: '#f7f3ea', beard: 2 },
  { skin: '#e0ac7e', hair: BLACK, kameez: '#9fd8c2', head: 'none', longHair: true, drape: '#e58fa8' },
  { skin: '#8d5a3b', hair: BLACK, kameez: '#efe3c6', head: 'pakol', headColor: '#6b4a2e', beard: 1, vest: '#7a5230' },
  { skin: '#d49c6c', hair: BLACK, kameez: '#f0c94a', head: 'dupatta', headColor: '#7fb6e6', drape: '#7fb6e6', small: true },
]

const SHADE = 'rgba(0,0,0,.16)'

function CharacterSvg({ idx, size = 64 }: { idx: number; size?: number }) {
  const v = variants[((idx % 12) + 12) % 12]
  const hc = v.headColor
  return (
    <svg className="character" width={size} height={size * 1.125} viewBox="0 0 64 72" aria-hidden="true">
      <g transform={v.small ? 'translate(32 68) scale(.86) translate(-32 -68)' : undefined}>
        {/* crossed legs */}
        <ellipse cx="32" cy="59" rx="25" ry="10" fill={v.kameez} />
        <ellipse cx="32" cy="59" rx="25" ry="10" fill={SHADE} />
        <path d="M13 59 Q32 50 51 59" fill="none" stroke={SHADE} strokeWidth="1.5" />
        {v.longHair && <path d="M20 18 Q17 34 23 38 H41 Q47 34 44 18 Z" fill={v.hair} />}
        {/* torso */}
        <path d="M19 59 Q17 37 24 31 H40 Q47 37 45 59 Z" fill={v.kameez} />
        <path d="M32 31 V45" stroke={SHADE} strokeWidth="1.2" />
        {v.vest && (
          <g fill={v.vest}>
            <path d="M20.5 57 Q19.5 38 25 31.5 L30 31.5 L30.5 57 Z" />
            <path d="M43.5 57 Q44.5 38 39 31.5 L34 31.5 L33.5 57 Z" />
          </g>
        )}
        {v.camera && (
          <g>
            <path d="M27.5 31 L29 43 M36.5 31 L35 43" stroke="#333" strokeWidth="1" />
            <rect x="26.5" y="42" width="11" height="7.5" rx="1.5" fill="#333" />
            <circle cx="32" cy="45.8" r="2.4" fill="#9fd0d8" stroke="#111" strokeWidth=".8" />
          </g>
        )}
        {/* arms and hands resting on the knees */}
        <path d="M22 36 Q13 44 17 54 M42 36 Q51 44 47 54" fill="none" stroke={v.kameez} strokeWidth="7" strokeLinecap="round" />
        <path d="M22 36 Q13 44 17 54 M42 36 Q51 44 47 54" fill="none" stroke={SHADE} strokeWidth="7" strokeLinecap="round" opacity=".45" />
        <circle cx="17" cy="55.5" r="3.3" fill={v.skin} />
        <circle cx="47" cy="55.5" r="3.3" fill={v.skin} />
        {v.drape && <path d="M19 37 Q32 48 45 37 L46 42 Q32 54 18 42 Z" fill={v.drape} />}
        {/* head */}
        <rect x="29" y="27" width="6" height="6" fill={v.skin} />
        <circle cx="21.3" cy="21" r="2" fill={v.skin} />
        <circle cx="42.7" cy="21" r="2" fill={v.skin} />
        <circle cx="32" cy="20" r="11" fill={v.skin} />
        <path d="M21 19 Q21 8 32 8 Q43 8 43 19 Q38 13.5 32 13.5 Q26 13.5 21 19 Z" fill={v.hair} />
        {v.beard === 3 && <path d="M21.3 22 Q21 34 32 40 Q43 34 42.7 22 Q40 27 36 25.5 Q32 24 28 25.5 Q24 27 21.3 22 Z" fill={v.hair} />}
        {v.beard === 2 && <path d="M21.3 22 Q22 32 32 32.5 Q42 32 42.7 22 Q40 27 36 25.5 Q32 24 28 25.5 Q24 27 21.3 22 Z" fill={v.hair} />}
        {v.beard === 1 && <path d="M26.5 25.4 Q32 22.4 37.5 25.4 Q32 26.2 26.5 25.4 Z" fill={v.hair} />}
        <circle cx="25.6" cy="24.3" r="2" fill="#e5735a" opacity=".22" />
        <circle cx="38.4" cy="24.3" r="2" fill="#e5735a" opacity=".22" />
        <g className="eyes" fill="#2b1d14">
          <circle cx="28" cy="20.8" r="1.35" />
          <circle cx="36" cy="20.8" r="1.35" />
        </g>
        {v.glasses && (
          <path d="M25 20.8 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0 M33 20.8 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0 M31 20.8 H33" fill="none" stroke="#5a4632" strokeWidth=".8" />
        )}
        <path d="M29.5 26.6 Q32 28.8 34.5 26.6" fill="none" stroke={v.beard ? '#f3d9c4' : '#7a3b2a'} strokeWidth="1" strokeLinecap="round" />
        {/* headwear */}
        {v.head === 'dupatta' && (
          <path d="M19 22 Q18 6 32 6 Q46 6 45 22 Q47 33 50 43 L44 40 Q42 30 42.5 20 Q40 11 32 11 Q24 11 21.5 20 Q22 30 20 40 L14 43 Q17 33 19 22 Z" fill={hc} />
        )}
        {v.head === 'pakol' && (
          <g>
            <ellipse cx="32" cy="9" rx="11.5" ry="5" fill={hc} />
            <rect x="20" y="9" width="24" height="5" rx="2.5" fill={hc} />
            <rect x="20" y="9" width="24" height="5" rx="2.5" fill={SHADE} />
          </g>
        )}
        {v.head === 'turban' && (
          <g>
            <path d="M44 10 q5 5 2 13" fill="none" stroke={hc} strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="32" cy="10" rx="13" ry="7" fill={hc} />
            <path d="M20 12 Q32 3 44 12 M22 14.5 Q32 8 42 14.5" fill="none" stroke={SHADE} strokeWidth="1" />
          </g>
        )}
        {v.head === 'topi' && (
          <g>
            <path d="M21.5 13.5 Q22 5 32 5 Q42 5 42.5 13.5 Z" fill={hc} />
            <path d="M21.5 13.5 H42.5" stroke={SHADE} strokeWidth="2" />
          </g>
        )}
        {v.head === 'sunhat' && (
          <g>
            <ellipse cx="32" cy="12.5" rx="19" ry="5" fill={hc} />
            <path d="M24 12.5 Q24 2 32 2 Q40 2 40 12.5 Z" fill={hc} />
            <path d="M24 11 Q32 13.5 40 11" fill="none" stroke="#b5533c" strokeWidth="2" />
          </g>
        )}
      </g>
    </svg>
  )
}

// real art from public/art/guests/gNN.webp when it exists, the drawn one until then
const missing = new Set<number>()
export default function Character({ idx, size = 64 }: { idx: number; size?: number }) {
  const i = ((idx % 12) + 12) % 12
  const [ok, setOk] = useState(!missing.has(i))
  if (!ok) return <CharacterSvg idx={i} size={size} />
  if (!new URLSearchParams(location.search).has('norig')) return <Rig base={`/art/guests/g${String(i).padStart(2, '0')}`} size={size} />
  return <img className="character art" src={`/art/guests/g${String(i).padStart(2, '0')}.webp`} width={size} height={size * 1.125} alt=""
    onError={() => { missing.add(i); setOk(false) }} />
}
