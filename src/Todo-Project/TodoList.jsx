import React, { useState } from "react";
import { Search, ChevronDown } from "lucide-react";

export default function TodoList() {
  const [todos, setTodos] = useState([
    
  ]);

  const [searchTerm, setSearchTerm] = useState("  ");

const filtertodos = todos.filter((todo) =>
  todo.text.toLowerCase().includes(searchTerm.toLowerCase())
);

 const [newTodo, setNewTodo] = useState("");


const Addtodo = () => {
  console.log("Addtodo function called", newTodo);
  if (newTodo.trim() !== "") {
    const newTodoItem = { id: Date.now(), text: newTodo, completed: false };
    setTodos([...todos, newTodoItem]);
    setNewTodo("   ");
  }};

console.log(filtertodos );
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };



  const DeleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !==   id));
    console.log("DeleteTodo function called", id);
    
  }


  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-800 text-center mb-8">
          TODO LIST
        </h1>

        {/* Search + Filter */}
        <div className="flex gap-3 flex-col mb-6 relative">
          <div className="flex gap-3 mb-6 relative">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search note..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white border 
              border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-700 placeholder-gray-400"
              />
            </div>

            <div className="relative">
              <select className="appearance-none bg-purple-600 text-white font-medium px-6 py-3 rounded-lg pr-10 cursor-pointer focus:outline-none hover:bg-purple-700">
                <option>do</option>
                <option>doing</option>
                <option>done</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white pointer-events-none" />
            </div>
          </div>
          <div className="  text-gray-400 ">
            <input
              type="text"
              placeholder=" add todo..."
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border 
                        border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-700 placeholder-gray-400"
            />
            <button
              onClick={Addtodo} //how to go to addtodo function
              className="absolute right-2 top-1/2 mt-0.5 -translate-y-1/2 bg-purple-600 justify-center text-center text-white px-4 py-2 rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              Add Todo
            </button>
          </div>
       
        </div>

        {/* Todo Items */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100">
          {filtertodos.map((todo) => (
            <div
              key={todo.id}
              className={`flex items-center gap-4 px-6 py-4 border-b border-gray-100 last:border-b-0 ${
                todo.completed ? "opacity-60" : ""
              }`}
            >
              <label className="flex items-center gap-4 cursor-pointer flex-1">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="w-5 h-5 rounded border-gray-300 text-purple-600 focus:ring-purple-500 focus:ring-2"
                />
                <span
                  className={`text-lg ${
                    todo.completed
                      ? "text-gray-500 line-through"
                      : "text-gray-800"
                  }`}
                >
                  <button
                    onClick={() => DeleteTodo(todo.id)} 
                    className="ml-4 text-red-500 hover:text-red-700 focus:outline-none"
                  >
                    Delete
                  </button> 
                  {todo.text }
                  
                </span>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

}
