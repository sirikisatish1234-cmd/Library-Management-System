const express = require('express');
const router = express.Router();
const authorController = require('../controller/authorController');

router.get('/', authorController.getAllAuthors);
router.get('/authorNames', authorController.getAuthorNames);
router.post('/', authorController.createAuthor);

module.exports = router;