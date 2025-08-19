// import { createSlice } from "@reduxjs/toolkit";

// const todoSlice = createSlice({
//   name: "todos",
//   initialState: [],
//   reducers: {
//     addTodo: (state, action) => {
//       state.push({ id: Date.now(), text: action.payload, completed: false });
//     },
//     toggleTodo: (state, action) => {
//       const todo = state.find((t) => t.id === action.payload);
//       if (todo) {
//         todo.completed = !todo.completed;
//       }
//     },
//     deleteTodo: (state, action) => {
//       return state.filter((t) => t.id !== action.payload);
//     },
//   },
// });

// export const { addTodo, toggleTodo, deleteTodo } = todoSlice.actions;
// export default todoSlice.reducer;


// src/features/todos/todoSlice.js


// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import axios from 'axios';

// const API_URL = "http://localhost:3001/api/todos"; // your backend

// // Async thunks
// export const fetchTodos = createAsyncThunk("todos/fetchTodos", async () => {
//   const response = await axios.get(API_URL);
//   return response.data;
// });

// export const addTodo = createAsyncThunk("todos/addTodo", async (title) => {
//   const response = await axios.post(API_URL, { title });
//   return response.data;
// });

// export const toggleTodo = createAsyncThunk("todos/toggleTodo", async (id) => {
//   const response = await axios.patch(`${API_URL}/${id}/toggle`);
//   return response.data;
// });

// export const deleteTodo = createAsyncThunk("todos/deleteTodo", async (id) => {
//   await axios.delete(`${API_URL}/${id}`);
//   return id;
// });

// // Slice
// const todoSlice = createSlice({
//   name: "todos",
//   initialState: {
//     items: [],
//     loading: false,
//     error: null,
//   },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       // Fetch
//       .addCase(fetchTodos.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(fetchTodos.fulfilled, (state, action) => {
//         state.loading = false;
//         state.items = action.payload;
//       })
//       .addCase(fetchTodos.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.error.message;
//       })

      // Add
//       .addCase(addTodo.fulfilled, (state, action) => {
//         state.items.push(action.payload);
//       })

//       // Toggle
//       .addCase(toggleTodo.fulfilled, (state, action) => {
//         const index = state.items.findIndex((t) => t._id === action.payload._id);
//         if (index !== -1) {
//           state.items[index] = action.payload;
//         }
//       })

//       // Delete
//       .addCase(deleteTodo.fulfilled, (state, action) => {
//         state.items = state.items.filter((t) => t._id !== action.payload);
//       });
//   },
// });

// export default todoSlice.reducer;


import {createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import axios from "axios";

const API_URL="http://localhost:3001/api/todos";


export const fetchTodos=createAsyncThunk("todos/fetchTodos", async()=>{
    const response=await axios.get(API_URL);
    return response.data;
});

export const addTodo=createAsyncThunk("todos/addTodo",async(text)=>{
    const response=await axios.post(API_URL,{text});
    return response.data;

})

export const toggleTodo=createAsyncThunk("todos/toggleTodo",async(id)=>{
    const response=await axios.patch(`${API_URL}/${id}/toggle`);
    return response.data;
})

export const deleteTodo=createAsyncThunk("todos/deleteTodo",async(id)=>{
    await axios.delete(`${API_URL}/${id}`);
    return id;
})

const todoSlice=createSlice({
    name:"todos",
    initialState:{
        items:[],
        loading:false,
        error:null,
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder
             .addCase(fetchTodos.pending,(state)=>{
                state.loading=true;
             })
             .addCase(fetchTodos.fulfilled,(state,action)=>{
                state.loading=false;
                state.items=action.payload;
             })
             .addCase(fetchTodos.rejected,(state,action)=>{
                state.loading=false;
                state.error=action.error.message;
             })

             .addCase(addTodo.fulfilled,(state,action)=>{
                state.items.push(action.payload);
             })

             .addCase(toggleTodo.fulfilled,(state,action)=>{
                const index=state.items.findIndex((t)=>t._id===action.payload._id);
                if(index!==-1){
                    state.items[index]=action.payload;
                }
             })

             .addCase(deleteTodo.fulfilled,(state,action)=>{
                state.items=state.items.filter((t)=>t._id!==action.payload);
             })
    }
})
export default todoSlice.reducer;