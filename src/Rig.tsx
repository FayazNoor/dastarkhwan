// Assembles a character from its body-part PNGs (pivots from ART_PROMPTS.md 2.1) and animates it in CSS.
export default function Rig({ base, size = 64, talking = false }: { base: string; size?: number; talking?: boolean }) {
  const p = (n: string) => `${base}/${n}.png`
  const s = size / 256
  return (
    <div className={`rig ${talking ? 'talking' : ''}`} style={{ width: size, height: 384 * s }} aria-hidden="true">
      <div className="rig-canvas" style={{ transform: `scale(${s})` }}>
        <img className="rig-legs" src={p('legs')} alt="" />
        <div className="rig-torso">
          <img src={p('torso')} alt="" />
          <div className="rig-arm l"><img src={p('upper-arm-l')} alt="" /><img className="rig-fore" src={p('forearm-l-rest')} alt="" /></div>
          <div className="rig-arm r"><img src={p('upper-arm-r')} alt="" /><img className="rig-fore" src={p('forearm-r-rest')} alt="" /></div>
          <div className="rig-head">
            <img src={p('head')} alt="" />
            <img className="rig-eyes" src={p('eyes-open')} alt="" />
            <img className="rig-eyes blink" src={p('eyes-closed')} alt="" />
            <img className="rig-brows" src={p('brows-neutral')} alt="" />
            <img className="rig-mouth" src={p(talking ? 'mouth-open' : 'mouth-neutral')} alt="" />
          </div>
        </div>
      </div>
    </div>
  )
}
