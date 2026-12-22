const express = require('express');
const router = express.Router();
const memberController = require('../controller/memberController');

router.get('/', memberController.getAllMembers); 
router.post('/', memberController.createMember); 
router.delete('/:id', memberController.deleteMember); 

module.exports = router;