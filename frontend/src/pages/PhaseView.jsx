import { useParams, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import BookCard from '../components/BookCard';
import './PhaseView.css';

function SortableBookCard({ book, isAdmin, onStatusChange }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
    } = useSortable({ id: book.id, disabled: !isAdmin });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
        cursor: isAdmin ? 'grab' : 'default'
    };

    return (
        <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
            <BookCard book={book} isAdmin={isAdmin} onStatusChange={onStatusChange} />
        </div>
    );
}

function PhaseView({ books, isAdmin, onUpdateStatus, onReorder }) {
    const { phaseId } = useParams();
    const { changePhase } = useTheme();
    const phase = parseInt(phaseId);

    useEffect(() => {
        changePhase(phase);
    }, [phase, changePhase]);

    const phaseBooks = books
        .filter(book => book.phase === phase)
        .sort((a, b) => a.order - b.order);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        })
    );

    const handleDragEnd = (event) => {
        const { active, over } = event;

        if (active.id !== over.id) {
            const oldIndex = phaseBooks.findIndex(book => book.id === active.id);
            const newIndex = phaseBooks.findIndex(book => book.id === over.id);

            const newOrder = arrayMove(phaseBooks, oldIndex, newIndex);
            const bookIds = newOrder.map(book => book.id);

            onReorder(phase, bookIds);
        }
    };

    const phaseInfo = {
        1: { name: 'Foundation', range: '100-150 pages', description: 'Begin your journey with accessible classics' },
        2: { name: 'Expansion', range: '150-200 pages', description: 'Deepen your understanding' },
        3: { name: 'Growth', range: '200-250 pages', description: 'Expand your intellectual horizons' },
        4: { name: 'Mastery', range: '250-300 pages', description: 'Challenge yourself with complex works' },
        5: { name: 'Transcendence', range: '300+ pages', description: 'Conquer the greatest literary achievements' }
    };

    const info = phaseInfo[phase];
    const completed = phaseBooks.filter(b => b.status === 'completed').length;
    const reading = phaseBooks.filter(b => b.status === 'reading').length;

    return (
        <div className="phase-page" data-phase={phase}>
            <header className="phase-header-section">
                <div className="container">
                    <Link to="/" className="back-link">← Back to Home</Link>

                    <div className="phase-title-section">
                        <h1 className="phase-main-title">
                            Phase {phase}: {info.name}
                        </h1>
                        <p className="phase-main-description">{info.description}</p>
                        <p className="phase-main-meta">
                            {info.range} • Books {(phase - 1) * 20 + 1}-{phase * 20}
                        </p>
                    </div>

                    <div className="phase-stats-cards">
                        <div className="phase-stat-card">
                            <div className="stat-number">{completed}</div>
                            <div className="stat-label">Completed</div>
                        </div>
                        <div className="phase-stat-card">
                            <div className="stat-number">{reading}</div>
                            <div className="stat-label">Reading</div>
                        </div>
                        <div className="phase-stat-card">
                            <div className="stat-number">{20 - completed - reading}</div>
                            <div className="stat-label">Remaining</div>
                        </div>
                    </div>

                    {isAdmin && (
                        <div className="admin-notice">
                            🔓 Admin Mode: Drag to reorder • Click status to change
                        </div>
                    )}
                </div>
            </header>

            <div className="container section">
                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={handleDragEnd}
                >
                    <SortableContext
                        items={phaseBooks.map(b => b.id)}
                        strategy={verticalListSortingStrategy}
                    >
                        <div className="books-list">
                            {phaseBooks.map(book => (
                                <SortableBookCard
                                    key={book.id}
                                    book={book}
                                    isAdmin={isAdmin}
                                    onStatusChange={onUpdateStatus}
                                />
                            ))}
                        </div>
                    </SortableContext>
                </DndContext>
            </div>
        </div>
    );
}

export default PhaseView;
