import React from 'react';
import Board from './components/Board';
import { useTheme } from './context/ThemeContext';
import { Moon, Sun } from 'lucide-react';

function App() {
    const { theme, toggleTheme } = useTheme();

    return (
        <div className="app-container">
            <header style={{
                backgroundColor: 'var(--color-bg-header)',
                padding: '0 24px',
                height: '64px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid var(--color-border)',
                transition: 'background-color 0.3s ease, border-color 0.3s ease'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{
                        width: '24px',
                        height: '24px',
                        backgroundColor: 'var(--color-primary)',
                        borderRadius: '4px'
                    }}></div>
                    <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--color-text-main)' }}>Jira Clone</span>
                </div>

                <button
                    onClick={toggleTheme}
                    style={{
                        padding: '8px',
                        borderRadius: '50%',
                        backgroundColor: theme === 'dark' ? '#2c333a' : '#eaecef',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--color-text-main)',
                        transition: 'background-color 0.3s ease'
                    }}
                    title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                >
                    {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                </button>
            </header>
            <Board />
        </div>
    );
}

export default App;
