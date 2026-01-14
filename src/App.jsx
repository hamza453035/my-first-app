import React from 'react';
import Board from './components/Board';

function App() {
    return (
        <div className="app-container">
            <header style={{
                backgroundColor: '#ffffff',
                padding: '0 24px',
                height: '64px',
                display: 'flex',
                alignItems: 'center',
                borderBottom: '1px solid var(--color-border)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{
                        width: '24px',
                        height: '24px',
                        backgroundColor: '#0052cc',
                        borderRadius: '4px'
                    }}></div>
                    <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#172b4d' }}>Jira Clone</span>
                </div>
            </header>
            <Board />
        </div>
    );
}

export default App;
