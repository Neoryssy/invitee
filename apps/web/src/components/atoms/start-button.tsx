import { ArrowRight } from "lucide-react"

interface Props {
  text: string
}

export default function StartButton({ text }: Props) {
  return (
    <a
      href="/create"
      className="group/button inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-warm-romance bg-clip-padding px-8 py-4 font-medium whitespace-nowrap text-white shadow-[0_14px_40px_-12px_rgb(224_83_60/0.7)] transition-[transform,translate,box-shadow] duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-12px_rgb(224_83_60/0.8)]"
    >
      {text}
      <ArrowRight className="size-5" />
    </a>
  )
}
