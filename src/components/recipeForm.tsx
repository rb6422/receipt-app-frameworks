import React, { useState } from "react";
import type { Recipe } from "../hooks/useRecipes";

interface RecipeFormProps {
  initial?: Recipe;
  onSubmit: (recipe: Recipe) => void;
  onCancel: () => void;
  viewing?: boolean;
}

export const RecipeForm: React.FC<RecipeFormProps> = ({
  initial,
  onSubmit,
  onCancel,
  viewing = false,
}) => {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [image, setImage] = useState(initial?.image ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [ingredients, setIngredients] = useState(
    initial?.ingredients?.length
      ? initial.ingredients
      : [{ name: "", amount: "" }]
  );
  const [steps, setSteps] = useState(initial?.steps?.length ? initial.steps : [""]);
  const [notes, setNotes] = useState(initial?.notes ?? "");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string | null;
      if (result) setImage(result); 
    };
    reader.readAsDataURL(file);
  };

  const removeImage = () => setImage("");

  const handleAddIngredient = () => {
    setIngredients([...ingredients, { name: "", amount: "" }]);
  };

  const handleAddStep = () => {
    setSteps([...steps, ""]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRecipe: Recipe = {
      id: initial?.id ?? Date.now().toString(),
      title,
      image,
      description,
      ingredients,
      steps,
      notes,
    };
    onSubmit(newRecipe);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-xl font-semibold mb-4 text-center">
        {viewing
          ? "Ver receta"
          : initial
          ? "Editar receta"
          : "Nueva receta"}
      </h2>

      <label className="block">
        <span className="font-semibold">Título *</span>
        <input
          className="input w-full p-2 border rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          disabled={viewing}
        />
      </label>

      <label className="block">
        <span className="font-semibold">Imagen (URL)</span>
        <input
          className="input w-full p-2 border rounded"
          placeholder=""
          value={image}
          onChange={(e) => setImage(e.target.value)}
          disabled={viewing}
        />
      </label>

      <label className="block">
        <span className="font-semibold">Imagen </span>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="input w-full p-2 border rounded"
        />
      </label>

      {image && (
        <div className="mb-2">
          <div style={{ maxWidth: 320, marginBottom: 8 }}>
            <img src={image} alt="Preview" style={{ width: "100%", borderRadius: 8 }} />
          </div>
          <div>
            <button type="button" onClick={removeImage} className="btn-secondary">
              Quitar imagen
            </button>
          </div>
        </div>
      )}

      <label className="block">
        <span className="font-semibold">Descripción</span>
        <textarea
          className="input w-full p-2 border rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={viewing}
        />
      </label>

      <div>
        <div className="flex justify-between items-center mb-2">
          <span className="font-semibold">Ingredientes</span>
          {!viewing && (
            <button
              type="button"
              onClick={handleAddIngredient}
              className="text-blue-600 hover:underline"
            >
              + Agregar
            </button>
          )}
        </div>
        {ingredients.map((ing, idx) => (
          <div key={idx} className="flex gap-2 mb-2">
            <input
              className="input flex-1 p-2 border rounded"
              placeholder={`Ingrediente ${idx + 1}`}
              value={ing.name}
              onChange={(e) => {
                const newIngredients = [...ingredients];
                newIngredients[idx].name = e.target.value;
                setIngredients(newIngredients);
              }}
              disabled={viewing}
            />
            <input
              className="input w-24 p-2 border rounded"
              placeholder="Cantidad"
              value={ing.amount}
              onChange={(e) => {
                const newIngredients = [...ingredients];
                newIngredients[idx].amount = e.target.value;
                setIngredients(newIngredients);
              }}
              disabled={viewing}
            />
            {!viewing && (
              <button
                type="button"
                onClick={() =>
                  setIngredients(ingredients.filter((_, i) => i !== idx))
                }
                className="text-red-500 font-bold"
              >
                X
              </button>
            )}
          </div>
        ))}
      </div>

      <div>
        <div className="flex justify-between items-center mb-2">
          <span className="font-semibold">Pasos</span>
          {!viewing && (
            <button
              type="button"
              onClick={handleAddStep}
              className="text-blue-600 hover:underline"
            >
              + Agregar
            </button>
          )}
        </div>
        {steps.map((step, idx) => (
          <div key={idx} className="flex gap-2 mb-2">
            <input
              className="input flex-1 p-2 border rounded"
              placeholder={`Paso ${idx + 1}`}
              value={step}
              onChange={(e) => {
                const newSteps = [...steps];
                newSteps[idx] = e.target.value;
                setSteps(newSteps);
              }}
              disabled={viewing}
            />
            {!viewing && (
              <button
                type="button"
                onClick={() => setSteps(steps.filter((_, i) => i !== idx))}
                className="text-red-500 font-bold"
              >
                X
              </button>
            )}
          </div>
        ))}
      </div>

      <label className="block">
        <span className="font-semibold">Comentarios extras</span>
        <textarea
          className="input w-full p-2 border rounded"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          disabled={viewing}
        />
      </label>

      <div className="flex justify-end gap-3 mt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
        >
          {viewing ? "Cerrar" : "Cancelar"}
        </button>
        {!viewing && (
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            {initial ? "Guardar" : "Crear"}
          </button>
        )}
      </div>
    </form>
  );
};
