import Link from 'next/link';

export default function DeveloperPage() {
  return (
    <main style={{ maxWidth: 960, margin: '0 auto', padding: '4rem 2rem' }}>
      <h1 style={{ color: '#a78bfa' }}>Developer Hub</h1>
      <p style={{ color: '#aaa' }}>Manage your API access, billing, and integrations.</p>
      <nav style={{ display: 'flex', gap: '1rem', marginTop: '2rem', flexWrap: 'wrap' }}>
        {[
          { href: '/developer/billing', label: 'Billing (Stripe)' },
          { href: '/developer/keys', label: 'API Keys' },
          { href: '/plugins', label: 'Plugin Registry' },
          { href: '/workflows', label: 'Workflow Engine' },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            style={{
              background: '#1a1a2e',
              border: '1px solid #333',
              borderRadius: 8,
              padding: '1rem 1.5rem',
              color: '#60a5fa',
              textDecoration: 'none',
              fontSize: '0.95rem',
            }}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </main>
  );
}
