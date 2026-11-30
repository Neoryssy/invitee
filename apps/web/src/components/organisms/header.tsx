import Logo from "../logo"
import CreateButton from "../molecules/create-button"

export default function Header() {
  return (
    <header className="mx-auto h-20 w-full max-w-7xl px-5 sm:px-8">
      <div className="mx-auto flex h-full items-center justify-between gap-4">
        <div>
          <Logo />
        </div>

        <div className="flex items-center gap-4">
          <CreateButton />
        </div>
      </div>
    </header>
  )
}
