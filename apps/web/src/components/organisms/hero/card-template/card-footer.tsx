import ActionButtons from "./action-buttons"

type Props = {
  signature: string
}

export default function CardFooter({ signature }: Props) {
  return (
    <div className="mt-6">
      <ActionButtons />

      <p className="mt-7 text-right font-heading text-base italic">
        С теплом, {signature}
      </p>
    </div>
  )
}
