const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const User = require("./User")(sequelize, DataTypes); // define
const Post = require("./Post")(sequelize, DataTypes); // init
const Comment = require("./Comment")(sequelize, DataTypes); // init

User.hasMany(Post, { foreignKey: "userId" });
Post.belongsTo(User, { foreignKey: "userId" });

Post.hasMany(Comment, { foreignKey: "postId" });
Comment.belongsTo(Post, { foreignKey: "postId" });

User.hasMany(Comment, { foreignKey: "userId" });
Comment.belongsTo(User, { foreignKey: "userId" });

async function syncDb() {
  await sequelize.authenticate();
  await sequelize.sync();
}

module.exports = { sequelize, User, Post, Comment, syncDb };


