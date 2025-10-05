const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  ingredients: [{
    type: String,
    trim: true
  }],  // Array of strings
  instructions: {
    type: String,
    required: true,
    trim: true
  },
  prepTime: {  // String bana diya (e.g., "20 min")
    type: String,
    default: '20 min',
    trim: true
  },
  cookTime: {  // String bana diya (e.g., "30 min")
    type: String,
    default: '30 min',
    trim: true
  },
  servings: {  // Number rakha (e.g., 4)
    type: Number,
    default: 4,
    min: 1
  },
  image: {
    type: String  // Optional
  }
}, { timestamps: true });

module.exports = mongoose.model('Recipe', recipeSchema);