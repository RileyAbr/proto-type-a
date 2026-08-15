export function SlashIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-hidden="true"
      className={className}
    >
      <path
        stroke="var(--control-icon-background-cover)"
        strokeWidth="6"
        d="M20 4 4 20"
      />
      <path d="M20 4 4 20" />
    </svg>
  )
}
