import React from "react";

interface Task {
  id: number;
  name: string;
  completed: boolean;
}

interface Props {
  task: Task;
  toggleComplete: (id: number) => void;
  deleteTask: (task: Task) => void;
}

export default function TodoItem({ task, toggleComplete, deleteTask }: Props) {
  return (
    <li className="todo-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleComplete(task.id)}
      />
      <span className={task.completed ? "completed" : ""}>{task.name}</span>
      <button className="delete-btn" onClick={() => deleteTask(task)}>🗑</button>
    </li>
  );
}
