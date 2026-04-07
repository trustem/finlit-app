interface Props {
  xp: number
}

export function XPBadge({ xp }: Props) {
  return (
    <div className="flex items-center gap-1.5 bg-yellow-400 text-yellow-900 font-bold text-sm px-3 py-1.5 rounded-full">
      <span>⚡</span>
      <span>{xp} XP</span>
    </div>
  )
}
