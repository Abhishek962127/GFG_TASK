import express from "express";
import Book from "../model/book.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();


router.post("/books", authMiddleware, async (req, res) => {
    try {
        const { id, bookName, author } = req.body;

        if (!id || !bookName || !author) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const book = new Book({
            id,
            bookName,
            author
        });

        await book.save();

        res.status(201).json({
            message: "Book created successfully",
            book
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


router.get("/books", authMiddleware, async (req, res) => {
    try {
        const books = await Book.find();

        res.status(200).json(books);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// UPDATE BOOK
router.put("/books/:id", authMiddleware, async (req, res) => {
    try {
        const { bookName, author } = req.body;

        const book = await Book.findOneAndUpdate(
            { id: Number(req.params.id) },
            { bookName, author },
            { new: true, runValidators: true }
        );

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json({
            message: "Book updated successfully",
            book
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// DELETE BOOK
router.delete("/books/:id", authMiddleware, async (req, res) => {
    try {
        const book = await Book.findOneAndDelete({
            id: Number(req.params.id)
        });

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json({
            message: "Book deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;