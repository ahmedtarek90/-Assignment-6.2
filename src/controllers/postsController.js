const { sequelize, Post, User, Comment } = require("../models");

exports.create = async (req, res, next) => {
  try {
    const { title, content, userId } = req.body;
    const post = Post.build({ title, content, userId });
    await post.save();
    return res.status(201).json({ message: "Post created successfully." });
  } catch (err) {
    err.status = 400;
    next(err);
  }
};

exports.deleteByIdWithOwnership = async (req, res, next) => {
  try {
    const postId = Number(req.params.postId);
    const { userId } = req.body; // owner userId provided in body per assignment style

    const post = await Post.findByPk(postId);
    if (!post) return res.status(404).json({ message: "Post not found." });

    if (Number(post.userId) !== Number(userId)) {
      return res.status(403).json({ message: "You are not authorized to delete this post." });
    }

    await post.destroy(); // paranoid => soft delete
    return res.json({ message: "Post deleted." });
  } catch (err) {
    next(err);
  }
};

exports.getAllWithDetails = async (_req, res, next) => {
  try {
    const posts = await Post.findAll({
      attributes: ["id", "title"],
      include: [
        {
          model: User,
          attributes: ["id", "name"],
        },
        {
          model: Comment,
          attributes: ["id", "content"],
        },
      ],
      order: [["id", "ASC"]],
    });

    return res.json(posts);
  } catch (err) {
    next(err);
  }
};

exports.getAllWithCommentCount = async (_req, res, next) => {
  try {
    const rows = await Post.findAll({
      attributes: [
        "id",
        "title",
        [sequelize.fn("COUNT", sequelize.col("Comments.id")), "commentCount"],
      ],
      include: [
        {
          model: Comment,
          attributes: [],
          required: false,
        },
      ],
      group: ["Post.id"],
      order: [["id", "ASC"]],
    });

    const result = rows.map((p) => ({
      id: p.id,
      title: p.title,
      commentCount: Number(p.get("commentCount") || 0),
    }));

    return res.json(result);
  } catch (err) {
    next(err);
  }
};


