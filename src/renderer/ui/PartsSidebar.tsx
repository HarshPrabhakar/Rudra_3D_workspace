import { Battery,Camera,Crosshair,Cpu,Fan,Radio } from 'lucide-react'
import { droneParts } from '../data/droneParts'
import { useInspectionStore } from '../state/inspectionStore'
const icons=[Fan,Cpu,Battery,Camera,Crosshair,Radio]
export function PartsSidebar(){const selected=useInspectionStore(s=>s.selectedPartId);const select=useInspectionStore(s=>s.selectPart);return <aside className="parts-sidebar"><div className="section-label">AIRCRAFT SYSTEMS <span>06</span></div><nav>{droneParts.map((p,i)=>{const Icon=icons[i];return <button className={`part-row ${selected===p.id?'active':''}`} key={p.id} onClick={()=>select(selected===p.id?null:p.id)}><Icon size={17}/><span><small>{p.group}</small>{p.name}</span><b>›</b></button>})}</nav><div className="sidebar-note"><i className="live-dot"/> Select a component to inspect</div></aside>}
