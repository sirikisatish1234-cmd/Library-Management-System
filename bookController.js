
const Book = require('../model/bookModel');
exports.getAllBooks = async (req, res) => {
   const allBooks = await Book.find().populate('authorId', 'name');
   res.status(200).json(allBooks)
}


exports.deleteBook = async (req, res) => {
    const bookId = req.params.id;
    await Book.findByIdAndDelete(bookId);
    res.status(200).json({ message: 'Book deleted successfully' });
}

exports.createBook = async (req, res) => {
    const formData = {
        title: req.body.title,
        authorId: req.body.authorId,
        totalCopies: req.body.totalCopies,
        availableCopies: req.body.availableCopies
    }
    const newBook = new Book(formData);
        await newBook.save()
        res.status(201).json({ message: 'Book created successfully'});
}

