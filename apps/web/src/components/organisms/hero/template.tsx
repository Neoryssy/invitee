import Backdrop from "@/components/molecules/hero/hero-template/backdrop/backdrop"
import InvitationCard from "./card-template/card"

export default function Template() {
  return (
    <div className="relative mx-auto max-w-md animate-fade-left">
      <Backdrop />
      <InvitationCard />
    </div>
  )
}
