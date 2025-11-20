"use client";

import { useEffect, useMemo, useState } from "react";
import { Header } from "@/components/Header";
import { TodoInput } from "@/components/TodoInput";
import { TodoList } from "@/components/TodoList";
import { Footer } from "@/components/Footer";
import type { Todo } from "@/types/todo";
import { createTodo } from "@/types/todo";

const STORAGE_KEY = "next-demo/todos";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setTodos(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Unable to load todos from localStorage", error);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [isHydrated, todos]);

  const completedCount = useMemo(
    () => todos.filter((todo) => todo.completed).length,
    [todos],
  );

  const addTodo = (text: string) => {
    setTodos((previous) => [createTodo(text), ...previous]);
  };

  const toggleTodo = (id: string) => {
    setTodos((previous) =>
      previous.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed, updatedAt: new Date().toISOString() }
          : todo,
      ),
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((previous) => previous.filter((todo) => todo.id !== id));
  };

  const updateTodo = (id: string, text: string) => {
    setTodos((previous) =>
      previous.map((todo) =>
        todo.id === id ? { ...todo, text, updatedAt: new Date().toISOString() } : todo,
      ),
    );
  };

  return (
    <div className="bg-slate-50">
      <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-8 px-4 py-10 sm:px-8">
        <section className="space-y-6 rounded-[2rem] border border-slate-100 bg-white/90 p-6 shadow-xl backdrop-blur">
          <Header total={todos.length} completed={completedCount} />
          <TodoInput onAdd={addTodo} />
          <TodoList
            todos={todos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onUpdate={updateTodo}
          />
        </section>
        <Footer total={todos.length} completed={completedCount} />
      </main>
    </div>
  );
}
