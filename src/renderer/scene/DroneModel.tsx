import { Component, useEffect, useMemo, type ErrorInfo, type ReactNode } from 'react'
import { type ThreeEvent } from '@react-three/fiber'
import { Html, useGLTF } from '@react-three/drei'
import { Box3, Color, Group, Mesh, MeshStandardMaterial, Object3D, Vector3 } from 'three'
import { droneParts } from '../data/droneParts'
import { useInspectionStore } from '../state/inspectionStore'

const MODEL_PATH = '/models/drone.glb'

function partForNode(nodeName: string) {
  const normalized = nodeName.toLowerCase().replace(/[^a-z0-9]/g, '')
  return droneParts.find(part => part.modelNames.some(name => {
    const candidate = name.toLowerCase().replace(/[^a-z0-9]/g, '')
    return normalized === candidate || normalized.startsWith(candidate)
  }))
}

function partForObject(object: Object3D | null) {
  let current = object
  while (current) {
    const part = partForNode(current.name)
    if (part) return part
    current = current.parent
  }
  return undefined
}

function LoadedDrone({ onReady }: { onReady: () => void }) {
  const { scene } = useGLTF(MODEL_PATH)
  const selectedId = useInspectionStore(state => state.selectedPartId)
  const selectPart = useInspectionStore(state => state.selectPart)
  const model = useMemo(() => {
    const clone = scene.clone(true)
    clone.traverse(node => {
      if (node instanceof Mesh) {
        node.castShadow = true
        node.receiveShadow = true
        if (Array.isArray(node.material)) node.material = node.material.map(material => material.clone())
        else node.material = node.material.clone()
      }
    })
    const bounds = new Box3().setFromObject(clone)
    const size = bounds.getSize(new Vector3())
    const center = bounds.getCenter(new Vector3())
    const largestDimension = Math.max(size.x, size.y, size.z) || 1
    const normalized = new Group()
    normalized.add(clone)
    const scale = 4 / largestDimension
    normalized.scale.setScalar(scale)
    normalized.position.copy(center).multiplyScalar(-scale)
    return normalized
  }, [scene])

  useEffect(() => { onReady() }, [onReady])

  useEffect(() => {
    model.traverse(node => {
      if (!(node instanceof Mesh)) return
      const isSelected = Boolean(selectedId && partForObject(node)?.id === selectedId)
      const materials = Array.isArray(node.material) ? node.material : [node.material]
      materials.forEach(material => {
        if (material instanceof MeshStandardMaterial) {
          material.emissive = isSelected ? new Color('#c3a052') : new Color('#000000')
          material.emissiveIntensity = isSelected ? 0.55 : 0
        }
      })
    })
  }, [model, selectedId])

  return <primitive object={model} onClick={(event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation()
    const part = partForObject(event.object)
    if (part) selectPart(part.id)
  }} />
}

class ModelErrorBoundary extends Component<{ children: ReactNode; onReady: () => void }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() { return { failed: true } }

  componentDidCatch(_error: Error, _info: ErrorInfo) { this.props.onReady() }

  render() {
    if (this.state.failed) {
      return <Html center><div style={{ width: 280, color: '#263129', textAlign: 'center', fontFamily: 'Arial, sans-serif', lineHeight: 1.6 }}>
        <strong>Drone model not found</strong><br />Add your GLB file at <code>public/models/drone.glb</code>.
      </div></Html>
    }
    return this.props.children
  }
}

export function DroneModel({ onReady }: { onReady: () => void }) {
  return <ModelErrorBoundary onReady={onReady}><LoadedDrone onReady={onReady} /></ModelErrorBoundary>
}
