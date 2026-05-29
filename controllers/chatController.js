const Chat = require('../models/Chat');
const Message = require('../models/Message');

exports.createOrGetChat = async (req, res) => {
  try {
    const { postId, otherUserId } = req.body;
    let chat = await Chat.findOne({
      postId,
      participants: { $all: [req.user._id, otherUserId] }
    });

    if (!chat) {
      chat = new Chat({
        postId,
        participants: [req.user._id, otherUserId]
      });
      await chat.save();
    }
    res.json(chat);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getUserChats = async (req, res) => {
  try {
    const chats = await Chat.find({
      participants: req.user._id
    })
    .populate('participants', 'name')
    .populate('postId', 'title')
    .sort({ createdAt: -1 });
    res.json(chats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getChatMessages = async (req, res) => {
  try {
    const messages = await Message.find({ chatId: req.params.chatId })
      .populate('sender', 'name')
      .sort({ timestamp: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
