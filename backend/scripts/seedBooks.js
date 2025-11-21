import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Book from '../models/Book.js';
import Admin from '../models/Admin.js';

dotenv.config();

const books = [
    // Phase 1: Books 1-20 (100-150 pages)
    { id: 1, title: "The Stranger", author: "Albert Camus", phase: 1, category: "Fiction", pageRange: "100-150", order: 0, dayNumber: 1 },
    { id: 2, title: "Candide", author: "Voltaire", phase: 1, category: "Fiction", pageRange: "100-150", order: 1, dayNumber: 2 },
    { id: 3, title: "The Old Man and the Sea", author: "Ernest Hemingway", phase: 1, category: "Fiction", pageRange: "100-150", order: 2, dayNumber: 3 },
    { id: 4, title: "Of Mice and Men", author: "John Steinbeck", phase: 1, category: "Fiction", pageRange: "100-150", order: 3, dayNumber: 4 },
    { id: 5, title: "Notes from Underground", author: "Fyodor Dostoevsky", phase: 1, category: "Fiction", pageRange: "100-150", order: 4, dayNumber: 5 },
    { id: 6, title: "Meditations", author: "Marcus Aurelius", phase: 1, category: "Philosophy", pageRange: "100-150", order: 5, dayNumber: 6 },
    { id: 7, title: "The Art of War", author: "Sun Tzu", phase: 1, category: "Philosophy", pageRange: "100-150", order: 6, dayNumber: 7 },
    { id: 8, title: "Letters from a Stoic", author: "Seneca", phase: 1, category: "Philosophy", pageRange: "100-150", order: 7, dayNumber: 8 },
    { id: 9, title: "Man's Search for Meaning", author: "Viktor Frankl", phase: 1, category: "Psychology", pageRange: "100-150", order: 8, dayNumber: 9 },
    { id: 10, title: "The Four Agreements", author: "Don Miguel Ruiz", phase: 1, category: "Psychology", pageRange: "100-150", order: 9, dayNumber: 10 },
    { id: 11, title: "The Communist Manifesto", author: "Karl Marx & Friedrich Engels", phase: 1, category: "Social/Non-Fiction", pageRange: "100-150", order: 10, dayNumber: 11 },
    { id: 12, title: "Civil Disobedience", author: "Henry David Thoreau", phase: 1, category: "Social/Non-Fiction", pageRange: "100-150", order: 11, dayNumber: 12 },
    { id: 13, title: "A Room of One's Own", author: "Virginia Woolf", phase: 1, category: "Social/Non-Fiction", pageRange: "100-150", order: 12, dayNumber: 13 },
    { id: 14, title: "The Autobiography of Malcolm X", author: "Alex Haley", phase: 1, category: "History", pageRange: "100-150", order: 13, dayNumber: 14 },
    { id: 15, title: "Hiroshima", author: "John Hersey", phase: 1, category: "History", pageRange: "100-150", order: 14, dayNumber: 15 },
    { id: 16, title: "Siddhartha", author: "Hermann Hesse", phase: 1, category: "Mixed", pageRange: "100-150", order: 15, dayNumber: 16 },
    { id: 17, title: "The Prophet", author: "Kahlil Gibran", phase: 1, category: "Mixed", pageRange: "100-150", order: 16, dayNumber: 17 },
    { id: 18, title: "Flatland", author: "Edwin Abbott", phase: 1, category: "Mixed", pageRange: "100-150", order: 17, dayNumber: 18 },
    { id: 19, title: "The Little Prince", author: "Antoine de Saint-Exupéry", phase: 1, category: "Mixed", pageRange: "100-150", order: 18, dayNumber: 19 },
    { id: 20, title: "Who Moved My Cheese?", author: "Spencer Johnson", phase: 1, category: "Mixed", pageRange: "100-150", order: 19, dayNumber: 20 },

    // Phase 2: Books 21-40 (150-200 pages)
    { id: 21, title: "The Great Gatsby", author: "F. Scott Fitzgerald", phase: 2, category: "Fiction", pageRange: "150-200", order: 0, dayNumber: 21 },
    { id: 22, title: "Brave New World", author: "Aldous Huxley", phase: 2, category: "Fiction", pageRange: "150-200", order: 1, dayNumber: 22 },
    { id: 23, title: "Fahrenheit 451", author: "Ray Bradbury", phase: 2, category: "Fiction", pageRange: "150-200", order: 2, dayNumber: 23 },
    { id: 24, title: "The Picture of Dorian Gray", author: "Oscar Wilde", phase: 2, category: "Fiction", pageRange: "150-200", order: 3, dayNumber: 24 },
    { id: 25, title: "Slaughterhouse-Five", author: "Kurt Vonnegut", phase: 2, category: "Fiction", pageRange: "150-200", order: 4, dayNumber: 25 },
    { id: 26, title: "The Myth of Sisyphus", author: "Albert Camus", phase: 2, category: "Philosophy", pageRange: "150-200", order: 5, dayNumber: 26 },
    { id: 27, title: "Thus Spoke Zarathustra", author: "Friedrich Nietzsche", phase: 2, category: "Philosophy", pageRange: "150-200", order: 6, dayNumber: 27 },
    { id: 28, title: "The Republic", author: "Plato", phase: 2, category: "Philosophy", pageRange: "150-200", order: 7, dayNumber: 28 },
    { id: 29, title: "Thinking, Fast and Slow", author: "Daniel Kahneman", phase: 2, category: "Psychology", pageRange: "150-200", order: 8, dayNumber: 29 },
    { id: 30, title: "The Power of Now", author: "Eckhart Tolle", phase: 2, category: "Psychology", pageRange: "150-200", order: 9, dayNumber: 30 },
    { id: 31, title: "Influence: The Psychology of Persuasion", author: "Robert Cialdini", phase: 2, category: "Psychology", pageRange: "150-200", order: 10, dayNumber: 31 },
    { id: 32, title: "The Autobiography of Benjamin Franklin", author: "Benjamin Franklin", phase: 2, category: "Social/Non-Fiction", pageRange: "150-200", order: 11, dayNumber: 32 },
    { id: 33, title: "Walden", author: "Henry David Thoreau", phase: 2, category: "Social/Non-Fiction", pageRange: "150-200", order: 12, dayNumber: 33 },
    { id: 34, title: "Narrative of the Life of Frederick Douglass", author: "Frederick Douglass", phase: 2, category: "Social/Non-Fiction", pageRange: "150-200", order: 13, dayNumber: 34 },
    { id: 35, title: "The Diary of a Young Girl", author: "Anne Frank", phase: 2, category: "History", pageRange: "150-200", order: 14, dayNumber: 35 },
    { id: 36, title: "Night", author: "Elie Wiesel", phase: 2, category: "History", pageRange: "150-200", order: 15, dayNumber: 36 },
    { id: 37, title: "Persepolis", author: "Marjane Satrapi", phase: 2, category: "History", pageRange: "150-200", order: 16, dayNumber: 37 },
    { id: 38, title: "Tuesdays with Morrie", author: "Mitch Albom", phase: 2, category: "Mixed", pageRange: "150-200", order: 17, dayNumber: 38 },
    { id: 39, title: "Jonathan Livingston Seagull", author: "Richard Bach", phase: 2, category: "Mixed", pageRange: "150-200", order: 18, dayNumber: 39 },
    { id: 40, title: "Zen and the Art of Motorcycle Maintenance", author: "Robert Pirsig", phase: 2, category: "Mixed", pageRange: "150-200", order: 19, dayNumber: 40 },

    // Phase 3: Books 41-60 (200-250 pages)
    { id: 41, title: "The Catcher in the Rye", author: "J.D. Salinger", phase: 3, category: "Fiction", pageRange: "200-250", order: 0, dayNumber: 41 },
    { id: 42, title: "A Clockwork Orange", author: "Anthony Burgess", phase: 3, category: "Fiction", pageRange: "200-250", order: 1, dayNumber: 42 },
    { id: 43, title: "The Stranger (Short Stories)", author: "Haruki Murakami", phase: 3, category: "Fiction", pageRange: "200-250", order: 2, dayNumber: 43 },
    { id: 44, title: "1984", author: "George Orwell", phase: 3, category: "Fiction", pageRange: "200-250", order: 3, dayNumber: 44 },
    { id: 45, title: "The Handmaid's Tale", author: "Margaret Atwood", phase: 3, category: "Fiction", pageRange: "200-250", order: 4, dayNumber: 45 },
    { id: 46, title: "Being and Nothingness", author: "Jean-Paul Sartre", phase: 3, category: "Philosophy", pageRange: "200-250", order: 5, dayNumber: 46 },
    { id: 47, title: "Beyond Good and Evil", author: "Friedrich Nietzsche", phase: 3, category: "Philosophy", pageRange: "200-250", order: 6, dayNumber: 47 },
    { id: 48, title: "The Social Contract", author: "Jean-Jacques Rousseau", phase: 3, category: "Philosophy", pageRange: "200-250", order: 7, dayNumber: 48 },
    { id: 49, title: "Flow: The Psychology of Optimal Experience", author: "Mihaly Csikszentmihalyi", phase: 3, category: "Psychology", pageRange: "200-250", order: 8, dayNumber: 49 },
    { id: 50, title: "The Interpretation of Dreams", author: "Sigmund Freud", phase: 3, category: "Psychology", pageRange: "200-250", order: 9, dayNumber: 50 },
    { id: 51, title: "Emotional Intelligence", author: "Daniel Goleman", phase: 3, category: "Psychology", pageRange: "200-250", order: 10, dayNumber: 51 },
    { id: 52, title: "The Souls of Black Folk", author: "W.E.B. Du Bois", phase: 3, category: "Social/Non-Fiction", pageRange: "200-250", order: 11, dayNumber: 52 },
    { id: 53, title: "Silent Spring", author: "Rachel Carson", phase: 3, category: "Social/Non-Fiction", pageRange: "200-250", order: 12, dayNumber: 53 },
    { id: 54, title: "The Feminine Mystique", author: "Betty Friedan", phase: 3, category: "Social/Non-Fiction", pageRange: "200-250", order: 13, dayNumber: 54 },
    { id: 55, title: "A People's History of the United States", author: "Howard Zinn", phase: 3, category: "History", pageRange: "200-250", order: 14, dayNumber: 55 },
    { id: 56, title: "The Guns of August", author: "Barbara Tuchman", phase: 3, category: "History", pageRange: "200-250", order: 15, dayNumber: 56 },
    { id: 57, title: "Black Lamb and Grey Falcon", author: "Rebecca West", phase: 3, category: "History", pageRange: "200-250", order: 16, dayNumber: 57 },
    { id: 58, title: "Steppenwolf", author: "Hermann Hesse", phase: 3, category: "Mixed", pageRange: "200-250", order: 17, dayNumber: 58 },
    { id: 59, title: "Breakfast of Champions", author: "Kurt Vonnegut", phase: 3, category: "Mixed", pageRange: "200-250", order: 18, dayNumber: 59 },
    { id: 60, title: "The Unbearable Lightness of Being", author: "Milan Kundera", phase: 3, category: "Mixed", pageRange: "200-250", order: 19, dayNumber: 60 },

    // Phase 4: Books 61-80 (250-300 pages)
    { id: 61, title: "One Hundred Years of Solitude", author: "Gabriel García Márquez", phase: 4, category: "Fiction", pageRange: "250-300", order: 0, dayNumber: 61 },
    { id: 62, title: "Beloved", author: "Toni Morrison", phase: 4, category: "Fiction", pageRange: "250-300", order: 1, dayNumber: 62 },
    { id: 63, title: "The Bell Jar", author: "Sylvia Plath", phase: 4, category: "Fiction", pageRange: "250-300", order: 2, dayNumber: 63 },
    { id: 64, title: "Catch-22", author: "Joseph Heller", phase: 4, category: "Fiction", pageRange: "250-300", order: 3, dayNumber: 64 },
    { id: 65, title: "The Road", author: "Cormac McCarthy", phase: 4, category: "Fiction", pageRange: "250-300", order: 4, dayNumber: 65 },
    { id: 66, title: "Critique of Pure Reason", author: "Immanuel Kant", phase: 4, category: "Philosophy", pageRange: "250-300", order: 5, dayNumber: 66 },
    { id: 67, title: "The Second Sex", author: "Simone de Beauvoir", phase: 4, category: "Philosophy", pageRange: "250-300", order: 6, dayNumber: 67 },
    { id: 68, title: "The Phenomenology of Spirit", author: "G.W.F. Hegel", phase: 4, category: "Philosophy", pageRange: "250-300", order: 7, dayNumber: 68 },
    { id: 69, title: "Quiet: The Power of Introverts", author: "Susan Cain", phase: 4, category: "Psychology", pageRange: "250-300", order: 8, dayNumber: 69 },
    { id: 70, title: "The Body Keeps the Score", author: "Bessel van der Kolk", phase: 4, category: "Psychology", pageRange: "250-300", order: 9, dayNumber: 70 },
    { id: 71, title: "Thinking in Bets", author: "Annie Duke", phase: 4, category: "Psychology", pageRange: "250-300", order: 10, dayNumber: 71 },
    { id: 72, title: "The Origins of Totalitarianism", author: "Hannah Arendt", phase: 4, category: "Social/Non-Fiction", pageRange: "250-300", order: 11, dayNumber: 72 },
    { id: 73, title: "Pedagogy of the Oppressed", author: "Paulo Freire", phase: 4, category: "Social/Non-Fiction", pageRange: "250-300", order: 12, dayNumber: 73 },
    { id: 74, title: "Manufacturing Consent", author: "Noam Chomsky", phase: 4, category: "Social/Non-Fiction", pageRange: "250-300", order: 13, dayNumber: 74 },
    { id: 75, title: "The History of the Peloponnesian War", author: "Thucydides", phase: 4, category: "History", pageRange: "250-300", order: 14, dayNumber: 75 },
    { id: 76, title: "The Decline and Fall of the Roman Empire", author: "Edward Gibbon", phase: 4, category: "History", pageRange: "250-300", order: 15, dayNumber: 76 },
    { id: 77, title: "SPQR: A History of Ancient Rome", author: "Mary Beard", phase: 4, category: "History", pageRange: "250-300", order: 16, dayNumber: 77 },
    { id: 78, title: "East of Eden", author: "John Steinbeck", phase: 4, category: "Mixed", pageRange: "250-300", order: 17, dayNumber: 78 },
    { id: 79, title: "The Name of the Rose", author: "Umberto Eco", phase: 4, category: "Mixed", pageRange: "250-300", order: 18, dayNumber: 79 },
    { id: 80, title: "Life of Pi", author: "Yann Martel", phase: 4, category: "Mixed", pageRange: "250-300", order: 19, dayNumber: 80 },

    // Phase 5: Books 81-100 (300+ pages)
    { id: 81, title: "Crime and Punishment", author: "Fyodor Dostoevsky", phase: 5, category: "Fiction", pageRange: "300+", order: 0, dayNumber: 81 },
    { id: 82, title: "The Brothers Karamazov", author: "Fyodor Dostoevsky", phase: 5, category: "Fiction", pageRange: "300+", order: 1, dayNumber: 82 },
    { id: 83, title: "Moby-Dick", author: "Herman Melville", phase: 5, category: "Fiction", pageRange: "300+", order: 2, dayNumber: 83 },
    { id: 84, title: "Infinite Jest", author: "David Foster Wallace", phase: 5, category: "Fiction", pageRange: "300+", order: 3, dayNumber: 84 },
    { id: 85, title: "Gravity's Rainbow", author: "Thomas Pynchon", phase: 5, category: "Fiction", pageRange: "300+", order: 4, dayNumber: 85 },
    { id: 86, title: "Being and Time", author: "Martin Heidegger", phase: 5, category: "Philosophy", pageRange: "300+", order: 5, dayNumber: 86 },
    { id: 87, title: "A Theory of Justice", author: "John Rawls", phase: 5, category: "Philosophy", pageRange: "300+", order: 6, dayNumber: 87 },
    { id: 88, title: "The Structure of Scientific Revolutions", author: "Thomas Kuhn", phase: 5, category: "Philosophy", pageRange: "300+", order: 7, dayNumber: 88 },
    { id: 89, title: "The Power of Habit", author: "Charles Duhigg", phase: 5, category: "Psychology", pageRange: "300+", order: 8, dayNumber: 89 },
    { id: 90, title: "Thinking in Systems", author: "Donella Meadows", phase: 5, category: "Psychology", pageRange: "300+", order: 9, dayNumber: 90 },
    { id: 91, title: "The Denial of Death", author: "Ernest Becker", phase: 5, category: "Psychology", pageRange: "300+", order: 10, dayNumber: 91 },
    { id: 92, title: "Capital", author: "Karl Marx", phase: 5, category: "Social/Non-Fiction", pageRange: "300+", order: 11, dayNumber: 92 },
    { id: 93, title: "The Wealth of Nations", author: "Adam Smith", phase: 5, category: "Social/Non-Fiction", pageRange: "300+", order: 12, dayNumber: 93 },
    { id: 94, title: "Democracy in America", author: "Alexis de Tocqueville", phase: 5, category: "Social/Non-Fiction", pageRange: "300+", order: 13, dayNumber: 94 },
    { id: 95, title: "The Histories", author: "Herodotus", phase: 5, category: "History", pageRange: "300+", order: 14, dayNumber: 95 },
    { id: 96, title: "The Gulag Archipelago", author: "Aleksandr Solzhenitsyn", phase: 5, category: "History", pageRange: "300+", order: 15, dayNumber: 96 },
    { id: 97, title: "A History of the World in 6 Glasses", author: "Tom Standage", phase: 5, category: "History", pageRange: "300+", order: 16, dayNumber: 97 },
    { id: 98, title: "Middlemarch", author: "George Eliot", phase: 5, category: "Mixed", pageRange: "300+", order: 17, dayNumber: 98 },
    { id: 99, title: "War and Peace", author: "Leo Tolstoy", phase: 5, category: "Mixed", pageRange: "300+", order: 18, dayNumber: 99 },
    { id: 100, title: "Ulysses", author: "James Joyce", phase: 5, category: "Mixed", pageRange: "300+", order: 19, dayNumber: 100 }
];

async function seedDatabase() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing data
        await Book.deleteMany({});
        await Admin.deleteMany({});
        console.log('🗑️  Cleared existing data');

        // Insert all books
        await Book.insertMany(books);
        console.log('📚 Inserted 100 books');

        // Create admin user
        const admin = new Admin({
            username: 'admin',
            password: process.env.ADMIN_PASSWORD || 'admin123'
        });
        await admin.save();
        console.log('👤 Created admin user');

        console.log('\n✨ Database seeded successfully!');
        console.log(`📊 Total books: ${books.length}`);
        console.log('🔐 Admin credentials:');
        console.log('   Username: admin');
        console.log(`   Password: ${process.env.ADMIN_PASSWORD || 'admin123'}`);

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
}

seedDatabase();
