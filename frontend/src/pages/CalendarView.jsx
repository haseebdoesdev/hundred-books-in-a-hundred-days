import { Link } from 'react-router-dom';
import { format, addDays, startOfToday } from 'date-fns';
import './CalendarView.css';

function CalendarView({ books, isAdmin, onUpdateStatus }) {
    const today = startOfToday();

    const getBookForDay = (dayNumber) => {
        return books.find(book => book.dayNumber === dayNumber);
    };

    const getDayDate = (dayNumber) => {
        return addDays(today, dayNumber - 1);
    };

    return (
        <div className="calendar-page">
            <header className="calendar-header">
                <div className="container">
                    <Link to="/" className="back-link">← Back to Home</Link>
                    <h1>100-Day Reading Calendar</h1>
                    <p className="calendar-subtitle">
                        One book per day • Track your progress through the challenge
                    </p>
                </div>
            </header>

            <div className="container section">
                <div className="calendar-grid">
                    {Array.from({ length: 100 }, (_, i) => i + 1).map(dayNumber => {
                        const book = getBookForDay(dayNumber);
                        const date = getDayDate(dayNumber);

                        return (
                            <div
                                key={dayNumber}
                                className={`calendar-day status-${book?.status || 'not-started'}`}
                                data-phase={book?.phase}
                            >
                                <div className="day-header">
                                    <span className="day-number">Day {dayNumber}</span>
                                    <span className="day-date">{format(date, 'MMM d')}</span>
                                </div>

                                {book && (
                                    <>
                                        <div className="day-book-info">
                                            <h4 className="day-book-title">{book.title}</h4>
                                            <p className="day-book-author">{book.author}</p>
                                        </div>

                                        <div className="day-footer">
                                            <span className="day-phase">Phase {book.phase}</span>
                                            <div
                                                className={`day-status status-${book.status}`}
                                                onClick={() => isAdmin && onUpdateStatus(book.id, getNextStatus(book.status))}
                                                style={{ cursor: isAdmin ? 'pointer' : 'default' }}
                                            >
                                                {getStatusIcon(book.status)}
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

function getStatusIcon(status) {
    switch (status) {
        case 'completed': return '✅';
        case 'reading': return '📖';
        default: return '⭕';
    }
}

function getNextStatus(current) {
    const statuses = ['not-started', 'reading', 'completed'];
    const currentIndex = statuses.indexOf(current);
    return statuses[(currentIndex + 1) % statuses.length];
}

export default CalendarView;
