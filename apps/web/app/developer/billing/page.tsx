export default function BillingPage() {
  return (
    <main style={{ maxWidth: 960, margin: '0 auto', padding: '4rem 2rem' }}>
      <h1 style={{ color: '#a78bfa' }}>Billing</h1>
      <div style={{
        background: '#1a1a2e',
        border: '1px solid #713f12',
        borderRadius: 8,
        padding: '2rem',
        marginTop: '1.5rem',
      }}>
        <h2 style={{ color: '#fef08a', marginTop: 0 }}>⚡ Stripe Integration – Coming Soon</h2>
        <p style={{ color: '#aaa' }}>
          Subscription management and usage-based billing via Stripe will be available in a future release.
        </p>
        <p style={{ color: '#666', fontSize: '0.85rem' }}>
          Backend placeholder: <code style={{ color: '#a78bfa' }}>POST /developer/billing/checkout</code>
        </p>
      </div>
    </main>
  );
}
