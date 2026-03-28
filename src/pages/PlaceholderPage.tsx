import { Link } from 'react-router-dom'

type PlaceholderPageProps = {
  title: string
}

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <div
      style={{
        minHeight: '100dvh',
        display: 'grid',
        placeItems: 'center',
        fontFamily: "'Inter', system-ui, sans-serif",
        padding: '2rem',
        color: '#1a1a2e',
      }}
    >
      <div style={{ textAlign: 'center', maxWidth: 360 }}>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{title}</h1>
        <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>
          This route is ready for your next screen. Wire it to Laravel when you are ready.
        </p>
        <Link
          to="/login"
          style={{ color: '#4b49e7', fontWeight: 600, textDecoration: 'none' }}
        >
          Back to login
        </Link>
      </div>
    </div>
  )
}
