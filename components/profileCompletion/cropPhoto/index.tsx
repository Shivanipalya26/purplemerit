"use client"

import { useRef, useState } from "react"
import { AlertTriangle, Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { PrimaryButton } from "../../primaryButton"

const VIEWPORT_SIZE = 256
const OUTPUT_SIZE = 400

interface CropPhotoProps {
  imageSrc: string
  initialFailed?: boolean
  onCancel: () => void
  onRetryFile: () => void
  onSave: (croppedDataUrl: string) => void
}

export function CropPhoto({
  imageSrc,
  initialFailed = false,
  onCancel,
  onRetryFile,
  onSave,
}: CropPhotoProps) {
  const [zoom, setZoom] = useState(1.2)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const [uploadFailed, setUploadFailed] = useState(initialFailed)
  const [naturalSize, setNaturalSize] = useState({ width: 0, height: 0 })
  const dragStartRef = useRef<{ x: number; y: number; origX: number; origY: number } | null>(
    null
  )
  const imgRef = useRef<HTMLImageElement | null>(null)

  function getBaseScale() {
    if (!naturalSize.width || !naturalSize.height) return 1
    return Math.max(
      VIEWPORT_SIZE / naturalSize.width,
      VIEWPORT_SIZE / naturalSize.height
    )
  }

  function clampOffset(nextX: number, nextY: number, currentZoom: number) {
    if (!naturalSize.width || !naturalSize.height) return { x: 0, y: 0 }
    const scale = getBaseScale() * currentZoom
    const drawnW = naturalSize.width * scale
    const drawnH = naturalSize.height * scale
    const maxX = Math.max(0, (drawnW - VIEWPORT_SIZE) / 2)
    const maxY = Math.max(0, (drawnH - VIEWPORT_SIZE) / 2)
    return {
      x: Math.min(maxX, Math.max(-maxX, nextX)),
      y: Math.min(maxY, Math.max(-maxY, nextY)),
    }
  }

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (uploadFailed) return
    e.currentTarget.setPointerCapture(e.pointerId)
    setDragging(true)
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      origX: offset.x,
      origY: offset.y,
    }
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragging || !dragStartRef.current) return
    const dx = e.clientX - dragStartRef.current.x
    const dy = e.clientY - dragStartRef.current.y
    setOffset(clampOffset(dragStartRef.current.origX + dx, dragStartRef.current.origY + dy, zoom))
  }

  function handlePointerUp() {
    setDragging(false)
    dragStartRef.current = null
  }

  function updateZoom(nextZoom: number) {
    const clamped = Math.min(3, Math.max(1, Number(nextZoom.toFixed(2))))
    setZoom(clamped)
    setOffset((prev) => clampOffset(prev.x, prev.y, clamped))
  }

  function handleSave() {
    const img = imgRef.current
    if (!img || !naturalSize.width || !naturalSize.height) {
      setUploadFailed(true)
      return
    }

    try {
      const canvas = document.createElement("canvas")
      canvas.width = OUTPUT_SIZE
      canvas.height = OUTPUT_SIZE
      const ctx = canvas.getContext("2d")
      if (!ctx) {
        setUploadFailed(true)
        return
      }

      const scale = getBaseScale() * zoom * (OUTPUT_SIZE / VIEWPORT_SIZE)
      const drawnW = naturalSize.width * scale
      const drawnH = naturalSize.height * scale
      const dx = (OUTPUT_SIZE - drawnW) / 2 + offset.x * (OUTPUT_SIZE / VIEWPORT_SIZE)
      const dy = (OUTPUT_SIZE - drawnH) / 2 + offset.y * (OUTPUT_SIZE / VIEWPORT_SIZE)

      ctx.fillStyle = "#ffffff"
      ctx.fillRect(0, 0, OUTPUT_SIZE, OUTPUT_SIZE)
      ctx.drawImage(img, dx, dy, drawnW, drawnH)

      const dataUrl = canvas.toDataURL("image/jpeg", 0.88)
      onSave(dataUrl)
    } catch {
      setUploadFailed(true)
    }
  }

  if (uploadFailed) {
    return (
      <div className="p-6 sm:p-10">
        <DialogHeader className="items-center gap-1 text-center sm:text-center">
          <DialogTitle className="text-lg font-semibold text-neutral-900">
            Upload failed
          </DialogTitle>
          <DialogDescription className="text-sm text-neutral-600">
            Check your connection and try again.
          </DialogDescription>
        </DialogHeader>

        <div className="mx-auto mt-6 flex size-64 flex-col items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-neutral-100 text-neutral-500">
          <AlertTriangle className="size-7 text-neutral-500" aria-hidden="true" />
          <span className="text-xs font-medium">Upload failed</span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <Button
            type="button"
            variant="outline"
            className="h-11 text-sm font-medium"
            onClick={onCancel}
          >
            Cancel
          </Button>
          <PrimaryButton type="button" onClick={onRetryFile}>
            Try Again
          </PrimaryButton>
        </div>
      </div>
    )
  }

  const displayScale = getBaseScale() * zoom

  return (
    <div className="p-6 sm:p-10">
      <DialogHeader className="items-center gap-1 text-center sm:text-center">
        <DialogTitle className="text-lg font-semibold text-neutral-900">
          Crop your photo
        </DialogTitle>
        <DialogDescription className="text-sm text-neutral-600">
          For best results, use a 400×400px image or above.
        </DialogDescription>
      </DialogHeader>

      <div className="mt-6 flex flex-col items-center gap-4">
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative size-64 cursor-grab touch-none overflow-hidden rounded-lg bg-neutral-900 active:cursor-grabbing select-none"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={imgRef}
            src={imageSrc}
            alt="Crop preview"
            draggable={false}
            onLoad={(e) => {
              const target = e.currentTarget
              setNaturalSize({
                width: target.naturalWidth,
                height: target.naturalHeight,
              })
            }}
            onError={() => setUploadFailed(true)}
            className="pointer-events-none absolute left-1/2 top-1/2 max-w-none origin-center"
            style={{
              width: naturalSize.width || "auto",
              height: naturalSize.height || "auto",
              transform: `translate(-50%, -50%) translate(${offset.x}px, ${offset.y}px) scale(${displayScale})`,
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-full border-2 border-white/90"
            style={{
              boxShadow: "0 0 0 9999px rgba(0, 0, 0, 0.52)",
            }}
          />
        </div>

        <div className="flex w-64 items-center gap-3">
          <button
            type="button"
            aria-label="Zoom out"
            onClick={() => updateZoom(zoom - 0.15)}
            className="rounded p-1 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
          >
            <Minus className="size-4" />
          </button>
          <input
            type="range"
            aria-label="Zoom"
            min={1}
            max={3}
            step={0.05}
            value={zoom}
            onChange={(e) => updateZoom(parseFloat(e.target.value))}
            className="h-1.5 w-full cursor-pointer accent-neutral-900"
          />
          <button
            type="button"
            aria-label="Zoom in"
            onClick={() => updateZoom(zoom + 0.15)}
            className="rounded p-1 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
          >
            <Plus className="size-4" />
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <Button
          type="button"
          variant="outline"
          className="h-11 text-sm font-medium"
          onClick={onCancel}
        >
          Cancel
        </Button>
        <PrimaryButton type="button" onClick={handleSave}>
          Save Photo
        </PrimaryButton>
      </div>
    </div>
  )
}
