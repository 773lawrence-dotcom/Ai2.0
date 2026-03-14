export default function ActivatePage() {
  return (
    <main style={{ maxWidth: 960, margin: '0 auto', padding: '4rem 2rem' }}>
      <h1 style={{ color: '#a78bfa' }}>Tony-Stark Activation</h1>
      <p style={{ color: '#aaa' }}>
        Speak the phrase <strong style={{ color: '#fbbf24' }}>"Tony-Stark"</strong> followed by your command to activate
        the planner agent.
      </p>
      <div style={{
        background: '#1a1a2e',
        border: '1px solid #333',
        borderRadius: 8,
        padding: '2rem',
        marginTop: '1.5rem',
        fontFamily: 'monospace',
      }}>
        <p style={{ color: '#60a5fa', margin: 0 }}>Example:</p>
        <pre style={{ color: '#a78bfa', marginTop: '0.5rem' }}>
          {`POST /activate\n{\n  "command": "Tony-Stark search the web for AI news"\n}`}
        </pre>
      </div>
    </main>
  );
}
