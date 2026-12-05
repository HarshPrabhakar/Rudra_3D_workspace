import { create } from 'zustand'
type State={selectedPartId:string|null;selectPart:(id:string|null)=>void}
export const useInspectionStore=create<State>(set=>({selectedPartId:null,selectPart:selectedPartId=>set({selectedPartId})}))
