import Book from '../models/Book.js';

// Get all books (public)
export const getAllBooks = async (req, res) => {
    try {
        const books = await Book.find().sort({ id: 1 });
        res.json(books);
    } catch (error) {
        console.error('Error fetching books:', error);
        res.status(500).json({ error: 'Failed to fetch books' });
    }
};

// Update book status (admin only)
export const updateBookStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!['not-started', 'reading', 'completed'].includes(status)) {
            return res.status(400).json({ error: 'Invalid status' });
        }

        const updateData = { status };

        // Set startDate when status changes to 'reading'
        if (status === 'reading') {
            updateData.startDate = new Date();
            updateData.completedDate = null;
        }

        // Set completedDate when status changes to 'completed'
        if (status === 'completed') {
            updateData.completedDate = new Date();
        }

        // Clear dates when status changes to 'not-started'
        if (status === 'not-started') {
            updateData.startDate = null;
            updateData.completedDate = null;
        }

        const book = await Book.findOneAndUpdate(
            { id: parseInt(id) },
            updateData,
            { new: true }
        );

        if (!book) {
            return res.status(404).json({ error: 'Book not found' });
        }

        res.json(book);
    } catch (error) {
        console.error('Error updating book status:', error);
        res.status(500).json({ error: 'Failed to update book status' });
    }
};

// Reorder books within a phase (admin only)
export const reorderBooks = async (req, res) => {
    try {
        const { phase, bookIds } = req.body;

        if (!phase || !Array.isArray(bookIds)) {
            return res.status(400).json({ error: 'Invalid request data' });
        }

        // Update order for each book
        const updatePromises = bookIds.map((bookId, index) =>
            Book.findOneAndUpdate(
                { id: bookId, phase },
                { order: index },
                { new: true }
            )
        );

        const updatedBooks = await Promise.all(updatePromises);

        res.json(updatedBooks);
    } catch (error) {
        console.error('Error reordering books:', error);
        res.status(500).json({ error: 'Failed to reorder books' });
    }
};
