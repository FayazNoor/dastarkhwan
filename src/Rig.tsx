// Assembles a character from its body-part PNGs (pivots from ART_PROMPTS.md 2.1) and animates it in CSS.
// pose + reach: the arm on that screen side reaches toward the plate to offer (palm up) or grab (snatch back).
type Pose = 'offer' | 'grab'
export default function Rig({ base, size = 64, talking = false, pose, reach = 'r' }: { base: string; size?: number; talking?: boolean; pose?: Pose; reach?: 'l' | 'r' }) {
  const p = (n: string) => `${base}/${n}.png`
  const s = size / 256
  const fore = (side: 'l' | 'r') => p(`forearm-${side}-${pose && side === reach ? pose : 'rest'}`)
  return (
    <div className={`rig ${talking ? 'talking' : ''} ${pose ? `pose-${pose} reach-${reach}` : ''}`} style={{ width: size, height: 384 * s }} aria-hidden="true">
      <div className="rig-canvas" style={{ transform: `scale(${s})` }}>
        <img className="rig-legs" src={p('legs')} alt="" />
        <div className="rig-torso">
          <img src={p('torso')} alt="" />
          <div className="rig-arm l"><img src={p('upper-arm-l')} alt="" /><img className="rig-fore" src={fore('l')} alt="" /></div>
          <div className="rig-arm r"><img src={p('upper-arm-r')} alt="" /><img className="rig-fore" src={fore('r')} alt="" /></div>
          <div className="rig-head">
            <img src={p('head')} alt="" />
            <img className="rig-eyes blink" src={p('eyes-closed')} alt="" />
            {talking && <img className="rig-mouth" src={p('mouth-open')} alt="" />}
          </div>
        </div>
      </div>
    </div>
  )
}
