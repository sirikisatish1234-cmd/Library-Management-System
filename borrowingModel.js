const mongoose = require("mongoose");

const borrowingSchema = new mongoose.Schema(
    {
        memberId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Member",
            required: true
        },

        bookId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Book",
            required: true
        },

        issueDate: {
            type: Date,
            required: true
        },

        dueDate: {
            type: Date,
            required: true
        },

        returnDate: {
            type: Date,
            default: null
        },

        status: {
            type: String,
            enum: ["issued", "returned"],
            default: "issued"
        }
    }
);

module.exports = mongoose.model("Borrowing", borrowingSchema);