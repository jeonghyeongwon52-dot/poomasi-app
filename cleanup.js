require('dotenv').config();
const mongoose = require('mongoose');
const Post = require('./models/Post');
const Chat = require('./models/Chat');
const Message = require('./models/Message');

async function cleanup() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for cleanup');

    const postResult = await Post.deleteMany({});
    console.log(`Deleted ${postResult.deletedCount} posts`);

    const chatResult = await Chat.deleteMany({});
    console.log(`Deleted ${chatResult.deletedCount} chats`);

    const messageResult = await Message.deleteMany({});
    console.log(`Deleted ${messageResult.deletedCount} messages`);

    console.log('Database cleanup complete');
    process.exit(0);
  } catch (err) {
    console.error('Cleanup error:', err);
    process.exit(1);
  }
}

cleanup();
