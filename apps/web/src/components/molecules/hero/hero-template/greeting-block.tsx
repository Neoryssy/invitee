type Props = { name: string }

export default function GreetingBlock({ name }: Props) {
  return (
    <div className="mt-6">
      <p>Приглашение для</p>
      <h3 className="mt-1 font-heading text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
        {name}
      </h3>
    </div>
  )
}
