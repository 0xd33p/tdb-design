"use client"

import { useState } from "react"
import { ImageOffIcon } from "lucide-react"

import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"
import type { ImageLightboxItem } from "./types"

export function LightboxImage({ image }: { image: ImageLightboxItem }) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    "loading",
  )

  return (
    <div className="pointer-events-none relative flex h-full w-full items-center justify-center">
      {status === "loading" ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <Spinner />
        </div>
      ) : null}
      {status === "error" ? (
        <div
          role="alert"
          className="pointer-events-auto flex max-w-xs flex-col items-center gap-2 px-4 text-center text-sm text-muted-foreground"
        >
          <ImageOffIcon aria-hidden="true" className="size-8" />
          <span>Couldn&apos;t load this image.</span>
        </div>
      ) : (
        <img
          src={image.src}
          alt={image.filename}
          draggable={false}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={cn(
            "pointer-events-auto max-h-full max-w-full object-contain transition-opacity",
            status === "loading" && "opacity-0",
          )}
        />
      )}
    </div>
  )
}
