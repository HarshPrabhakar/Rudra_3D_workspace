import { RotateCcw } from 'lucide-react'
import { useInspectionStore } from '../state/inspectionStore'
export function Toolbar(){const select=useInspectionStore(s=>s.selectPart);return <div className="toolbar"><button onClick={()=>select(null)}><RotateCcw size={16}/>Clear selection</button></div>}
