import { useState } from 'react'
import { DroneScene } from './scene/DroneScene'
import { PartDetails } from './ui/PartDetails'
import { PartsSidebar } from './ui/PartsSidebar'
import { Toolbar } from './ui/Toolbar'
import { useInspectionStore } from './state/inspectionStore'
export default function App(){
 const selected=useInspectionStore(s=>s.selectedPartId)
 const [entered,setEntered]=useState(false)
 const [leaving,setLeaving]=useState(false)
 const continueToLab=()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setEntered(true);return}
  setLeaving(true)
  window.setTimeout(()=>setEntered(true),420)
 }
 const moveGlow=(event:React.PointerEvent<HTMLElement>)=>{
  const bounds=event.currentTarget.getBoundingClientRect()
  const x=(event.clientX-bounds.left)/bounds.width-.5
  const y=(event.clientY-bounds.top)/bounds.height-.5
  event.currentTarget.style.setProperty('--pointer-x',`${x*9}px`)
  event.currentTarget.style.setProperty('--pointer-y',`${y*7}px`)
  event.currentTarget.style.setProperty('--glow-x',`${(x+.5)*100}%`)
  event.currentTarget.style.setProperty('--glow-y',`${(y+.5)*100}%`)
 }
 if(!entered) return <main className={`hero-landing${leaving?' is-leaving':''}`} onPointerMove={moveGlow} onPointerLeave={event=>{event.currentTarget.style.setProperty('--pointer-x','0px');event.currentTarget.style.setProperty('--pointer-y','0px')}}>
  <img className="hero-artwork" src="/images/droneverse-landing-reference.png" alt="DroneVerse landing artwork: a front-facing black quadcopter over a green-lit studio floor, framed by oversized DRONEVERSE typography." />
  <div className="hero-nav-mask" aria-hidden="true" />
  <button className="hero-continue-hitbox" onClick={continueToLab} aria-label="Continue to the drone inspection experience" title="Continue to the drone inspection experience" />
 </main>
 return <>
  <main className="app-shell"><header className="topbar"><div className="brand-mark">R5</div><div><p className="eyebrow">TECHNICAL FAMILIARIZATION</p><h1>RUDRA 5 <span>INSPECTION LAB</span></h1></div><div className="status"><i/> INTERACTIVE MODEL</div></header><section className="workspace"><PartsSidebar/><div className="viewport"><div className="viewport-label"><span>01 / AIRFRAME</span><span>DRAG TO ORBIT · SCROLL TO ZOOM</span></div><DroneScene onReady={()=>{}}/><Toolbar/></div>{selected?<PartDetails/>:<aside className="details empty-details"><p className="eyebrow">COMPONENT INSPECTION</p><h2>Select a component</h2><p>Choose a part or use the component index to explore the aircraft systems.</p><div className="hint">CLICK A PART ON THE MODEL TO BEGIN</div></aside>}</section><footer><span>TRAINING SIMULATION</span><span>Replace starter content with approved specifications.</span><span>RUDRA 5 · 3D LAB</span></footer></main>
 </>
}
