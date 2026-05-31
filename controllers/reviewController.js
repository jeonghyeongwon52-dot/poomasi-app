const Review = require('../models/Review');
const User = require('../models/User');
const Post = require('../models/Post');

exports.createReview = async (req, res) => {
  try {
    const { revieweeId, postId, rating, comment } = req.body;
    
    // Check if post exists
    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const review = new Review({
      reviewer: req.user._id,
      reviewee: revieweeId,
      postId,
      rating,
      comment
    });
    await review.save();

    // Update reviewee's temperature
    // Simplified logic: rating 5 adds 0.1, rating 4 adds 0.05, rating 3 is 0, rating 2 subtracts 0.05, rating 1 subtracts 0.1
    const user = await User.findById(revieweeId);
    if (user) {
      let tempChange = 0;
      if (rating === 5) tempChange = 0.1;
      else if (rating === 4) tempChange = 0.05;
      else if (rating === 2) tempChange = -0.05;
      else if (rating === 1) tempChange = -0.1;
      
      user.temperature += tempChange;
      await user.save();
    }

    // Finally delete the post after review is submitted as requested
    await Post.findByIdAndDelete(postId);

    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
