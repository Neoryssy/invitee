import { motion } from "motion/react"
import StartButton from "@/components/atoms/start-button"
import { Badge } from "@workspace/ui/components/badge"
import { Heart, Sparkles } from "lucide-react"

export default function HeroIntro() {
  return (
    <div className="animate-fade-up">
      <div className="grid gap-6">
        <Badge
          variant="secondary"
          className="h-fit gap-2 bg-coral/25 px-4 py-1.5 font-bold text-dark-orange"
        >
          <Sparkles className="size-3.5" />
          <span className="text-xs font-bold tracking-widest uppercase">
            Приглашения на свидание
          </span>
        </Badge>

        <h1 className="font-heading text-5xl leading-[1.05] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
          Пригласите на свидание{" "}
          <span className="bg-linear-120 from-coral via-light-salmon to-light-coral bg-clip-text text-transparent italic">
            красиво
          </span>
        </h1>

        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
          Создайте личное приглашение с датой, местом и тёплыми словами — и
          отправьте его одной ссылкой. А чтобы ответ точно был «да», кнопка
          «нет» будет убегать.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <StartButton text="Создать приглашение" />

          <a
            href="#how"
            className="text-sm font-semibold text-[#D94E34] underline-offset-4 hover:underline"
          >
            Как это работает
          </a>
        </div>

        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <div className="flex -space-x-2">
            <span className="grid size-8 place-items-center rounded-full border-2 border-background bg-coral">
              <Heart
                fill="currentColor"
                strokeWidth={0}
                className="size-3.5 text-white"
              />
            </span>
            <span className="grid size-8 place-items-center rounded-full border-2 border-background bg-light-salmon">
              <Heart
                fill="currentColor"
                strokeWidth={0}
                className="size-3.5 text-white"
              />
            </span>
            <span className="grid size-8 place-items-center rounded-full border-2 border-background bg-light-coral">
              <Heart
                fill="currentColor"
                strokeWidth={0}
                className="size-3.5 text-white"
              />
            </span>
          </div>
          Бесплатно, без регистрации, за пару минут
        </div>
      </div>
    </div>
  )
}
