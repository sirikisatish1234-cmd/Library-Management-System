 const Book = require('../model/bookModel');
const Member = require('../model/memberModel');
const Borrowing = require('../model/borrowingModel');

exports.alldashboardstats = async (req, res) => {
 
        const bookStats = await Book.aggregate([
            {
                $group: {
                    _id: null,
                    totalBooks: {
                        $sum: "$totalCopies"
                    }
                }
            }
        ]);

        const totalBooks = bookStats[0]?.totalBooks || 0;

        const totalMembers = await Member.countDocuments();

        const totalBooksIssued = await Borrowing.countDocuments({
            status: "issued"
        });

        res.status(200).json({
            totalBooks,
            totalMembers,
            totalBooksIssued
        }); 
};