const router = require('express').Router();
const User = require('../models/User');

function requireAuth(req, res, next) {
  if (!req.user) return res.status(401).json({ error: 'Not authenticated' });
  next();
}

router.post('/favorite/:recipeId', requireAuth, async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user.favorites.includes(req.params.recipeId)) {
    user.favorites.push(req.params.recipeId);
    await user.save();
  }
  res.json({ favorites: user.favorites });
});

router.delete('/favorite/:recipeId', requireAuth, async (req, res) => {
  const user = await User.findById(req.user.id);
  user.favorites = user.favorites.filter(id => id !== req.params.recipeId);
  await user.save();
  res.json({ favorites: user.favorites });
});

router.post('/rate/:recipeId', requireAuth, async (req, res) => {
  const { score } = req.body;
  if (!score || score < 1 || score > 5) return res.status(400).json({ error: 'Score must be 1-5' });

  const user = await User.findById(req.user.id);
  const existing = user.ratings.find(r => r.recipeId === req.params.recipeId);
  if (existing) existing.score = score;
  else user.ratings.push({ recipeId: req.params.recipeId, score });
  await user.save();
  res.json({ ratings: user.ratings });
});

router.get('/profile', requireAuth, async (req, res) => {
  res.json({
    name: req.user.name,
    email: req.user.email,
    avatar: req.user.avatar,
    favorites: req.user.favorites,
    ratings: req.user.ratings,
  });
});

module.exports = router;
