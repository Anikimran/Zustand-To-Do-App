"use client";

import { useTodoStore } from "@/Components/Store/todoStore";
import React, { useState } from "react";

export default function Home() {
  const { todos, addTodo, toggleTodo, removeTodo, editTodo } = useTodoStore();

  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text);
    setText("");
  };

  const startEdit = (todo: any) => {
    setEditingId(todo.id);
    setEditingText(todo.text);
  };

  const saveEdit = () => {
    if (!editingText.trim() || !editingId) return;
    editTodo(editingId, editingText);
    setEditingId(null);
    setEditingText("");
  };

  return (
    <div className="max-w-lg mx-auto p-6 shadow-lg p-8  mt-10 rounded">
      <h1 className="text-2xl font-bold mb-4 text-gray-700">
        Zustand To-Do App
      </h1>

      <form onSubmit={handleAdd} className="flex gap-2 mb-4">
        <input
          className="border p-2 rounded w-full"
          placeholder="Write your task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="border px-4 rounded text-green-500">Add</button>
      </form>

      <ul className="space-y-2">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="border p-3 rounded flex justify-between items-center"
          >
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
              />

              {editingId === todo.id ? (
                <input
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  className="border p-1 rounded"
                />
              ) : (
                <span className={todo.done ? "" : ""}>{todo.text}</span>
              )}
            </div>

            <div className="flex gap-2">
              {editingId === todo.id ? (
                <>
                  <button
                    onClick={saveEdit}
                    className="text-green-600 font-semibold"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="text-gray-500"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => startEdit(todo)}
                    className="text-blue-600 font-semibold"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => removeTodo(todo.id)}
                    className="text-red-500 font-semibold"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
