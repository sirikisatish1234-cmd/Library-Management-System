const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true        },

        authorId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Author",
            required: true
        },

        totalCopies: {
            type: Number,
            required: true,
            min: 1
        },

        availableCopies: {
            type: Number,
            required: true,
            min: 0
        }
    }
);

module.exports = mongoose.model("Book", bookSchema);