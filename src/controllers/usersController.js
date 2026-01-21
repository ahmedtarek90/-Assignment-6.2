const { User } = require("../models");

function toValidationMessage(err) {
  if (err?.name === "SequelizeValidationError" || err?.name === "SequelizeUniqueConstraintError") {
    return err.errors?.[0]?.message || err.message;
  }
  return err?.message || "Internal server error";
}

exports.signup = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: "Email already exists." });

    const user = User.build({ name, email, password, role });
    await user.save();

    return res.status(201).json({ message: "User added successfully." });
  } catch (err) {
    err.status = 400;
    err.message = toValidationMessage(err);
    next(err);
  }
};

exports.upsertByPkSkipValidation = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const payload = { ...req.body, id };

    await User.upsert(payload, { validate: false });
    return res.json({ message: "User created or updated successfully" });
  } catch (err) {
    next(err);
  }
};

exports.findByEmail = async (req, res, next) => {
  try {
    const { email } = req.query;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.json({ message: "no user found" });
    return res.json(user);
  } catch (err) {
    next(err);
  }
};

exports.findByIdExcludeRole = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const user = await User.findByPk(id, { attributes: { exclude: ["role"] } });
    if (!user) return res.json({ message: "no user found" });
    return res.json(user);
  } catch (err) {
    next(err);
  }
};


