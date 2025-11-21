import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import './Home.css';

function Home({ books, isAdmin, onLoginClick }) {
    const { changePhase } = useTheme();
    const { logout } = useAuth();

    const getPhaseStats = (phase) => {
        const phaseBooks = books.filter(b => b.phase === phase);
        const completed = phaseBooks.filter(b => b.status === 'completed').length;
        const reading = phaseBooks.filter(b => b.status === 'reading').length;
        const total = phaseBooks.length;
        return { completed, reading, total };
    };

    const totalCompleted = books.filter(b => b.status === 'completed').length;
    const totalReading = books.filter(b => b.status === 'reading').length;

    const phases = [
        { id: 1, name: 'Foundation', range: '1-20', pages: '100-150', description: 'Begin your journey with accessible classics' },
        { id: 2, name: 'Expansion', range: '21-40', pages: '150-200', description: 'Deepen your understanding' },
        { id: 3, name: 'Growth', range: '41-60', pages: '200-250', description: 'Expand your intellectual horizons' },
        { id: 4, name: 'Mastery', range: '61-80', pages: '250-300', description: 'Challenge yourself with complex works' },
        { id: 5, name: 'Transcendence', range: '81-100', pages: '300+', description: 'Conquer the greatest literary achievements' }
    ];

    return (
        <div className="home-page">
            <header className="hero">
                <div className="container">
                    <h1 className="hero-title fade-in">100-Book Reading Challenge</h1>
                    <p className="hero-subtitle slide-in">
                        A progressive journey through fiction, philosophy, psychology, and history
                    </p>

                    <div className="hero-stats">
                        <div className="stat-card">
                            <div className="stat-number">{totalCompleted}</div>
                            <div className="stat-label">Completed</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">{totalReading}</div>
                            <div className="stat-label">Reading</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">{100 - totalCompleted - totalReading}</div>
                            <div className="stat-label">Remaining</div>
                        </div>
                    </div>

                    <div className="progress-bar-container">
                        <div
                            className="progress-bar-fill"
                            style={{ width: `${totalCompleted}%` }}
                        />
                        <span className="progress-text">{totalCompleted}% Complete</span>
                    </div>

                    <div className="hero-actions">
                        <Link to="/calendar" className="btn btn-primary">
                            📅 View Calendar
                        </Link>
                        {isAdmin && (
                            <button onClick={logout} className="btn btn-secondary">
                                🚪 Logout
                            </button>
                        )}
                    </div>
                </div>
            </header>

            <section className="phases-section section">
                <div className="container">
                    <h2 className="text-center mb-4">Reading Phases</h2>

                    <div className="phases-grid">
                        {phases.map(phase => {
                            const stats = getPhaseStats(phase.id);
                            const progress = (stats.completed / stats.total) * 100;

                            return (
                                <Link
                                    key={phase.id}
                                    to={`/phase/${phase.id}`}
                                    className="phase-card"
                                    onMouseEnter={() => changePhase(phase.id)}
                                    data-phase={phase.id}
                                >
                                    <div className="phase-header">
                                        <h3 className="phase-name">Phase {phase.id}</h3>
                                        <span className="phase-range">Books {phase.range}</span>
                                    </div>

                                    <h4 className="phase-title">{phase.name}</h4>
                                    <p className="phase-description">{phase.description}</p>

                                    <div className="phase-meta">
                                        <span className="phase-pages">{phase.pages} pages</span>
                                    </div>

                                    <div className="phase-progress">
                                        <div className="phase-progress-bar">
                                            <div
                                                className="phase-progress-fill"
                                                style={{ width: `${progress}%` }}
                                            />
                                        </div>
                                        <div className="phase-stats-text">
                                            {stats.completed} completed • {stats.reading} reading • {stats.total - stats.completed - stats.reading} remaining
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            <footer className="footer">
                <div className="container text-center">
                    <p>Track your reading journey • {isAdmin ? 'Admin Mode Active 🔓' : 'Public View 👁️'}</p>
                </div>
            </footer>
        </div>
    );
}

export default Home;
