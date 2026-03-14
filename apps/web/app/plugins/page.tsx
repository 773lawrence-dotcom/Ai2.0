export default function PluginsPage() {
  return (
    <main style={{ maxWidth: 960, margin: '0 auto', padding: '4rem 2rem' }}>
      <h1 style={{ color: '#a78bfa' }}>Plugin Registry</h1>
      <p style={{ color: '#aaa' }}>
        View and manage registered AI2 plugins. Plugins are described using an OpenAPI-inspired manifest schema.
      </p>
      <div style={{ background: '#1a1a2e', border: '1px solid #333', borderRadius: 8, padding: '2rem', marginTop: '1.5rem' }}>
        <h2 style={{ color: '#60a5fa', marginTop: 0 }}>Registered Plugins</h2>
        <p style={{ color: '#666', fontStyle: 'italic' }}>
          Connect to the API at <code style={{ color: '#a78bfa' }}>GET /plugins</code> to list plugins.
        </p>
      </div>
    </main>
  );
}
