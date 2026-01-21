const { Op } = require("sequelize");
const { Comment, User, Post } = require("../models");

exports.bulkCreate = async (req, res, next) => {
  try {
    const { comments } = req.body;
    if (!Array.isArray(comments) || comments.length === 0) {
      return res.status(400).json({ message: "comments must be a non-empty array" });
    }
    await Comment.bulkCreate(comments);
    return res.status(201).json({ message: "comments created." });
  } catch (err) {
    err.status = 400;
    next(err);
  }
};

exports.updateContentWithOwnership = async (req, res, next) => {
  try {
    const commentId = Number(req.params.commentId);
    const { userId, content } = req.body;

    const comment = await Comment.findByPk(commentId);
    if (!comment) return res.status(404).json({ message: "Comment not found." });

    if (Number(comment.userId) !== Number(userId)) {
      return res.status(403).json({ message: "You are not authorized to update this comment." });
    }

    comment.content = content;
    await comment.save();
    return res.json({ message: "Comment updated" });
  } catch (err) {
    next(err);
  }
};

exports.findOrCreate = async (req, res, next) => {
  try {
    const { postId, userId, content } = req.body;

    const [comment, created] = await Comment.findOrCreate({
      where: { postId, userId, content },
      defaults: { postId, userId, content },
    });

    return res.json({
      comment,
      created,
    });
  } catch (err) {
    err.status = 400;
    next(err);
  }
};

exports.searchByWordWithCount = async (req, res, next) => {
  try {
    const { word } = req.query;
    if (!word) return res.status(400).json({ message: "word query param is required" });

    const { count, rows } = await Comment.findAndCountAll({
      where: { content: { [Op.like]: `%${word}%` } },
      order: [["id", "ASC"]],
    });

    if (count === 0) return res.json({ message: "no comments found." });

    return res.json({
      count,
      comments: rows,
    });
  } catch (err) {
    next(err);
  }
};

exports.getNewest3ForPost = async (req, res, next) => {
  try {
    const postId = Number(req.params.postId);

    const comments = await Comment.findAll({
      where: { postId },
      attributes: ["id", "content", "createdAt"],
      order: [["createdAt", "DESC"]],
      limit: 3,
    });

    return res.json(comments);
  } catch (err) {
    next(err);
  }
};

exports.getDetailsByPk = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const comment = await Comment.findByPk(id, {
      attributes: ["id", "content"],
      include: [
        { model: User, attributes: ["id", "name", "email"] },
        { model: Post, attributes: ["id", "title", "content"] },
      ],
    });

    if (!comment) return res.json({ message: "no comment found" });
    return res.json(comment);
  } catch (err) {
    next(err);
  }
};


