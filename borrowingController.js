const Member = require('../model/memberModel');
const Book = require('../model/bookModel');
const Borrowing = require('../model/borrowingModel');

exports.getAllmembers = async (req, res) => {
        const allMembers = await Member.find()
        res.status(200).json(allMembers);
}


exports.getAllBooks = async (req, res) => {
        const allBooks = await Book.find()
        res.status(200).json(allBooks);
}

exports.createBorrowing = async (req, res) => {
    const formData = {
        memberId: req.body.memberId,
        bookId: req.body.bookId,
        issueDate: req.body.issueDate,
        dueDate: req.body.dueDate
    }
    
const currentBook = await Book.findById(req.body.bookId);
currentBook.availableCopies -= 1;
    await currentBook.save();
 

const newBorrowing = new Borrowing(formData);
    await newBorrowing.save();
    res.status(201).json({ message: "Book issued successfully" });

}


exports.getAllBorrowings = async (req, res) => {
    const allBorrowings = await Borrowing.find().populate('memberId').populate('bookId');
    res.status(200).json(allBorrowings);
}


exports.getIssuedMember = async (req, res) => {
    borrowings = await Borrowing.find({ status: "issued" }).populate('memberId');
    res.status(200).json(borrowings);
}



exports.getBooksIssuedToMember = async (req, res) => {
    const memberId = req.params.memberId;
    const borrowings = await Borrowing.find({ memberId: memberId, status: "issued" }).populate('bookId');
    res.status(200).json(borrowings);
}



exports.updateBorrowing = async (req, res) => {
   
        const borrowedId = req.params.borrowedid;
        const bookId = req.body.bookId;
        const returnDateInp = req.body.returnDate;

        const borrowing = await Borrowing.findById(borrowedId);
 
        const currentBook = await Book.findById(bookId);
 
        currentBook.availableCopies += 1;
        await currentBook.save();

        borrowing.status = "returned";
        borrowing.returnDate = returnDateInp;

        await borrowing.save();

        res.status(200).json({
            message: "Book returned successfully"
        });

    
};

