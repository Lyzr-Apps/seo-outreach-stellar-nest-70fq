export default function NotFound() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#0f172a',
      fontFamily: 'system-ui, -apple-system, sans-serif',
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '4rem', fontWeight: 'bold', color: '#e2e8f0', marginBottom: '1rem' }}>404</h1>
        <p style={{ color: '#94a3b8', fontSize: '1.125rem', marginBottom: '1.5rem' }}>Page not found</p>
        <a
          href="/"
          style={{
            display: 'inline-block',
            padding: '0.75rem 1.5rem',
            backgroundColor: '#e2e8f0',
            color: '#0f172a',
            borderRadius: '0.5rem',
            fontWeight: 500,
            textDecoration: 'none',
          }}
        >
          Go Home
        </a>
      </div>
    </div>
  )
}
