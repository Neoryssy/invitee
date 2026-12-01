import { useMemo } from "react"

const EMOJIS = ["💖", "💘", "💕", "🌹", "💌", "🥰", "😍"]

type FallingEmoji = {
  id: number
  char: string
  left: number
  delay: number
  duration: number
  size: number
  drift: number
  opacity: number
}

type Props = {
  count?: number
  minDuration?: number  // самые быстрые, сек
  maxDuration?: number  // самые медленные, сек
  parallax?: boolean    // крупнее → быстрее
}

export default function FallingEmojis({
  count = 15,
  minDuration = 3,
  maxDuration = 12,
  parallax = true,
}: Props) {
  const emojis = useMemo<FallingEmoji[]>(() => {
    return Array.from({ length: count }, (_, id) => {
      // 1. Размер — независим от скорости
      const size = 0.9 + Math.random() * 1.1

      // 2. Скорость
      let duration: number
      if (parallax) {
        // Крупнее → быстрее (ближе к «камере»)
        // size 0.9 → duration = maxDuration
        // size 2.0 → duration = minDuration
        const t = (size - 0.9) / 1.1            // 0…1
        duration = maxDuration - t * (maxDuration - minDuration)
        // Плюс немного шума, чтобы два эмодзи одного размера не летели синхронно
        duration *= 0.85 + Math.random() * 0.3
      } else {
        // Полностью случайная скорость в диапазоне
        duration = minDuration + Math.random() * (maxDuration - minDuration)
      }

      // 3. Отрицательный delay: эмодзи уже в полёте на монтировании
      const delay = -Math.random() * duration

      // 4. Прозрачность тоже от глубины
      const opacity = 0.35 + Math.min(0.65, (size - 0.9) * 0.6)

      return {
        id,
        char: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
        left: Math.random() * 100,
        delay,
        duration,
        size,
        drift: (Math.random() - 0.5) * 40,
        opacity,
      }
    })
  }, [count, minDuration, maxDuration, parallax])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {emojis.map((e) => (
        <span
          key={e.id}
          className="absolute top-0 animate-fall select-none"
          style={{
            left: `${e.left}%`,
            fontSize: `${e.size}rem`,
            opacity: e.opacity,
            animationDelay: `${e.delay}s`,
            animationDuration: `${e.duration}s`,
            ["--drift" as string]: `${e.drift}px`,
          }}
        >
          {e.char}
        </span>
      ))}
    </div>
  )
}