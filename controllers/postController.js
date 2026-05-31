const Post = require('../models/Post');

exports.createPost = async (req, res) => {
  try {
    const { title, content, category, reward, address, lat, lng } = req.body;
    const post = new Post({
      title,
      content,
      category,
      reward,
      location: {
        address,
        type: 'Point',
        coordinates: [parseFloat(lng), parseFloat(lat)]
      },
      image: req.file ? `/uploads/${req.file.filename}` : null,
      author: req.user._id
    });
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    console.error('Post creation error:', err);
    res.status(500).json({ message: err.message });
  }
};

exports.getPosts = async (req, res) => {
  try {
    const { category, lat, lng, maxDistance } = req.query; // maxDistance in km
    const query = { status: 'open' };
    if (category) query.category = category;
    
    if (lat && lng) {
      query.location = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: (parseFloat(maxDistance) || 5) * 1000 // default 5km
        }
      };
    }
    
    const posts = await Post.find(query).populate('author', 'name temperature');
    // If not using $near, we would sort by createdAt. $near already sorts by distance.
    if (!(lat && lng)) {
      posts.sort((a, b) => b.createdAt - a.createdAt);
    }
    
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('author', 'name temperature');
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Unauthorized' });
    }
    const updatedPost = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedPost);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.acceptProposal = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only author can accept proposal' });
    }
    const { helperId } = req.body;
    post.status = 'accepted';
    post.acceptedBy = helperId;
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.completePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only author can complete post' });
    }
    post.status = 'closed';
    await post.save();
    
    res.json({ message: 'Post completed. You can now leave a review.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Unauthorized' });
    }
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: 'Post deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
