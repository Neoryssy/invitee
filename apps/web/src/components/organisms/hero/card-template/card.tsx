import { Heart } from "lucide-react"
import CardHeader from "./card-header"
import MessageBox from "@/components/molecules/hero/hero-template/message-box"
import EventDetailsList from "./event-details-list"
import CardFooter from "./card-footer"

export default function InvitationCard() {
  return (
    <div className="rotate-3 animate-float-slow [--tilt:2deg]">
      <div className="relative overflow-hidden rounded-4xl bg-warm-card p-7 sm:p-9">
        <Heart
          strokeWidth={0}
          fill="currentColor"
          className="pointer-events-none absolute -top-10 -right-10 size-48 text-white opacity-15"
        />
        <Heart
          strokeWidth={0}
          fill="currentColor"
          className="pointer-events-none absolute -bottom-10 left-10 size-24 rotate-12 text-white opacity-15"
        />

        <CardHeader activity="Прогулка" name="Алёна" />

        <p className="mt-4 max-w-md font-heading text-lg italic">
          Приглашаю тебя на прогулку. Скажешь "да"?
        </p>

        <MessageBox
          text="Говорят, у нас в городе очень красивая набережная. Хочу увидеть её вместе
            с тобой"
        />

        <EventDetailsList
          date="13 декабря, воскресенье"
          time="20:30"
          location="У набережной"
        />

        <CardFooter signature="Дима" />
      </div>
    </div>
  )
}
