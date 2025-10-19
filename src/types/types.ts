export interface Ingredient {
  id: string;
  name: string;
  amount: string;
}

export interface Step {
  id: string;
  text: string;
}

export interface Recipe {
  id: string;
  title: string;
  description?: string;
  image?: string;
  ingredients: Ingredient[];
  steps: Step[];
  notes?: string;
  createdAt: number;
  updatedAt?: number;
}

export interface User {
  email: string;
  password: string;
}
