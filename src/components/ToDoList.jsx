import React from "react";

const ToDoList = () => {
  const todos = ["js", "reacts", " Tailwindcss"];
  return (
    <div className="text-center">
      {todos.map((todo) => (
        <li>{todo}</li>
      ))}
    </div>
  );
};

export default ToDoList;
