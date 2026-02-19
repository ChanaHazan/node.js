const Recipe = require('../models/Recipe');

exports.GetRecipes = async (req, res) => {
    try {
        const recipes = await Recipe.find();
        res.status(200).json({
            message: "כל המתכונים:",
            recipes: recipes
        });
    } catch (error) {
        res.status(400).json({ message: "שגיאה בקריאת המתכונים", error: error.message });
    }
}

exports.AddRecipe = async (req, res) => {
     try {

        const newRecipe = new Recipe({
            title: req.body.title,
            ingredients: req.body.ingredients,
            instructions: req.body.instructions
        });

        const savedRecipe = await newRecipe.save();
        
        res.status(201).json({
            message: "המתכון נוסף בהצלחה!",
            recipe: savedRecipe
        });
    } catch (error) {
        res.status(400).json({ message: "שגיאה בהוספת המתכון", error: error.message });
    }
}
exports.DeleteRecipes = async (req, res) => {
    try {
        const deletedRecipe = await Recipe.findByIdAndDelete(req.params.id);
        if (!deletedRecipe) {
            return res.status(404).json({ message: "מתכון לא נמצא למחיקה" });
        }
        res.status(200).json({ message: "המתכון נמחק בהצלחה!", deletedRecipe: deletedRecipe });
    } catch (error) {
        res.status(400).json({ message: "שגיאה במחיקת המתכון", error: error.message });
    }
}
exports.UpdateRecipes = async (req, res) => {
        try {
        const updatedRecipe = await Recipe.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedRecipe) {
            return res.status(404).json({ message: "מתכון לא נמצא לעדכון" });
        }
        res.status(200).json({ message: "המתכון עודכן בהצלחה!", updatedRecipe: updatedRecipe });
    } catch (error) {
        res.status(400).json({ message: "שגיאה בעדכון המתכון", error: error.message });
    }
}

