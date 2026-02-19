const express=require('express');
const router=express.Router();

const {GetRecipes,AddRecipe,DeleteRecipes,UpdateRecipes}=require('../controllers/recipeController');
const checkAuth = require('../middle-weres/authMiddleWare'); // המאבטח שיצרנו
router.get('/all',checkAuth,GetRecipes);
router.post('/add',checkAuth,AddRecipe);
router.delete('/delete/:id',checkAuth,DeleteRecipes);
router.put('/update/:id',checkAuth,UpdateRecipes);

module.exports =router;