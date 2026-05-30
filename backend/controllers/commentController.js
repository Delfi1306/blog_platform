const Comment = require('../models/Comment');

const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate('author', 'name')
      .sort({ createdAt: 1 });
    res.json(comments);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const addComment = async (req, res) => {
  try {
    const comment = await Comment.create({
      text: req.body.text, post: req.params.postId, author: req.user._id
    });
    await comment.populate('author', 'name');
    res.status(201).json(comment);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });
    if (comment.author.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not authorized' });
    await comment.deleteOne();
    res.json({ message: 'Comment deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

module.exports = { getComments, addComment, deleteComment };