import React from 'react'
import {createSlice,nanoid}  from '@reduxjs/toolkit'

let savedTask = []
try {
    const data = localStorage.getItem('todo')
    if(data){
         savedTask  = JSON.parse(data)
    }
} catch (error) {
    savedTask = []
}

const initialState = {
    todos:savedTask
}

export const todoSlice = createSlice({
    name:'todo',
    initialState,
    reducers:{
        addTask:(state,action)=>{
            const todo = {
                id:nanoid(),
                text:action.payload,
                completed:false
            }
            state.todos.push(todo)
        },
        deleteTask:(state,action)=>{
            state.todos = state.todos.filter((todo)=>todo.id!==action.payload)
        },
        clearCompleted:(state)=>{
            state.todos = state.todos.filter((todo)=>todo.completed===false)
        },
        toggleTask:(state,action)=>{
            const todo = state.todos.find((todo)=>todo.id===action.payload)
            if(todo){
                todo.completed = !todo.completed
            }
        }
    }

})

export const {addTask,deleteTask,toggleTask,clearCompleted} = todoSlice.actions
export default todoSlice.reducer