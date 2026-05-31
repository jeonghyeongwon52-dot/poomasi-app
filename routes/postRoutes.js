const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', postController.getPosts);
router.get('/:id', postController.getPostById);
router.post('/', auth, upload.single('image'), postController.createPost);
router.put('/:id', auth, postController.updatePost);
router.put('/:id/accept', auth, postController.acceptProposal);
router.put('/:id/complete', auth, postController.completePost);
router.delete('/:id', auth, postController.deletePost);

module.exports = router;
