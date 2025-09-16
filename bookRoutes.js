const express = require("express");
const router = express.Router();
const { getBooks, addBook, updateBook, deleteBook } = require("../controllers/bookController");
const { auth, isLibrarian } = require("../middleware/authmiddleware");

// Student & Librarian
router.get("/", auth, getBooks);

// Librarian only
router.post("/", auth, isLibrarian, addBook);
router.put("/:id", auth, isLibrarian, updateBook);
router.delete("/:id", auth, isLibrarian, deleteBook);

module.exports = router;
