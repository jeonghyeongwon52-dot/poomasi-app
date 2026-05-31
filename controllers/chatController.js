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
      participants: req.user._id,
      leftBy: { $ne: req.user._id } // Only get chats the user hasn't left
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

exports.leaveChat = async (req, res) => {
  try {
    const chat = await Chat.findById(req.params.chatId);
    if (!chat) return res.status(404).json({ message: 'Chat not found' });
    
    // Verify participant
    const isParticipant = chat.participants.some(p => p.toString() === req.user._id.toString());
    if (!isParticipant) return res.status(403).json({ message: 'Unauthorized' });

    // Add user to leftBy if not already there
    if (!chat.leftBy.includes(req.user._id)) {
      chat.leftBy.push(req.user._id);
      await chat.save();
    }

    // If both participants left, we can delete the whole chat and messages
    if (chat.leftBy.length >= chat.participants.length) {
       await Chat.findByIdAndDelete(req.params.chatId);
       await Message.deleteMany({ chatId: req.params.chatId });
    }

    res.json({ message: 'Left the chat successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
