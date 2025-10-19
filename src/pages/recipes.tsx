import React, { useState } from "react";
import { useRecipes } from "../hooks/useRecipes";
import { RecipeList } from "../components/recipeList";
import { RecipeForm } from "../components/recipeForm";
import type { Recipe } from "../hooks/useRecipes";

const Recipes: React.FC = () => {
  const { recipes, addRecipe, updateRecipe, deleteRecipe } = useRecipes();
  const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [viewing, setViewing] = useState(false);


  const openNew = () => {
    setEditingRecipe(null);
    setShowForm(true);
  };

  const handleEdit = (r: Recipe) => {
  setEditingRecipe(r);
  setViewing(false);
  setShowForm(true);
};

const handleView = (r: Recipe) => {
  setEditingRecipe(r);
  setViewing(true);
  setShowForm(true);
};


  const handleSubmit = (recipe: Recipe) => {
    if (editingRecipe) {
      const idx = recipes.findIndex((x) => x.id === recipe.id);
      if (idx !== -1) updateRecipe(idx, recipe);
    } else {
      addRecipe(recipe);
    }
    setShowForm(false);
    setEditingRecipe(null);
  };

  return (
    <div className="recipes-page">
      <header>
        <h1>Mis Recetas</h1>
        <p>Administra, crea y comparte tus recetas</p>
      </header>

      <div className="actions">
        <button className="btn-new" onClick={openNew}>
          Nueva receta
        </button>
      </div>

      {recipes.length === 0 ? (
        <div className="no-recipes">
          <h2> Comienza a crear tus recetas</h2>
          <p>No hay recetas aún. Crea tu primera receta usando el formulario.</p>
        </div>
      ) : (
        <RecipeList
          recipes={recipes}
          onDelete={deleteRecipe}
          onEdit={handleEdit}
          onView={handleView}
        />
      )}

      {showForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <RecipeForm
              initial={editingRecipe ?? undefined}
              onSubmit={handleSubmit}
              onCancel={() => {
                setShowForm(false);
                setEditingRecipe(null);
                setViewing(false);
              }}
              viewing={viewing}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Recipes;
