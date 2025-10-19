import { useState, useEffect } from "react";

export interface Recipe {
  id: string;
  title: string;
  image: string;
  description: string;
  ingredients: { name: string; amount: string }[];
  steps: string[];
  notes?: string;
}

const DB_NAME = "recetas-db";
const STORE_NAME = "recipes";
const DB_VERSION = 1;

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) return reject(new Error("IndexedDB no disponible"));
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function txComplete(tx: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onabort = tx.onerror = () => reject(tx.error);
  });
}

async function loadAllFromDB(): Promise<Recipe[]> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const req = store.getAll();
    const result: Recipe[] = await new Promise((res, rej) => {
      req.onsuccess = () => res(req.result as Recipe[]);
      req.onerror = () => rej(req.error);
    });
    db.close();
    return result || [];
  } catch {
    return [];
  }
}

async function persistAllToDB(recipes: Recipe[]) {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    store.clear();
    for (const r of recipes) {
      store.put(r);
    }
    await txComplete(tx);
    db.close();
  } catch {
    // fail silently (no crash app)
  }
}

export function useRecipes() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const fromDB = await loadAllFromDB();
      if (mounted) {
        setRecipes(fromDB);
        setLoaded(true); 
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    persistAllToDB(recipes);
  }, [recipes, loaded]);

  const addRecipe = (recipe: Recipe) => {
    setRecipes((prev) => [...prev, recipe]);
  };

  const deleteRecipe = (id: string) => {
    setRecipes((prev) => prev.filter((r) => r.id !== id));
  };

  const editRecipe = (id: string, updated: Partial<Recipe>) => {
    setRecipes((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...updated } : r))
    );
  };

  const updateRecipe = (index: number, updatedRecipe: Recipe) => {
    setRecipes((prev) => prev.map((r, i) => (i === index ? updatedRecipe : r)));
  };

  return {
    recipes,
    addRecipe,
    deleteRecipe,
    editRecipe,
    updateRecipe,
  };
}
