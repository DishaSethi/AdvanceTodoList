// import { useState, useEffect } from 'react'
// import axios from 'axios'
// import './App.css'

// function App() {
//   const [todos, setTodos] = useState([])
//   const [task, setTask] = useState('')

//   // Fetch todos when component mounts
//   useEffect(() => {
//     fetchTodos()
//   }, [])

//   // Get all todos
//   const fetchTodos = async () => {
//     try {
//       const response = await axios.get('http://localhost:3001/api/todos')
//       setTodos(response.data)
//     } catch (error) {
//       console.error('Error fetching todos:', error)
//     }
//   }

//   // Add new todo
//   const addTodo = async (e) => {
//     e.preventDefault()
//     if (!task.trim()) return

//     try {
//       const response = await axios.post('http://localhost:3001/api/todos', {
//         text: task
//       })
//       setTodos([...todos, response.data])
//       setTask('')
//     } catch (error) {
//       console.error('Error adding todo:', error)
//     }
//   }

//   // Delete todo
//   const deleteTodo = async (id) => {
//     try {
//       await axios.delete(`http://localhost:3001/api/todos/${id}`)
//       setTodos(todos.filter(todo => todo._id !== id))
//     } catch (error) {
//       console.error('Error deleting todo:', error)
//     }
//   }

//   // Toggle todo completion
//   const toggleComplete = async (id,completed) => {
//     try {
//       const response = await axios.patch(`http://localhost:3001/api/todos/${id}/toggle` )
//       completed:!completed
//       setTodos(todos.map(todo => 
//         todo._id === id ? response.data : todo
//       ))
//     } catch (error) {
//       console.error('Error updating todo:', error)
//     }
//   }

//   return (
//     <div className="app">
//       <h1>Todo List</h1>
      
//       <form onSubmit={addTodo}>
//         <input
//           type="text"
//           value={task}
//           onChange={(e) => setTask(e.target.value)}
//           placeholder="Add a new task..."
//         />
//         <button type="submit">Add</button>
//       </form>

//       <ul className="todo-list">
//         {todos.map((todo) => (
//           <li key={todo._id} className={todo.completed ? 'completed' : ''}>
//             <input
//               type="checkbox"
//               checked={todo.completed}
//               onChange={() => toggleComplete(todo._id,todo.completed)}
//             />
//             <span>{todo.text}</span>
//             <button onClick={() => deleteTodo(todo._id)}>Delete</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   )
// }

// export default App


// src/App.jsx
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTodos, addTodo, toggleTodo, deleteTodo } from "./features/todoSlice";
import './App.css';

function App() {
  const dispatch = useDispatch();
  const { items: todos, loading, error } = useSelector((state) => state.todos);
  const [task, setTask] = useState("");

  // Fetch todos when component mounts
  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  // Add new todo
  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    dispatch(addTodo(task)); // we just send the task string
    setTask("");
  };

  return (
    <div className="app">
      <h1>Todo List</h1>

      <form onSubmit={handleAddTodo}>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Add a new task..."
        />
        <button type="submit">Add</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo._id} className={todo.completed ? "completed" : ""}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => dispatch(toggleTodo(todo._id))}
            />
            <span>{todo.text}</span>
            <button onClick={() => dispatch(deleteTodo(todo._id))}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;







// import React, {useState,useEffect} from 'react';
// import {useDispatch, useSelector} from 'react-redux';
// import { fetchTodos,addTodo,toggleTodo,deleteTodo } from './features/todoSlice';

// function App(){
//   const dispatch=useDispatch();
//   const {items, loading, error}=useSelector((state)=> state.todos);
//   const [text,setText]=useState('');

//   useEffect(()=>{
//     dispatch(fetchTodos());
//   },[dispatch]);

//   const handleAdd=()=>{
//     if(text.trim()!==''){
//       dispatch(addTodo(text));
//       setText('');
//     }
//   };

//   return(
//     <div>
//       <h1>Todo List </h1>
//       <input type="text" onChange={(e)=> setText(e.target.value)} />
//       <button onClick={handleAdd}>Add</button>

//       {loading && <p>Loading...</p>}
//       {error && <p style={{color:"red"}}>{error}</p>}

//       <ul className='todo-list'>
//         {items.map((todo)=> (
//           <li key={todo._id}>
//             <span 
//            } 
//             onClick={()=> dispatch(toggleTodo(todo._id))}>
//               {todo.text}
//               </span> 
//               <button onClick={()=> dispatch(deleteTodo(todo._id))}>❌</button>

//           </li>
//         ))
//          }
//       </ul>
//     </div>
//   );
// }
// export default App;