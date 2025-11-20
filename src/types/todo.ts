export type Todo = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
};

export const createTodo = (text: string): Todo => {
  const timestamp = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    text,
    completed: false,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
};



