import { useCallback, useState } from "react"
import preview from "../../../.storybook/preview"
import { expect, waitFor } from "storybook/test"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "./carousel"

const slides = [
  {
    title: "Design systems that scale",
    description:
      "Tokens, primitives, and patterns shared across every product surface.",
    style: {
      background: "linear-gradient(135deg, #18181b, #3f3f46)",
      color: "#fafafa",
    },
  },
  {
    title: "Ship accessible interfaces",
    description:
      "Keyboard support, clear focus states, and semantic markup out of the box.",
    style: {
      background: "linear-gradient(135deg, #d4d4d8, #a1a1aa)",
      color: "#18181b",
    },
  },
  {
    title: "Document every state",
    description:
      "Review loading, empty, error, and interactive states in one place.",
    style: {
      background: "linear-gradient(135deg, #52525b, #27272a)",
      color: "#fafafa",
    },
  },
]

const meta = preview.meta({
  component: Carousel,
  parameters: { layout: "centered" },
})

function CarouselDemo({
  orientation = "horizontal",
}: {
  orientation?: "horizontal" | "vertical"
}) {
  const [current, setCurrent] = useState(1)
  const handleApi = useCallback((api: CarouselApi) => {
    if (!api) return
    const update = () => setCurrent(api.selectedScrollSnap() + 1)
    update()
    api.on("select", update)
    api.on("reInit", update)
  }, [])
  const isVertical = orientation === "vertical"

  return (
    <div
      className={
        isVertical
          ? "flex flex-col items-center gap-4 py-12"
          : "flex flex-col items-center gap-4 px-12"
      }
    >
      <Carousel
        orientation={orientation}
        setApi={handleApi}
        className="w-full max-w-xs"
      >
        <CarouselContent className={isVertical ? "h-72" : undefined}>
          {slides.map((slide, index) => (
            <CarouselItem key={slide.title}>
              <div
                className={
                  isVertical
                    ? "flex h-full flex-col justify-between rounded-xl p-6"
                    : "flex aspect-[4/3] flex-col justify-between rounded-xl p-6"
                }
                style={slide.style}
              >
                <span className="text-xs font-medium tracking-widest uppercase opacity-70">
                  0{index + 1} / 0{slides.length}
                </span>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold">{slide.title}</h3>
                  <p className="text-sm opacity-80">{slide.description}</p>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
      <p className="text-sm text-muted-foreground">
        Slide {current} of {slides.length}
      </p>
    </div>
  )
}

export const Default = meta.story({
  render: () => <CarouselDemo />,
  play: async ({ canvas, userEvent }) => {
    const previous = canvas.getByRole("button", { name: "Previous slide" })
    const next = canvas.getByRole("button", { name: "Next slide" })

    expect(canvas.getByText("Slide 1 of 3")).toBeVisible()
    await waitFor(() => expect(next).toBeEnabled())
    expect(previous).toBeDisabled()

    await userEvent.click(next)
    await waitFor(() => expect(canvas.getByText("Slide 2 of 3")).toBeVisible())
    expect(previous).toBeEnabled()

    await userEvent.click(next)
    await waitFor(() => expect(canvas.getByText("Slide 3 of 3")).toBeVisible())
    expect(next).toBeDisabled()

    await userEvent.click(previous)
    await waitFor(() => expect(canvas.getByText("Slide 2 of 3")).toBeVisible())
  },
})

export const Vertical = meta.story({
  render: () => <CarouselDemo orientation="vertical" />,
  play: async ({ canvas, userEvent }) => {
    const next = canvas.getByRole("button", { name: "Next slide" })

    expect(canvas.getByText("Slide 1 of 3")).toBeVisible()
    await waitFor(() => expect(next).toBeEnabled())

    await userEvent.click(next)
    await waitFor(() => expect(canvas.getByText("Slide 2 of 3")).toBeVisible())
  },
})
