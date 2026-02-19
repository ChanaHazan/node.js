const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
    title: { type: String, required: true },
    ingredients: { type: [String], required: true },
    instructions: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

// הבדיקה הנכונה: אם המודל כבר קיים - השתמש בו, אם לא - צור אותו
module.exports = mongoose.models.Recipe || mongoose.model('Recipe', recipeSchema);