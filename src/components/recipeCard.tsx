import React from "react";
import type { Recipe } from "../types/types";
import { clamp } from "../utils";
import chefHat from "../icons/chefhat.png";

type Props = {
  recipe: {
    id: number;
    title: string;
    description: string;
    image?: string;
    ingredients: string[];
    steps: string[];
    variants?: string[];
  };
  variant?: "grid" | "list" | "compact" | "detailed";
  onView?: (r: Recipe) => void;
  onEdit?: (r: Recipe) => void;
  onDelete?: (id: string) => void;
};

export default function RecipeCard({
  recipe,
  variant = "grid",
  onView,
  onEdit,
  onDelete,
}: Props) {
  if (variant === "list") {
    return (
      <div className="card" style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
        <div style={{ width: 160, height: 100, overflow: "hidden", borderRadius: 8 }}>
          <img
            src={recipe.image || "https://dummyimage.com/600x400/eee/999.png&text=No+Image"}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: "0 0 6px 0" }}>{recipe.title}</h3>
          <p style={{ margin: 0, color: "#6b7280" }}>{clamp(recipe.description || "", 160)}</p>
          <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
            <button className="btn" onClick={() => onView?.(recipe)}>
              Ver
            </button>
            <button className="btn" onClick={() => onEdit?.(recipe)}>
              Editar
            </button>
            <button className="btn danger" onClick={() => onDelete?.(recipe.id)}>
              Eliminar
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div className="card" style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <div style={{ width: 56, height: 56, borderRadius: 999, overflow: "hidden" }}>
          <img
            src={recipe.image || "https://dummyimage.com/200/eee/999.png&text=R"}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <strong>{recipe.title}</strong>
            <button className="btn" onClick={() => onView?.(recipe)}>
              Abrir
            </button>
          </div>
          <div style={{ color: "#6b7280", fontSize: 13 }}>
            {recipe.ingredients.length} ing · {recipe.steps.length} pasos
          </div>
        </div>
      </div>
    );
  }

  if (variant === "detailed") {
    return (
      <div className="card">
        <div style={{ display: "flex", gap: 12 }}>
          <div style={{ width: 220, height: 140, overflow: "hidden", borderRadius: 8 }}>
            <img
              src={recipe.image}
              alt=""
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <h3 style={{ marginTop: 0 }}>{recipe.title}</h3>
            <p style={{ color: "#6b7280" }}>{clamp(recipe.description || "", 220)}</p>
            <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
              <button className="btn" onClick={() => onView?.(recipe)}>
                Ver
              </button>
              <button className="btn" onClick={() => onEdit?.(recipe)}>
                Editar
              </button>
              <button className="btn danger" onClick={() => onDelete?.(recipe.id)}>
                Eliminar
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="recipe-card card">
      <div className={`media${recipe.image ? " has-image" : ""}`}>
        <img
          src={recipe.image || chefHat}
          alt={recipe.title || "Receta"}
          onLoad={(e) => {
            e.currentTarget.removeAttribute("data-fallback");
          }}
          onError={(e) => {
            e.currentTarget.setAttribute("data-fallback", "true");
            e.currentTarget.src = chefHat;
          }}
        />
      </div>

      <div className="body">
        <h3>{recipe.title}</h3>
        <p>{clamp(recipe.description || "", 120)}</p>
        <div className="controls" style={{ marginTop: "auto" }}>
          <button className="btn" onClick={() => onView?.(recipe)}>
            Ver
          </button>
          <button className="btn" onClick={() => onEdit?.(recipe)}>
            Editar
          </button>
          <button className="btn danger" onClick={() => onDelete?.(recipe.id)}>
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}