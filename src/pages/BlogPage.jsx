import React from 'react';
import SEO from '../components/SEO.jsx';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const blogPosts = [
  {
    id: 1,
    title: 'VisvasaHome: Our Journey in the Pink City',
    excerpt: 'How we started building the most reliable home services platform in Jaipur, and our vision for the future of local services in India.',
    date: 'Oct 8, 2026',
    author: 'Kunal Mittal',
    category: 'Company News',
    imageUrl: 'https://media.licdn.com/dms/image/v2/D5603AQF9bQ6BLGd3XA/profile-displayphoto-scale_400_400/B56Zwej3epJEAg-/0/1770039247074?e=1793232000&v=beta&t=f2Pnr-dK0Y2aZbQQm0u75C_Xh-I5CRteAJkTn9NilEU',
  },
  {
    id: 2,
    title: '5 Tips for Maintaining Your AC During Summer',
    excerpt: 'Keep your cooling systems running efficiently with these simple, expert-approved maintenance tips before the intense summer hits.',
    date: 'Sep 24, 2026',
    author: 'Operations Team',
    category: 'Home Care',
    imageUrl: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&q=80',
  },
  {
    id: 3,
    title: 'Why We Background Check Every Professional',
    excerpt: 'Trust is the foundation of VisvasaHome. Learn about our rigorous 5-step verification process for every service partner we onboard.',
    date: 'Sep 15, 2026',
    author: 'Trust & Safety',
    category: 'Safety',
    imageUrl: 'https://images.unsplash.com/photo-1584433144859-1fc3ab64a957?w=800&q=80',
  }
];

export default function BlogPage() {
  return (
    <div className="page-container" style={{ padding: 'clamp(40px, 6vw, 80px) 16px 80px', maxWidth: '1000px', margin: '0 auto', minHeight: '80vh' }}>
      <SEO
        title="Home Care Blog &amp; Maintenance Guides | Visvasa Home"
        description="Expert cleaning tips, seasonal home maintenance, electrical safety, and urban living advice for Jaipur households."
        canonical="/blog"
      />
      <div style={{ textAlign: 'center', marginBottom: 'clamp(32px, 5vw, 56px)' }}>
        <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 900, marginBottom: '16px', letterSpacing: '-0.02em' }}>Blog</h1>
        <p style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', color: 'var(--ink-4)', maxWidth: '600px', margin: '0 auto' }}>
          Notes from the VisvasaHome team.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 'clamp(20px, 4vw, 32px)' }}>
        {blogPosts.map((post) => (
          <article key={post.id} style={{ display: 'flex', flexDirection: 'column', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', overflow: 'hidden', transition: 'box-shadow 0.2s', cursor: 'pointer' }}>
            <div style={{ height: '200px', width: '100%', overflow: 'hidden' }}>
              <img src={post.imageUrl} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>

            <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', fontSize: '0.85rem', color: 'var(--ink-4)', fontWeight: 600 }}>
                <span style={{ color: 'var(--primary)', background: 'var(--primary-light)', padding: '4px 10px', borderRadius: '12px' }}>
                  {post.category}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Calendar size={14} /> {post.date}
                </span>
              </div>

              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '12px', lineHeight: 1.3 }}>
                {post.title}
              </h2>

              <p style={{ color: 'var(--ink-4)', marginBottom: '24px', lineHeight: 1.6, flex: 1 }}>
                {post.excerpt}
              </p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid var(--border)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', color: 'var(--ink-2)', fontWeight: 600 }}>
                  <User size={16} /> {post.author}
                </span>
                <Link to={`/blog/${post.id}`} style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem' }}>
                  Read More <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: '64px' }}>
        <button className="btn-primary" style={{ background: 'transparent', color: 'var(--ink-2)', border: '1px solid var(--border)', display: 'inline-flex' }}>
          Load More Posts
        </button>
      </div>
    </div>
  );
}
