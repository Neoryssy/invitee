interface Props {
  text: string
}

export default function ({ text }: Props) {
  return (
    <p className="text-xs font-bold tracking-[0.15rem] text-[#d94e34] uppercase">
      {text}
    </p>
  )
}
