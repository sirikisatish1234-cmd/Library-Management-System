
const Author = require('../model/authorModel');

exports.getAllAuthors = async (req, res) => {
    res.send('Get all authors');
}


exports.createAuthor = async (req, res) => {
    const formData = {
        name: req.body.name,
        email: req.body.email,
        country: req.body.country
    }
    const newAuthor = new Author(formData);
    await newAuthor.save()
    res.status(201).json({ message: 'Author created successfully'}); 
}

exports.getAuthorNames = async (req, res) => {
    const authors = await Author.find({}, 'name');
    res.status(200).json(authors);
}