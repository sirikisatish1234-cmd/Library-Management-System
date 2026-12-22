const express = require('express');
const router = express.Router();
const borrowingController = require('../controller/borrowingController');

router.get('/getAllmembers', borrowingController.getAllmembers); 
router.get('/getAllBooks', borrowingController.getAllBooks); 
router.post('/', borrowingController.createBorrowing); 
router.get('/', borrowingController.getAllBorrowings); 
router.get('/issuedMember', borrowingController.getIssuedMember); 
router.get('/books/:memberId', borrowingController.getBooksIssuedToMember); 
router.put('/:borrowedid', borrowingController.updateBorrowing); 

module.exports = router;