export default function LLMPage() {
  return (
    <main style={{ maxWidth: 960, margin: '0 auto', padding: '4rem 2rem' }}>
      <h1 style={{ color: '#a78bfa' }}>LLM Orchestration</h1>
      <p style={{ color: '#aaa' }}>
        The AI2 platform uses an abstract LLM provider interface. The default provider is{' '}
        <strong style={{ color: '#60a5fa' }}>OpenAI GPT-5.2</strong>.
      </p>
      <div style={{ background: '#1a1a2e', border: '1px solid #333', borderRadius: 8, padding: '2rem', marginTop: '1.5rem' }}>
        <h2 style={{ color: '#60a5fa', marginTop: 0 }}>Configuration</h2>
        <ul style={{ color: '#aaa', lineHeight: 2 }}>
          <li><code style={{ color: '#a78bfa' }}>EMERGENT_LLM_KEY</code> – OpenAI API key</li>
          <li><code style={{ color: '#a78bfa' }}>JWT_SECRET</code> – Secret for JWT signing</li>
          <li><code style={{ color: '#a78bfa' }}>STRIPE_SECRET_KEY</code> – Stripe secret (optional)</li>
        </ul>
      </div>
    </main>
  );
}
