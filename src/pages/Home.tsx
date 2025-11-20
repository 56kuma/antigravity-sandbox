import React from 'react';
import { Link } from 'react-router-dom';
import { POSTS } from '../data/posts';

const Hero = () => (
    <div style={{
        backgroundColor: 'var(--color-background)',
        padding: 'var(--spacing-xl) 0',
        textAlign: 'center',
        borderBottom: '1px solid var(--color-border)'
    }}>
        <div className="container">
            <h2 style={{
                fontSize: '2.5rem',
                color: 'var(--color-primary)',
                marginBottom: 'var(--spacing-sm)',
                letterSpacing: '0.05em'
            }}>
                Life Log & Weekly Report
            </h2>
            <p style={{ color: 'var(--color-text-light)' }}>
                日々の記録と、週ごとの振り返り。
            </p>
        </div>
    </div>
);

const PostCard = ({ post }: { post: typeof POSTS[0] }) => (
    <Link to={`/posts/${post.id}`} style={{ display: 'block' }}>
        <article style={{
            backgroundColor: 'var(--color-surface)',
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
            boxShadow: '0 4px 6px rgba(0,0,0,0.02)',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            height: '100%'
        }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 10px 15px rgba(0,0,0,0.05)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.02)';
            }}
        >
            <div style={{ aspectRatio: '16/9', overflow: 'hidden' }}>
                <img
                    src={post.image}
                    alt={post.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
            </div>
            <div style={{ padding: 'var(--spacing-md)' }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 'var(--spacing-xs)',
                    fontSize: '0.875rem',
                    color: 'var(--color-text-light)'
                }}>
                    <time>{post.date}</time>
                    <span style={{
                        backgroundColor: 'var(--color-background)',
                        padding: '2px 8px',
                        borderRadius: 'var(--radius-sm)',
                        color: 'var(--color-primary)',
                        fontSize: '0.75rem'
                    }}>{post.category}</span>
                </div>
                <h3 style={{
                    fontSize: '1.1rem',
                    lineHeight: 1.4,
                    marginBottom: 0,
                    color: 'var(--color-text)'
                }}>
                    {post.title}
                </h3>
            </div>
        </article>
    </Link>
);

export const Home = () => {
    return (
        <>
            <Hero />
            <div className="container" style={{ marginTop: 'var(--spacing-xl)' }}>
                <div style={{ marginBottom: 'var(--spacing-lg)', textAlign: 'center' }}>
                    <h2 style={{
                        display: 'inline-block',
                        fontSize: '1.5rem',
                        color: 'var(--color-text)',
                        borderBottom: '2px solid var(--color-accent)',
                        paddingBottom: 'var(--spacing-xs)'
                    }}>
                        Latest Posts
                    </h2>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: 'var(--spacing-lg)'
                }}>
                    {POSTS.map(post => (
                        <PostCard key={post.id} post={post} />
                    ))}
                </div>
            </div>
        </>
    );
};
