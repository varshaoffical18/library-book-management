const mongoose = require('mongoose');

// 1. DATABASE CONNECTION
mongoose.connect('mongodb://127.0.0.1:27017/libraryDB')
    .then(() => console.log("Connected to libraryDB..."))
    .catch(err => console.error("Connection Failed", err));

// 2. SCHEMA DEFINITION WITH VALIDATION
const bookSchema = new mongoose.Schema({
    title: { type: String, required: true },
    author: { type: String, required: true },
    category: { type: String, required: true },
    publishedYear: { type: Number, required: true },
    availableCopies: { type: Number, required: true, min: [0, 'Stock cannot be negative'] }
});

const Book = mongoose.model('Book', bookSchema);

// 3. CRUD OPERATIONS
async function manageLibrary() {
    try {
        // CREATE: Insert 7 Books
        const initialBooks = [
            { title: "The Great Gatsby", author: "F. Scott Fitzgerald", category: "Fiction", publishedYear: 1925, availableCopies: 5 },
            { title: "Clean Code", author: "Robert Martin", category: "Education", publishedYear: 2008, availableCopies: 10 },
            { title: "Atomic Habits", author: "James Clear", category: "Self-Help", publishedYear: 2018, availableCopies: 15 },
            { title: "Deep Work", author: "Cal Newport", category: "Education", publishedYear: 2016, availableCopies: 8 },
            { title: "The Hobbit", author: "J.R.R. Tolkien", category: "Fiction", publishedYear: 1937, availableCopies: 0 },
            { title: "JavaScript Hero", author: "Unknown", category: "Education", publishedYear: 2020, availableCopies: 4 },
            { title: "Cyber Security", author: "John Doe", category: "Science", publishedYear: 2022, availableCopies: 2 }
        ];
        await Book.insertMany(initialBooks);

        // READ: Books by Category & After Year 2015
        const eduBooks = await Book.find({ category: "Education" });
        const recentBooks = await Book.find({ publishedYear: { $gt: 2015 } });

        // UPDATE: Change category & Handle negative stock prevention
        const updatedBook = await Book.findOneAndUpdate(
            { title: "Atomic Habits" },
            { $inc: { availableCopies: -1 }, category: "Productivity" }, 
            { new: true, runValidators: true }
        );

        // DELETE: Remove if copies are 0
        await Book.deleteOne({ availableCopies: 0 });

    } catch (error) {
        // ERROR HANDLING
        console.log("Error Detected:", error.message || "Book not found");
    }
}

manageLibrary();
             
