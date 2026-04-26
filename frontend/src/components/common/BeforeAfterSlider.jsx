import { useState, useRef, useCallback } from 'react'
export default function BeforeAfterSlider({ beforeSrc, afterSrc, beforeLabel = 'Before', afterLabel = 'After' }) {
  const [pos, setPos]       = useState(50)
  const [dragging, setDragging] = useState(false)
  const containerRef = useRef(null)
  const updatePos = useCallback((clientX) => {
    const rect = containerRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    setPos((x / rect.width) * 100)
  }, [])
  const beforeImg = beforeSrc || 'https://placehold.co/800x500/1a2e1a/4ade80?text=Before+Solar'
  const afterImg  = afterSrc  || 'https://placehold.co/800x500/0f3020/22c55e?text=After+Solar'
  return (
    <div ref={containerRef} className="before-after-slider rounded-2xl overflow-hidden select-none" style={{ aspectRatio: '16/9' }}
      onMouseDown={(e) => { setDragging(true); updatePos(e.clientX) }}
      onMouseMove={(e) => { if (dragging) updatePos(e.clientX) }}
      onMouseUp={() => setDragging(false)} onMouseLeave={() => setDragging(false)}
      onTouchStart={(e) => { setDragging(true); updatePos(e.touches[0].clientX) }}
      onTouchMove={(e) => updatePos(e.touches[0].clientX)} onTouchEnd={() => setDragging(false)}
    >
      <img src={afterImg} alt={afterLabel} className="absolute inset-0 w-full h-full object-cover" draggable={false} />
      <div className="absolute inset-0 overflow-hidden" style={{ width: pos + '%' }}>
        <img src={beforeImg} alt={beforeLabel} className="absolute inset-0 h-full object-cover"
          style={{ width: (10000 / pos) + '%', maxWidth: 'none' }} draggable={false} />
      </div>
      <div className="absolute top-3 left-3 badge bg-black/60 text-white text-xs">{beforeLabel}</div>
      <div className="absolute top-3 right-3 badge bg-solar-900/80 text-solar-300 text-xs">{afterLabel}</div>
      <div className="divider" style={{ left: pos + '%' }}>
        <div className="divider-handle">
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-gray-600"><path fill="currentColor" d="M8 5l-7 7 7 7V5zm8 0v14l7-7-7-7z"/></svg>
        </div>
      </div>
    </div>
  )
}
