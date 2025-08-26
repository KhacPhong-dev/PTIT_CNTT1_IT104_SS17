import React, { useState, useEffect } from "react";
import TodoItem from "./TodoItem";
import "./B9.css";

interface Task {
  id: number;
  name: string;
  completed: boolean;
}

export default function B9() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [taskName, setTaskName] = useState("");
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState<Task | null>(null);

  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) setTasks(JSON.parse(savedTasks));
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = () => {
    if (!taskName.trim()) {
      setError("Tên công việc không được để trống");
      return;
    }
    if (tasks.some((t) => t.name.toLowerCase() === taskName.toLowerCase())) {
      setError("Tên công việc không được trùng");
      return;
    }
    const newTask: Task = {
      id: Date.now(),
      name: taskName,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setTaskName("");
    setError("");
  };

  const handleDeleteTask = (task: Task) => {
    setConfirmDelete(task);
  };

  const confirmDeleteTask = () => {
    if (confirmDelete) {
      setTasks(tasks.filter((t) => t.id !== confirmDelete.id));
      setConfirmDelete(null);
    }
  };

  const cancelDelete = () => {
    setConfirmDelete(null);
  };

  const toggleComplete = (id: number) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  return (
    <div className="todo-container">
      <h2>Danh sách công việc</h2>
      <div className="input-group">
        <input
          type="text"
          placeholder="Nhập tên công việc"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />
        <button onClick={handleAddTask}>Thêm</button>
      </div>
      {error && <p className="error">{error}</p>}
      <ul>
        {tasks.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
            toggleComplete={toggleComplete}
            deleteTask={handleDeleteTask}
          />
        ))}
      </ul>
      <p>
        Công việc đã hoàn thành:{" "}
        <b>{tasks.filter((t) => t.completed).length} / {tasks.length}</b>
      </p>

      {confirmDelete && (
        <div className="modal">
          <div className="modal-content">
            <h3>Xác nhận</h3>
            <p>Bạn có xác nhận xóa công việc &lt;{confirmDelete.name}&gt; không?</p>
            <div className="modal-actions">
              <button onClick={cancelDelete}>Hủy</button>
              <button className="delete-btn" onClick={confirmDeleteTask}>Đồng ý</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
