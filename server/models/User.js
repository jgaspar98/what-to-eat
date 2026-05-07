const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  googleId: { type: String, required: true, unique: true },
  name: String,
  email: String,
  avatar: String,
  favorites: [{ type: String }], // mealdb recipe IDs
  ratings: [{ recipeId: String, score: { type: Number, min: 1, max: 5 } }],
});

module.exports = mongoose.model('User', userSchema);
