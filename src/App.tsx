import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Home } from './pages/Home';
import { PostDetail } from './pages/PostDetail';

const Header = () => (
    <header style={{
        backgroundColor: 'var(--color-surface)',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        position: 'sticky',
        top: 0,
        zIndex: 100
    }}>
        <div className="container" style={{
            height: '60px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
        }}>
            <h1 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                <Link to="/" style={{ color: 'inherit' }}>Weekly Masuda</Link>
            </h1>
            <nav>
                <ul style={{ display: 'flex', gap: 'var(--spacing-md)', listStyle: 'none' }}>
                    <li><Link to="/" style={{ fontWeight: 500 }}>Home</Link></li>
                    <li><a href="#" style={{ fontWeight: 500 }}>About</a></li>
                    <li><a href="#" style={{ fontWeight: 500 }}>Blog</a></li>
                </ul>
            </nav>
        </div>
    </header>
);

const Footer = () => (
    <footer style={{
        backgroundColor: 'var(--color-primary)',
        color: 'var(--color-surface)',
        padding: 'var(--spacing-lg) 0',
        marginTop: 'var(--spacing-xl)'
    }}>
        <div className="container" style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>
                &copy; {new Date().getFullYear()} Weekly Masuda. All rights reserved.
            </p>
        </div>
    </footer>
);

function App() {
    return (
        <BrowserRouter>
            <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
                <Header />
                <main style={{ flex: 1 }}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/posts/:id" element={<PostDetail />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </BrowserRouter>
    );
}

export default App;
