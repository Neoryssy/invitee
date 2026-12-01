interface Props {
  text: string
}

export default function ({ text }: Props) {
  return (
    <h2 className="mt-3 font-heading text-4xl font-semibold tracking-[0.15rem] sm:text-5xl">
      {text}
    </h2>
  )
}
