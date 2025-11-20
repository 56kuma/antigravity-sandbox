import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { POSTS } from '../data/posts';

export const PostDetail = () => {
    const { id } = useParams();
    const post = POSTS.find(p => p.id === Number(id));

    if (!post) {
        return <div className="container">Post not found</div>;
    }

    return (
        <div className="container" style={{ marginTop: 'var(--spacing-xl)', maxWidth: '800px' }}>
            <div style={{ marginBottom: 'var(--spacing-md)' }}>
                <Link to="/" style={{ color: 'var(--color-text-light)', fontSize: '0.9rem' }}>&larr; Back to Home</Link>
            </div>

            <article style={{
                backgroundColor: 'var(--color-surface)',
                padding: 'var(--spacing-lg)',
                borderRadius: 'var(--radius-md)',
                boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
            }}>
                <header style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <div style={{
                        display: 'flex',
                        gap: 'var(--spacing-sm)',
                        alignItems: 'center',
                        marginBottom: 'var(--spacing-sm)',
                        color: 'var(--color-text-light)'
                    }}>
                        <time>{post.date}</time>
                        <span style={{
                            backgroundColor: 'var(--color-background)',
                            padding: '2px 8px',
                            borderRadius: 'var(--radius-sm)',
                            color: 'var(--color-primary)',
                            fontSize: '0.8rem'
                        }}>{post.category}</span>
                    </div>
                    <h1 style={{ fontSize: '2rem', color: 'var(--color-text)' }}>{post.title}</h1>
                </header>

                <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <img
                        src={post.image}
                        alt={post.title}
                        style={{ width: '100%', borderRadius: 'var(--radius-sm)' }}
                    />
                </div>

                <div style={{ lineHeight: 1.8 }} dangerouslySetInnerHTML={{ __html: post.content || '' }} />
            </article>
        </div>
    );
};
