const express = require('express');
const router = express.Router();
const Recipe = require('../models/Recipe');

// GET all recipes
router.get('/', async (req, res) => {
  try {
    let query = {};
    const search = req.query.search;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { ingredients: { $in: [new RegExp(search, 'i')] } }
      ];
    }
    const recipes = await Recipe.find(query).sort({ createdAt: -1 });
    res.json({ success: true, count: recipes.length, data: recipes });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST new recipe (Updated)
router.post('/', async (req, res) => {
  try {
    const { name, ingredients, instructions } = req.body;
    
    if (!name || !ingredients || !instructions) {
      return res.status(400).json({ success: false, message: 'Name, ingredients, and instructions are required!' });
    }
    
    const newRecipe = new Recipe({
      name,
      ingredients: Array.isArray(ingredients) ? ingredients : ingredients.split(',').map(i => i.trim()).filter(i => i),
      instructions,
      servings: req.body.servings || 4,
      prepTime: req.body.prepTime || '20 min',
      cookTime: req.body.cookTime || '30 min'
    });
    
    await newRecipe.save();
    res.json({ success: true, data: newRecipe });
  } catch (err) {
    console.error('Validation Error:', err);
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE recipe by ID
router.delete('/:id', async (req, res) => {
  try {
    const deletedRecipe = await Recipe.findByIdAndDelete(req.params.id);
    if (!deletedRecipe) {
      return res.status(404).json({ success: false, message: 'Recipe not found' });
    }
    res.json({ success: true, message: 'Recipe deleted successfully!' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;