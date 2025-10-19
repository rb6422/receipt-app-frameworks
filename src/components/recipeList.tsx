import React, { useState, useEffect } from "react";
import type { Recipe } from "../hooks/useRecipes";
import RecipeCard from "./recipeCard";
import chefHat from "../icons/chefhat.png";

interface RecipeListProps {
  recipes: Recipe[];
  onDelete: (id: string) => void;
  onEdit?: (recipe: Recipe) => void;
  onView?: (recipe: Recipe) => void;
}

export const RecipeList: React.FC<RecipeListProps> = ({
  recipes,
  onDelete,
  onEdit,
}) => {
  const [selected, setSelected] = useState<Recipe | null>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setSelected(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (recipes.length === 0) {
    return (
      <div className="text-center mt-10 text-gray-400">
        <strong>Comienza a crear tus recetas</strong>
        <p>No hay recetas aún. Crea tu primera receta usando el formulario.</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            onEdit={(r) => {
              onEdit?.(r);
              setSelected(null);
            }}
            onDelete={onDelete}
          />
        ))}
      </div>

      {selected && (
        <div
          className="modal-overlay"
          onClick={() => setSelected(null)}
          role="presentation"
        >
          <div
            className="modal-content"
            role="dialog"
            aria-modal="true"
            aria-label={`Receta ${selected.title}`}
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">{selected.title}</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    onEdit?.(selected);
                    setSelected(null);
                  }}
                  className="btn-edit"
                >
                  Editar
                </button>

                <button
                  onClick={() => {
                    onDelete(selected.id);
                    setSelected(null);
                  }}
                  className="btn-delete"
                >
                  Eliminar
                </button>

                <button
                  onClick={() => setSelected(null)}
                  className="cancel-button"
                >
                  Cerrar
                </button>
              </div>
            </header>

            <div className="flex justify-center mb-4">
              {selected.image ? (
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="w-full h-60 object-cover rounded-md"
                />
              ) : (
                <div className="bg-gradient-to-br from-purple-400 to-purple-600 w-full h-60 rounded-md flex items-center justify-center">
                  <img
                    src={chefHat}
                    alt="Chef icon"
                    className="w-24 opacity-90 filter brightness-150 invert"
                  />
                </div>
              )}
            </div>

            <p className="text-gray-700 mb-3">{selected.description}</p>

            <section className="mb-3">
              <h4 className="font-semibold">Ingredientes:</h4>
              <ul className="list-disc ml-5 text-sm text-gray-700">
                {selected.ingredients.map((ing, idx) => (
                  <li key={idx}>
                    {ing.name} — {ing.amount}
                  </li>
                ))}
              </ul>
            </section>

\            <section className="mb-3">
              <h4 className="font-semibold">Pasos:</h4>
              <ol className="list-decimal ml-5 text-sm text-gray-700">
                {selected.steps.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            </section>

            {selected.notes && (
              <section>
                <h4 className="font-semibold">Notas:</h4>
                <p className="text-gray-700">{selected.notes}</p>
              </section>
            )}
          </div>
        </div>
      )}
    </>
  );
};
