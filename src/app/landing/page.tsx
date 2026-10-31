import { Link } from '@/components/Link'

export default function LandingPage() {
  return (
    <div
      style={{
        display: 'grid',
        placeItems: 'center',
        width: '100vw',
        height: '100vh',
      }}
    >
      <h1>Welcome to rileyabrahamson.com</h1>

      <div>Hello World!</div>

      <Link href={'/landing/enter'}>Enter Site</Link>
    </div>
  )
}
