const express = require('express');

const router = express.Router();

const {register,login,getUserById,updateUserById} = require('../controllers/authController');
const protect = require('../middleware/authMiddleware')

router.route('/register')
    .post(register);

router.route('/login')
    .post(login);

router.route('/:id')
    .get(protect,getUserById)
    .patch(protect,updateUserById)

module.exports = router