import { cn } from "@workspace/ui/lib/utils"
import { type LucideIcon } from "lucide-react"

interface Props {
  icon: LucideIcon
  cardTitle: string
  cardText: string
  className?: string
}

export default function WhyItWorksCard({
  cardText,
  cardTitle,
  icon: Icon,
  className,
}: Props) {console.log(className)
  return (
    <div
      className={cn(
        "group rounded-4xl border p-8 duration-150 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgb(138_46_28/0.45)]",
        className
      )}
    >
      <Icon className="size-7 duration-150 group-hover:scale-110" />
      <h3 className="mt-6 font-heading text-2xl font-semibold">{cardTitle}</h3>
      <p className="mt-3">{cardText}</p>
    </div>
  )
}
