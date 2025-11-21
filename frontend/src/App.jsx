import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Home from './pages/Home';
import CalendarView from './pages/CalendarView';
import PhaseView from './pages/PhaseView';
import AdminLogin from './components/AdminLogin';
import { useAuth } from './context/AuthContext';
import { bookAPI } from './services/api';

function App() {
  const { isAdmin, loading } = useAuth();
  const [showLogin, setShowLogin] = useState(false);
  const [books, setBooks] = useState([]);
  const [loadingBooks, setLoadingBooks] = useState(true);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const data = await bookAPI.getAllBooks();
      setBooks(data);
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoadingBooks(false);
    }
  };

  const updateBookStatus = async (bookId, status) => {
    try {
      const updatedBook = await bookAPI.updateBookStatus(bookId, status);
      setBooks(books.map(book => book.id === bookId ? updatedBook : book));
    } catch (error) {
      console.error('Error updating book:', error);
    }
  };

  const reorderBooks = async (phase, bookIds) => {
    try {
      await bookAPI.reorderBooks(phase, bookIds);
      await fetchBooks(); // Refresh books after reordering
    } catch (error) {
      console.error('Error reordering books:', error);
    }
  };

  if (loading || loadingBooks) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        fontSize: '1.5rem',
        color: 'var(--text-secondary)'
      }}>
        Loading...
      </div>
    );
  }

  return (
    <Router>
      <div className="app">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                books={books}
                isAdmin={isAdmin}
                onLoginClick={() => setShowLogin(true)}
              />
            }
          />
          <Route
            path="/calendar"
            element={
              <CalendarView
                books={books}
                isAdmin={isAdmin}
                onUpdateStatus={updateBookStatus}
              />
            }
          />
          <Route
            path="/phase/:phaseId"
            element={
              <PhaseView
                books={books}
                isAdmin={isAdmin}
                onUpdateStatus={updateBookStatus}
                onReorder={reorderBooks}
              />
            }
          />
        </Routes>

        {showLogin && !isAdmin && (
          <AdminLogin onClose={() => setShowLogin(false)} />
        )}

        {/* Floating Admin Button */}
        {!isAdmin && (
          <button
            onClick={() => setShowLogin(true)}
            style={{
              position: 'fixed',
              bottom: '2rem',
              right: '2rem',
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: 'var(--accent-gradient)',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
              boxShadow: 'var(--shadow-hover)',
              fontSize: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'transform 0.3s',
              zIndex: 1000
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            🔐
          </button>
        )}
      </div>
    </Router>
  );
}

export default App;
