import { create } from 'zustand'
type State={selectedPartId:string|null;exploded:boolean;hotspots:boolean;selectPart:(id:string|null)=>void;setExploded:(value:boolean)=>void;toggleHotspots:()=>void}
export const useInspectionStore=create<State>(set=>({selectedPartId:null,exploded:false,hotspots:true,selectPart:selectedPartId=>set({selectedPartId}),setExploded:exploded=>set({exploded}),toggleHotspots:()=>set(s=>({hotspots:!s.hotspots}))}))
