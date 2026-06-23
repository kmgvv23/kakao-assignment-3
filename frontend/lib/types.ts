export interface Todo {
  id: number;
  text: string;
  completed: boolean;
  date: string;
}

export type FilterValue = "all" | "active" | "completed";
