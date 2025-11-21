import './BookCard.css';

function BookCard({ book, isAdmin, onStatusChange }) {
    const handleStatusClick = () => {
        if (!isAdmin) return;

        const statuses = ['not-started', 'reading', 'completed'];
        const currentIndex = statuses.indexOf(book.status);
        const nextStatus = statuses[(currentIndex + 1) % statuses.length];

        onStatusChange(book.id, nextStatus);
    };

    const getCategoryEmoji = (category) => {
        const emojiMap = {
            'Fiction': '📖',
            'Philosophy': '🤔',
            'Psychology': '🧠',
            'Social/Non-Fiction': '🌍',
            'History': '📜',
            'Mixed': '✨'
        };
        return emojiMap[category] || '📚';
    };

    return (
        <div className="book-card">
            <div className="book-header">
                <span className="book-category">
                    {getCategoryEmoji(book.category)} {book.category}
                </span>
                <span className="book-day">Day {book.dayNumber}</span>
            </div>

            <h3 className="book-title">{book.title}</h3>
            <p className="book-author">by {book.author}</p>

            <div className="book-meta">
                <span className="book-pages">{book.pageRange} pages</span>
            </div>

            <div
                className={`status-badge status-${book.status} ${isAdmin ? 'clickable' : ''}`}
                onClick={handleStatusClick}
                title={isAdmin ? 'Click to change status' : ''}
            >
                {book.status === 'not-started' && '⭕ Not Started'}
                {book.status === 'reading' && '📖 Reading'}
                {book.status === 'completed' && '✅ Completed'}
            </div>

            {book.startDate && (
                <p className="book-date">
                    Started: {new Date(book.startDate).toLocaleDateString()}
                </p>
            )}

            {book.completedDate && (
                <p className="book-date">
                    Completed: {new Date(book.completedDate).toLocaleDateString()}
                </p>
            )}
        </div>
    );
}

export default BookCard;
