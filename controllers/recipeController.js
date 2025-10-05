const Recipe = require('../models/Recipe');

// Create a new recipe (Updated: String defaults for times)
const createRecipe = async (req, res) => {
  try {
    const { name, ingredients, instructions } = req.body;
    
    // Basic validation
    if (!name || !instructions) {
      return res.status(400).json({
        success: false,
        message: 'Name and instructions are required!'
      });
    }
    
    // Ensure ingredients is array
    let ingredientsArray = ingredients;
    if (typeof ingredients === 'string') {
      ingredientsArray = ingredients.split(',').map(item => item.trim()).filter(item => item);
    } else if (!Array.isArray(ingredients)) {
      ingredientsArray = [];
    }
    
    // Defaults for optional fields (strings for times)
    const recipeData = {
      name: name.trim(),
      ingredients: ingredientsArray,
      instructions: instructions.trim(),
      prepTime: req.body.prepTime ? String(req.body.prepTime).trim() : '20 min',  // String ensure
      cookTime: req.body.cookTime ? String(req.body.cookTime).trim() : '30 min',
      servings: req.body.servings ? Number(req.body.servings) : 4,  // Number ensure
      image: req.body.image ? req.body.image.trim() : ''
    };
    
    const recipe = new Recipe(recipeData);
    const savedRecipe = await recipe.save();
    res.status(201).json({
      success: true,
      data: savedRecipe
    });
  } catch (error) {
    console.error('Create Recipe Error:', error);
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Get all recipes (Updated: Search support inside)
const getAllRecipes = async (req, res) => {
  try {
    let query = {};
    const search = req.query.search;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { ingredients: { $elemMatch: { $regex: search, $options: 'i' } } }
      ];
    }
    const recipes = await Recipe.find(query).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: recipes.length,
      data: recipes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get recipe by ID
const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: 'Recipe not found'
      });
    }
    res.status(200).json({
      success: true,
      data: recipe
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update recipe by ID
const updateRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: 'Recipe not found'
      });
    }
    res.status(200).json({
      success: true,
      data: recipe
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Delete recipe by ID
const deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findByIdAndDelete(req.params.id);
    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: 'Recipe not found'
      });
    }
    res.status(200).json({
      success: true,
      message: 'Recipe deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createRecipe,
  getAllRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe
};