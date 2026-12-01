import { useEffect, useRef } from 'react'
import { attachTerrainField } from '../lib/terrainField.ts'

export function CellField({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    return attachTerrainField(canvas)
  }, [])
  return <canvas ref={ref} className={className} aria-hidden="true" />
}
