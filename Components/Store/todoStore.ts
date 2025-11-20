import { create } from "zustand";

type Todo = {
  id: string;
  text: string;
  done: boolean;
};

type TodoState = {
  todos: Todo[];
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  removeTodo: (id: string) => void;
  editTodo: (id: string, text: string) => void; // <-- NEW
};

export const useTodoStore = create<TodoState>((set) => ({
  todos: [],

  addTodo: (text) =>
    set((state) => ({
      todos: [{ id: Date.now().toString(), text, done: false }, ...state.todos],
    })),

  toggleTodo: (id) =>
    set((state) => ({
      todos: state.todos.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      ),
    })),

  removeTodo: (id) =>
    set((state) => ({
      todos: state.todos.filter((t) => t.id !== id),
    })),

  // 👇 NEW EDIT FUNCTION
  editTodo: (id, newText) =>
    set((state) => ({
      todos: state.todos.map((t) =>
        t.id === id ? { ...t, text: newText } : t
      ),
    })),
}));
