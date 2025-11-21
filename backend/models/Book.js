import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
    id: {
        type: Number,
        required: true,
        unique: true,
        min: 1,
        max: 100
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    author: {
        type: String,
        required: true,
        trim: true
    },
    phase: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    category: {
        type: String,
        required: true,
        enum: ['Fiction', 'Philosophy', 'Psychology', 'Social/Non-Fiction', 'History', 'Mixed']
    },
    pageRange: {
        type: String,
        required: true
    },
    order: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ['not-started', 'reading', 'completed'],
        default: 'not-started'
    },
    startDate: {
        type: Date,
        default: null
    },
    completedDate: {
        type: Date,
        default: null
    },
    dayNumber: {
        type: Number,
        required: true,
        min: 1,
        max: 100
    }
}, {
    timestamps: true
});

// Index for efficient queries
bookSchema.index({ phase: 1, order: 1 });
bookSchema.index({ dayNumber: 1 });

const Book = mongoose.model('Book', bookSchema);

export default Book;
