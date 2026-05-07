const router = require('express').Router();
const axios = require('axios');

const MEALDB_BASE = 'https://www.themealdb.com/api/json/v1/1';

function extractIngredients(meal) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    if (ing && ing.trim()) ingredients.push(ing.trim().toLowerCase());
  }
  return ingredients;
}

function calculateMatch(recipeIngredients, userIngredients) {
  const userSet = userIngredients.map(i => i.toLowerCase().trim());
  const matched = recipeIngredients.filter(ing =>
    userSet.some(ui => ing.includes(ui) || ui.includes(ing))
  );
  return recipeIngredients.length > 0 ? matched.length / recipeIngredients.length : 0;
}

router.post('/search', async (req, res) => {
  try {
    const { ingredients } = req.body;
    if (!ingredients || !ingredients.length) return res.json([]);

    // Fetch recipes for each ingredient from MealDB
    const fetches = ingredients.slice(0, 5).map(ing =>
      axios.get(`${MEALDB_BASE}/filter.php?i=${encodeURIComponent(ing)}`)
    );
    const responses = await Promise.all(fetches);

    // Collect unique meal IDs
    const mealIds = new Set();
    responses.forEach(r => {
      (r.data.meals || []).forEach(m => mealIds.add(m.idMeal));
    });

    // Fetch full details for each meal
    const detailFetches = [...mealIds].slice(0, 30).map(id =>
      axios.get(`${MEALDB_BASE}/lookup.php?i=${id}`)
    );
    const details = await Promise.all(detailFetches);

    // Filter by 70% match
    const results = details
      .map(d => d.data.meals?.[0])
      .filter(Boolean)
      .map(meal => {
        const recipeIngs = extractIngredients(meal);
        const matchPct = calculateMatch(recipeIngs, ingredients);
        return { meal, matchPct, recipeIngs };
      })
      .filter(r => r.matchPct >= 0.7)
      .sort((a, b) => b.matchPct - a.matchPct)
      .map(r => ({
        id: r.meal.idMeal,
        name: r.meal.strMeal,
        image: r.meal.strMealThumb,
        category: r.meal.strCategory,
        instructions: r.meal.strInstructions,
        ingredients: r.recipeIngs,
        matchPercentage: Math.round(r.matchPct * 100),
      }));

    res.json(results);
  } catch (err) {
    console.error('Recipe search error:', err.message);
    res.status(500).json({ error: 'Failed to fetch recipes' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { data } = await axios.get(`${MEALDB_BASE}/lookup.php?i=${req.params.id}`);
    const meal = data.meals?.[0];
    if (!meal) return res.status(404).json({ error: 'Not found' });

    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ing = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ing && ing.trim()) ingredients.push({ name: ing.trim(), measure: measure?.trim() || '' });
    }

    res.json({
      id: meal.idMeal,
      name: meal.strMeal,
      image: meal.strMealThumb,
      category: meal.strCategory,
      area: meal.strArea,
      instructions: meal.strInstructions,
      ingredients,
      youtube: meal.strYoutube,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch recipe' });
  }
});

module.exports = router;
