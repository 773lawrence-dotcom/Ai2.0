export default function WorkflowsPage() {
  return (
    <main style={{ maxWidth: 960, margin: '0 auto', padding: '4rem 2rem' }}>
      <h1 style={{ color: '#a78bfa' }}>Workflow Engine</h1>
      <p style={{ color: '#aaa' }}>
        Compile natural-language plans into executable linear node graphs and run plugin calls.
      </p>
      <div style={{ background: '#1a1a2e', border: '1px solid #333', borderRadius: 8, padding: '2rem', marginTop: '1.5rem' }}>
        <h2 style={{ color: '#60a5fa', marginTop: 0 }}>Submit a Plan</h2>
        <p style={{ color: '#666', fontStyle: 'italic' }}>
          POST to <code style={{ color: '#a78bfa' }}>/workflows/compile</code> or{' '}
          <code style={{ color: '#a78bfa' }}>/workflows/execute</code> with a natural-language plan.
        </p>
      </div>
    </main>
  );
}
