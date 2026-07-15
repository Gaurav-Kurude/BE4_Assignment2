const {initializeDatabase} = require("./db/db.connect");
const express = require("express");
const app = express();
const Recipe = require("./models/recipe.models");
app.use(express.json());
initializeDatabase();

// create a new recipe in the recipes database.
async function createRecipe(recipeData) {
  try {
    const newRecipe = new Recipe(recipeData);
    const savedRecipe = await newRecipe.save();
    return savedRecipe;
  } catch (error) {
    throw error;
  }
}

app.post("/recipes", async (req, res) => {
  try {
    const savedRecipe = await createRecipe(req.body);

    res.status(201).json({
      message: "Recipe added successfully.",
      recipe: savedRecipe,
    });
  } catch (error) {
    res.status(500).json({
      error: "Failed to add recipe.",
    });
  }
});

// get all the recipes in the database as a response.
async function readAllRecipes(){
    try{
        const allRecipes = await Recipe.find();
        return allRecipes;
    } catch(error){
        throw error
    }
}

app.get("/recipes", async (req, res) => {
    try{
        const recipes = await readAllRecipes();
        if(recipes.length > 0){
            res.json(recipes);
        }else{
            res.status(404).json({error: "No recipes found"});
        }
    } catch(error){
        res.status(500).json({error: "Failed to fetch recipes"});
    }
})

// get a recipe's details by its title.
async function readRecipeByTitle(recipeTitle){
    try{
        const recipe = await Recipe.findOne({title: recipeTitle});
        return recipe;
    } catch (error){
        throw error
    }
}

app.get("/recipes/:title", async (req, res) => {
    try{
        const recipe = await readRecipeByTitle(req.params.title);
        if(recipe){
            res.json(recipe)
        }else{
            res.status(404).json({error: "Recipe not found"});
        }
    } catch(error){
        res.status(500).json({error: "Failed to fetch recipe"});
    }
})

// get details of all the recipes by an author.
async function readRecipeByAuthor(recipeAuthor){
    try{ 
        const recipe = await Recipe.find({author: recipeAuthor});
        return recipe;
    } catch(error){
        throw error
    }
}

app.get("/recipes/author/:author", async (req, res) => {
    try{
        const recipe = await readRecipeByAuthor(req.params.author);
        if(recipe.length > 0){
            res.json(recipe);
        }else{
            res.status(404).json({error: "Recipe not found"})
        }

    } catch (error){
        res.status(500).json({error: "Failed to fetch recipe"});
    }
})

//  get all the recipes that are of "Easy" difficulty level.
async function readRecipeByDifficulty(difficultyLaval){
    try{
        const recipe = await Recipe.find({difficulty:difficultyLaval});
        return recipe;
    } catch(error){
        throw error
    }
}

app.get("/recipes/difficulty/:difficulty", async (req, res) => {
    try{
        const recipe = await readRecipeByDifficulty(req.params.difficulty);
        if(recipe.length > 0){
            res.json(recipe);
        }else{
            res.status(404).json({error: "recipe not found"});
        }

    } catch(error){
        res.status(500).json({error: "Failed to fetch recipe"});
    }
})

// update a recipe's difficulty level with the help of its id.
async function updateRecipeById(recipeId, dataToUpdate){
    try{
        const updatedRecipe = await Recipe.findByIdAndUpdate(recipeId, dataToUpdate, {new: true});
        return updatedRecipe;
    } catch(error){
        console.log("Error in updating recipe difficulty", error);
    }
}

app.post("/recipes/:recipeId", async (req, res) =>{
    try{
        const updatedRecipe = await updateRecipeById(req.params.recipeId, req.body);
        if(updatedRecipe){
            res.status(200).json({message: "Recipe updated successfully", updatedRecipe: updatedRecipe});
        }else{
            res.status(404).json({error: "recipe not found"});
        }
    } catch(error){
        res.status(500).json({error: "Failed to update recipe"});
    }
})

//  to update a recipe's prep time and cook time with the help of its title.
async function updateRecipeByTitle(recipeTitle, dataToUpdate){
    try{
        const updatedRecipe = await Recipe.findOneAndUpdate({title: recipeTitle}, dataToUpdate, {new: true});
        return updatedRecipe;
    } catch (error){
        console.log("Error in updating recipe cookTime and prepTime", error);
    }
}

app.post("/recipes/Title/:title", async (req, res)=>{
    try{
        const updatedRecipe = await updateRecipeByTitle(req.params.title, req.body);
        if(updatedRecipe){
            res.status(200).json({message: "Recipe updated successfully", updatedRecipe: updatedRecipe});
        }else{
            res.status(404).json({error: "Recipe not found"});
        }

    } catch(error){
        res.status(500).json({error: "Failed to update Recipe"})
    }
})

// to delete a recipe with the help of a recipe id.
async function deleteRecipe(recipeId){
    try{
        const deletedRecipe = await Recipe.findByIdAndDelete(recipeId);
        return deletedRecipe;
    }catch(error){
        console.log(error)
    }
}

app.delete("/recipes/recipe/:recipeId", async (req, res) =>{
    try{
        const deletedRecipe = await deleteRecipe(req.params.recipeId);
        res.status(200).json({message: "Recipe deleted successfully"});
    }catch(error){
        res.status(500).json({error: "Failed to delete a Recipe"});
    }
})

const PORT = 3000
app.listen(PORT, ()=> {
    console.log(`Server is running on ${PORT}`);
})