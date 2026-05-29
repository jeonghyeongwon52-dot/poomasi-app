const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');
const auth = require('../middleware/auth');

router.post('/', auth, chatController.createOrGetChat);
router.get('/my-chats', auth, chatController.getUserChats);
router.get('/:chatId/messages', auth, chatController.getChatMessages);

module.exports = router;
