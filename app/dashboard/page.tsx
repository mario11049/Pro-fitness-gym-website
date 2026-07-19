'use client'

import Link from 'next/link'

export default function Dashboard() {
  const stats = [
    { label: 'Workouts', value: '0' },
    { label: 'Calories', value: '0' },
    { label: 'Streak', value: '0' },
    { label: 'Goals', value: '0' },
  ]

  const modules = [
    { title: 'Workouts', desc: 'Track your training', icon: '💪', href: '/workouts' },
    { title: 'Nutrition', desc: 'Log your meals', icon: '🥗', href: '/meals' },
    { title: 'Classes', desc: 'Join sessions', icon: '🏋️', href: '/classes' },
    { title: 'Goals', desc: 'Set your targets', icon: '🎯', href: '/goals' },
  ]

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0a0a',
      color: '#fff',
      padding: '60px 24px',
      position: 'relative',
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        
        {/* Header */}
        <div className="fade-up" style={{ marginBottom: '60px' }}>
          <p style={{ 
            fontSize: '12px', 
            letterSpacing: '3px', 
            color: '#666', 
            marginBottom: '12px',
            textTransform: 'uppercase'
          }}>
            Welcome back
          </p>
          <h1 style={{ 
            fontSize: '56px', 
            fontWeight: '700', 
            margin: '0 0 12px 0',
            letterSpacing: '-2px',
            background: 'linear-gradient(135deg, #fff 0%, #888 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Dashboard
          </h1>
          <p style={{ color: '#888', fontSize: '16px', margin: 0 }}>
            Your fitness overview
          </p>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
          marginBottom: '60px',
        }}>
          {stats.map((stat, i) => (
            <div 
              key={stat.label}
              className={`fade-up delay-${i + 1}`}
              style={{
                background: '#141414',
                border: '1px solid #222',
                borderRadius: '16px',
                padding: '24px',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#6366f1'
                e.currentTarget.style.transform = 'translateY(-4px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#222'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <p style={{ 
                fontSize: '11px', 
                letterSpacing: '2px', 
                color: '#666', 
                marginBottom: '12px',
                textTransform: 'uppercase',
              }}>
                {stat.label}
              </p>
              <p style={{ 
                fontSize: '40px', 
                fontWeight: '700', 
                margin: 0,
                letterSpacing: '-1px'
              }}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Modules Section */}
        <div className="fade-up delay-5" style={{ marginBottom: '60px' }}>
          <p style={{ 
            fontSize: '12px', 
            letterSpacing: '3px', 
            color: '#666', 
            marginBottom: '20px',
            textTransform: 'uppercase'
          }}>
            Explore
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '16px',
          }}>
            {modules.map((module, i) => (
              <Link 
                href={module.href} 
                key={module.title}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div 
                  style={{
                    background: '#141414',
                    border: '1px solid #222',
                    borderRadius: '20px',
                    padding: '32px',
                    cursor: 'pointer',
                    transition: 'all 0.4s ease',
                    height: '100%',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#1a1a1a'
                    e.currentTarget.style.borderColor = '#6366f1'
                    e.currentTarget.style.transform = 'translateY(-6px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#141414'
                    e.currentTarget.style.borderColor = '#222'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  <div style={{ fontSize: '32px', marginBottom: '16px' }}>
                    {module.icon}
                  </div>
                  <h3 style={{ 
                    fontSize: '20px', 
                    fontWeight: '600', 
                    margin: '0 0 6px 0'
                  }}>
                    {module.title}
                  </h3>
                  <p style={{ 
                    color: '#888', 
                    fontSize: '14px', 
                    margin: 0
                  }}>
                    {module.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="fade-in delay-8" style={{
          marginTop: '80px',
          paddingTop: '24px',
          borderTop: '1px solid #222',
          textAlign: 'center',
          color: '#444',
          fontSize: '12px',
          letterSpacing: '2px',
          textTransform: 'uppercase'
        }}>
          Pro Fitness © 2025
        </div>
      </div>
    </div>
  )
}