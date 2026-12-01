import { Button } from "@workspace/ui/components/button"
import { Heart } from "lucide-react"
import { useSpring } from "motion/react"
import { useRef, useState } from "react"
import { motion } from "motion/react"
import FallingEmojis from "./falling-emojis"

interface Props {
  image: { src: string; alt: string }
}

const PADDING = 12

export default function HeroPhone({ image }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const denyButtonRef = useRef<HTMLButtonElement>(null)

  const x = useSpring(0, { stiffness: 300, damping: 20 })
  const y = useSpring(0, { stiffness: 300, damping: 20 })

  const handleHoverStart = (event: PointerEvent) => {
    const button = denyButtonRef.current
    const container = containerRef.current
    if (!button || !container) return

    const btnRect = button.getBoundingClientRect()
    const contRect = container.getBoundingClientRect()

    const baseLeft = btnRect.left - x.get()
    const baseTop = btnRect.top - y.get()

    const minX = contRect.left + PADDING - baseLeft
    const maxX = contRect.right - PADDING - (baseLeft + btnRect.width)
    const minY = contRect.top + PADDING - baseTop
    const maxY = contRect.bottom - PADDING - (baseTop + btnRect.height)

    if (maxX <= minX || maxY <= minY) return

    x.set(minX + Math.random() * (maxX - minX))
    y.set(minY + Math.random() * (maxY - minY))
  }

  return (
    <div className="max-w-80 rounded-4xl bg-foreground p-4">
      <div className="aspect-9/19.5 relative overflow-hidden rounded-4xl bg-coral">
        <FallingEmojis />

        <div className="absolute inset-0 grid grid-rows-[auto_1fr]">
          <div className="flex justify-center py-2">
            <div className="h-8 w-25 rounded-full bg-foreground"></div>
          </div>

          <div
            ref={containerRef}
            className="flex w-full flex-col items-center justify-center gap-5"
          >
            <img src={image.src} alt={image.alt} className="w-40" />
            <p className="px-10 text-center text-2xl font-bold text-white">
              Вика, пойдешь со мной на свидание?
            </p>
            <div className="flex gap-3">
              <Button
                size="lg"
                className="bg-[#3D1308] px-6 py-2.5 text-sm font-semibold text-white"
              >
                Да!
                <Heart
                  fill="currentColor"
                  strokeWidth={0}
                  className="text-yellow-300"
                />
              </Button>
              <motion.button
                ref={denyButtonRef}
                style={{ x, y }}
                onHoverStart={handleHoverStart}
                className="rounded-full bg-white/75 px-6 py-2.5 text-sm font-semibold"
              >
                Нет
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
