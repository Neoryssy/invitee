import Eyebrow from "../atoms/eyebrow"
import Heading from "../atoms/heading"
import { cn } from "@workspace/ui/lib/utils"

interface Props {
  eyebrow?: string
  title: string
  text?: string
  image?: { src: string; alt: string }
  class?: string
}

export default function SectionHeader({
  title,
  class: className,
  eyebrow,
  image,
  text,
}: Props) {
  return (
    <div
      className={cn(
        "max-w-2xl opacity-0 intersection:animate-fade-up",
        className
      )}
    >
      {eyebrow && <Eyebrow text={eyebrow} />}
      <Heading text={title} />
      {text && (
        <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
          {text}
        </p>
      )}
      {image && (
        <img
          src={image.src}
          alt={image.alt}
          className="mt-5 hidden h-64 w-full rounded-3xl object-cover lg:block"
        />
      )}
    </div>
  )
}
