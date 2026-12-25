import SnakeGame from "@/components/snake-game"

export default function NotFoundClient() {
  return (
    <div className="lost">
      <h1>404</h1>
      <p>There&apos;s no page here. There is snake though.</p>
      <SnakeGame />
    </div>
  )
}
