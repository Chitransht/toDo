import React, { useEffect, useState } from "react";
import "./todo.css";

const Todo = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editableIndex, setEditableIndex] = useState(null);
  const [editInput, setEditInput] = useState("");

  const handelAdd = () => {
    if (input.trim() !== "") {
      const newTodos = [...todos, input];
      setTodos(newTodos);
      setInput("");
      localStorage.setItem("todos", JSON.stringify(newTodos));
    }
  };

  const handleDelete = (todoToDelete) => {
    const newTodos = todos.filter((todo) => todo !== todoToDelete);
    setTodos(newTodos);
    localStorage.setItem("todos", JSON.stringify(newTodos));
  };
  const handelkeyAdd = (e) => {
    if (e.key === "Enter") {
      handelAdd();
    }
  };

  const editTodolist = (toDoToEdit, todoIndex) => {
    setEditInput(toDoToEdit);
    setEditableIndex(todoIndex);
  };

  useEffect(()=>{
    localStorage.getItem("todos") && setTodos(JSON.parse(localStorage.getItem("todos")))
  },[])

  return (
    <>
      <div className="todo">
        <input
          type="text"
          placeholder="Add todo"
          className="todoInput"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handelkeyAdd}
        />
        <button className="todoButton" onClick={handelAdd}>
          Add
        </button>
      </div>
      <div>
        {todos.map((todo, index) => {
          return (
            <div>
              {editableIndex === index ? (
                <div className="editSection">
                  <input
                    type="text"
                    className="todoInput"
                    value={editInput}
                    onChange={(e) => setEditInput(e.target.value)}
                  />
                  <button
                    className="todoButton"
                    onClick={() => {
                      const updatedTodos = [...todos];
                      updatedTodos[index] = editInput;
                      setTodos(updatedTodos);
                      localStorage.setItem("todos", JSON.stringify(updatedTodos));
                      setEditableIndex(null);
                      setEditInput("");
                    }}
                  >
                    Save
                  </button>
                  <button
                    className="todoButton"
                    onClick={() => {
                      setEditableIndex(null);
                      setEditInput("");
                    }}
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div key={index} className="todoItem">
                  <span className="todoList">{todo}</span>
                  <div>
                    <button
                      className="listButton"
                      onClick={() => handleDelete(todo)}
                    >
                      Delete
                    </button>
                    <button
                      className="listButton"
                      onClick={() => editTodolist(todo, index)}
                    >
                      Edit
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Todo;
