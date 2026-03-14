import Link from 'next/link';

export default function HomePage() {
  return (
    <main style={{ maxWidth: 960, margin: '0 auto', padding: '4rem 2rem' }}>
      <header style={{ marginBottom: '3rem', borderBottom: '1px solid #333', paddingBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', background: 'linear-gradient(90deg,#a78bfa,#60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          AI2 Platform
        </h1>
        <p style={{ color: '#aaa', fontSize: '1.1rem' }}>AI Automation Platform – Developer Hub</p>
      </header>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px,1fr))', gap: '1.5rem' }}>
        <FeatureCard
          title="Plugin Registry"
          description="Register and manage AI plugins using an OpenAPI-inspired manifest schema."
          href="/plugins"
          status="available"
        />
        <FeatureCard
          title="Workflow Engine"
          description="Compile natural-language plans into executable linear node graphs."
          href="/workflows"
          status="available"
        />
        <FeatureCard
          title="Developer Hub"
          description="Access API keys, billing, and developer tools."
          href="/developer"
          status="available"
        />
        <FeatureCard
          title="Billing (Stripe)"
          description="Manage subscriptions and usage-based billing."
          href="/developer/billing"
          status="coming_soon"
        />
        <FeatureCard
          title="Tony-Stark Mode"
          description='Activate the planner agent with the phrase "Tony-Stark".'
          href="/activate"
          status="available"
        />
        <FeatureCard
          title="LLM Orchestration"
          description="Abstract multi-provider LLM interface with OpenAI GPT-5.2 default."
          href="/llm"
          status="available"
        />
      </section>
    </main>
  );
}

interface FeatureCardProps {
  title: string;
  description: string;
  href: string;
  status: 'available' | 'coming_soon';
}

function FeatureCard({ title, description, href, status }: FeatureCardProps) {
  return (
    <Link href={href} style={{ textDecoration: 'none' }}>
      <div style={{
        background: '#1a1a2e',
        border: '1px solid #333',
        borderRadius: 12,
        padding: '1.5rem',
        cursor: 'pointer',
        transition: 'border-color 0.2s',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
          <h2 style={{ margin: 0, fontSize: '1.1rem', color: '#e0e0ff' }}>{title}</h2>
          <span style={{
            fontSize: '0.7rem',
            padding: '2px 8px',
            borderRadius: 9999,
            background: status === 'available' ? '#166534' : '#713f12',
            color: status === 'available' ? '#bbf7d0' : '#fef08a',
          }}>
            {status === 'available' ? 'Available' : 'Coming Soon'}
          </span>
        </div>
        <p style={{ margin: 0, color: '#888', fontSize: '0.9rem', lineHeight: 1.5 }}>{description}</p>
      </div>
    </Link>
  );
}
