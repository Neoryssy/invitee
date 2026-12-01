import backdropImg from "./backdrop-img.jpg"

export default function Backdrop() {
  return (
    <img
      src={backdropImg.src}
      alt="Backdrop"
      className="absolute -top-10 -left-10 hidden h-56 w-44 rotate-[-8deg] rounded-3xl sm:block"
    />
  )
}
