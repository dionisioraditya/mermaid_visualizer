import React, { useEffect, useState } from 'react';
import mermaid from 'mermaid';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';

mermaid.initialize({
    startOnLoad: false,
    theme: 'dark',
    securityLevel: 'loose',
    fontFamily: 'Inter, sans-serif'
});

const Preview = ({ code }) => {
    const [svgContent, setSvgContent] = useState('');
    const [error, setError] = useState(null);

    useEffect(() => {
        const renderDiagram = async () => {
            if (!code) return;

            try {
                setError(null);
                const id = `mermaid-diagram-${Date.now()}`;
                const { svg } = await mermaid.render(id, code);
                setSvgContent(svg);
            } catch (err) {
                console.error('Mermaid rendering error:', err);
                setError(err.message || 'Syntax Error');
            }
        };

        const timeoutId = setTimeout(renderDiagram, 500);
        return () => clearTimeout(timeoutId);
    }, [code]);

    return (
        <div className="preview-container glass-panel" style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden', position: 'relative' }}>
            <div className="panel-header" style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 10 }}>
                <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Preview
                </h3>
                {error && (
                    <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>Syntax Error</span>
                )}
            </div>

            <div
                className="preview-content-wrapper"
                style={{
                    flex: 1,
                    overflow: 'hidden',
                    backgroundColor: error ? 'rgba(239, 68, 68, 0.05)' : 'transparent',
                    transition: 'background-color 0.3s ease',
                    position: 'relative'
                }}
            >
                {!error && svgContent ? (
                    <TransformWrapper
                        initialScale={1}
                        minScale={0.5}
                        maxScale={4}
                        centerOnInit
                        wheel={{ step: 0.1 }}
                    >
                        {({ zoomIn, zoomOut, resetTransform }) => (
                            <>
                                <div style={{ position: 'absolute', bottom: '1rem', right: '1rem', zIndex: 10, display: 'flex', gap: '0.5rem' }}>
                                    <button onClick={() => zoomIn()} className="btn-secondary" style={{ padding: '0.25rem 0.5rem' }}>+</button>
                                    <button onClick={() => zoomOut()} className="btn-secondary" style={{ padding: '0.25rem 0.5rem' }}>-</button>
                                    <button onClick={() => resetTransform()} className="btn-secondary" style={{ padding: '0.25rem 0.5rem' }}>Reset</button>
                                </div>
                                <TransformComponent wrapperStyle={{ width: '100%', height: '100%' }} contentStyle={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                    <div
                                        className="preview-content"
                                        style={{
                                            padding: '2rem',
                                            display: 'flex',
                                            justifyContent: 'center',
                                            alignItems: 'center'
                                        }}
                                    >
                                        <div
                                            dangerouslySetInnerHTML={{ __html: svgContent }}
                                            className="mermaid-output"
                                        />
                                    </div>
                                </TransformComponent>
                            </>
                        )}
                    </TransformWrapper>
                ) : error ? (
                    <div style={{ color: 'var(--danger)', textAlign: 'center', padding: '2rem', width: '100%', height: '100%', display: 'grid', placeItems: 'center' }}>
                        <div>
                            <p>Failed to render diagram.</p>
                            <pre style={{ marginTop: '1rem', padding: '0.5rem', background: 'rgba(0,0,0,0.2)', borderRadius: '4px', fontSize: '0.8rem', whiteSpace: 'pre-wrap', textAlign: 'left' }}>
                                {error}
                            </pre>
                        </div>
                    </div>
                ) : (
                    <div style={{ color: 'var(--text-secondary)', width: '100%', height: '100%', display: 'grid', placeItems: 'center' }}>Loading...</div>
                )}
            </div>
        </div>
    );
};

export default Preview;
