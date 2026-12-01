import { cn } from "@workspace/ui/lib/utils"

interface Props {
  number: string
  title: string
  text: string
  className?: string
}

export default function ({ number, text, title, className }: Props) {
  return (
    <div
      className={cn(
        "flex items-center gap-5 rounded-4xl bg-white p-6 shadow-[0_10px_30px_-20px_rgb(138_46_28/0.4)] duration-150 hover:-translate-y-1 opacity-0 intersection:animate-fade-up",
        className
      )}
    >
      <span className="bg-warm-romance bg-clip-text font-heading text-4xl font-semibold text-transparent">
        {number}
      </span>
      <div>
        <p className="text-xl font-bold">{title}</p>
        <span className="text-muted-foreground">{text}</span>
      </div>
    </div>
  )
}
