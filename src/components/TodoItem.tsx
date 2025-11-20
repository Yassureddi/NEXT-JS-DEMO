"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import type { Todo } from "@/types/todo";

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
};

export function TodoItem({ todo, onToggle, onDelete, onUpdate }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) {
      setDraft(todo.text);
      setIsEditing(false);
      return;
    }
    onUpdate(todo.id, trimmed);
    setDraft(trimmed);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraft(todo.text);
    setIsEditing(false);
  };

  return (
    <li className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 shadow-sm transition hover:border-blue-200">
      <input
        id={`todo-checkbox-${todo.id}`}
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="h-5 w-5 rounded border border-slate-300 text-blue-600 focus:ring-blue-400"
        aria-label={
          todo.completed ? `Mark "${todo.text}" as incomplete` : `Mark "${todo.text}" as complete`
        }
      />
      <div className="flex flex-1 flex-col gap-1">
        {isEditing ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row">
            <label htmlFor={`todo-edit-${todo.id}`} className="sr-only">
              Edit todo text
            </label>
            <input
              id={`todo-edit-${todo.id}`}
              ref={inputRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-200"
              >
                Save
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-600 transition hover:border-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-200"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <>
            <p
              className={`text-base text-slate-900 ${
                todo.completed ? "line-through decoration-2 decoration-blue-500 text-slate-400" : ""
              }`}
            >
              {todo.text}
            </p>
            <span className="text-xs uppercase tracking-wide text-slate-400">
              Added {new Date(todo.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
            </span>
          </>
        )}
      </div>
      {!isEditing && (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-600 transition hover:border-blue-300 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-200"
            aria-label={`Edit "${todo.text}"`}
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => onDelete(todo.id)}
            className="rounded-xl border border-transparent bg-rose-50 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-rose-600 transition hover:bg-rose-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-200"
            aria-label={`Delete "${todo.text}"`}
          >
            Delete
          </button>
        </div>
      )}
    </li>
  );
}

