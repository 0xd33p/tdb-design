import { useState } from "react"
import Cropper, { type Area, type Point } from "react-easy-crop"

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Spinner } from "@/components/ui/spinner"
import { cropSquare } from "./crop-square"
import type { UserSettingsDialogLabels } from "./types"

const MIN_ZOOM = 1
const MAX_ZOOM = 3

export type AvatarCropDialogProps = {
  source: string
  labels: UserSettingsDialogLabels["account"]["avatar"]
  cancelLabel: string
  onCancel: () => void
  onSave: (blob: Blob) => Promise<void>
}

export function AvatarCropDialog({
  source,
  labels,
  cancelLabel,
  onCancel,
  onSave,
}: AvatarCropDialogProps) {
  const [crop, setCrop] = useState<Point>({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(MIN_ZOOM)
  const [area, setArea] = useState<Area | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function save() {
    if (!area) return
    let blob: Blob
    try {
      blob = await cropSquare(source, area)
    } catch {
      setError(labels.unreadable)
      return
    }
    setError(null)
    setSaving(true)
    try {
      await onSave(blob)
    } catch {
      setSaving(false)
    }
  }

  return (
    <Dialog open onOpenChange={(open) => !open && !saving && onCancel()}>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>{labels.cropTitle}</DialogTitle>
        </DialogHeader>
        <div className="relative aspect-square w-full overflow-hidden rounded-md bg-muted">
          <Cropper
            image={source}
            crop={crop}
            zoom={zoom}
            minZoom={MIN_ZOOM}
            maxZoom={MAX_ZOOM}
            aspect={1}
            cropShape="round"
            showGrid={false}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={(_, pixels) => setArea(pixels)}
          />
        </div>
        <Field>
          <FieldLabel>{labels.zoom}</FieldLabel>
          <Slider
            aria-label={labels.zoom}
            min={MIN_ZOOM}
            max={MAX_ZOOM}
            step={0.01}
            value={[zoom]}
            onValueChange={(next) =>
              setZoom(typeof next === "number" ? next : next[0])
            }
          />
          {error ? <FieldError errors={[{ message: error }]} /> : null}
        </Field>
        <DialogFooter>
          <Button variant="outline" onClick={onCancel} disabled={saving}>
            {cancelLabel}
          </Button>
          <Button
            onClick={save}
            disabled={!area || saving}
            data-testid="avatar-save"
          >
            {saving && <Spinner />}
            {labels.save}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
