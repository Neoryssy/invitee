import { useMemo } from "react"

const LEAVES = ["🍂", "🍁", "🍃"]

type FallingLeaf = {
  id: number
  char: string
  size: number
  fallDuration: number
  bounceDuration: number
  spinDuration: number
  delay: number
  opacity: number
}

export default function FallingLeaves({ count = 15 }: { count?: number }) {
  const leaves = useMemo<FallingLeaf[]>(
    () =>
      Array.from({ length: count }, (_, id) => {
        const size = 1 + Math.random() * 1.2
        const fallDuration = 12 + Math.random() * 5 // 6–11s падение
        const wallHits = 0 + Math.floor(Math.random() * 3) // 2–6 касаний стен
        const bounceDuration = fallDuration / wallHits // одна половина = один отскок
        const spinDuration = 3 + Math.random() * 4

        return {
          id,
          char: LEAVES[Math.floor(Math.random() * LEAVES.length)],
          size,
          fallDuration,
          bounceDuration,
          spinDuration,
          delay: -Math.random() * fallDuration, // старт «в середине пути»
          opacity: 0.5 + Math.random() * 0.5,
        }
      }),
    [count]
  )

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {leaves.map((leaf) => (
        <span
          key={leaf.id}
          className="absolute top-0 left-0 w-full animate-fall"
          style={{
            fontSize: `${leaf.size}rem`,
            animationDuration: `${leaf.fallDuration}s`,
            animationDelay: `${leaf.delay}s`,
            opacity: leaf.opacity,
          }}
        >
          <span
            className="absolute animate-leaf-bounce"
            style={{ animationDuration: `${leaf.bounceDuration}s` }}
          >
            <span
              className="inline-block animate-leaf-spin"
              style={{ animationDuration: `${leaf.spinDuration}s` }}
            >
              {leaf.char}
            </span>
          </span>
        </span>
      ))}
    </div>
  )
}
