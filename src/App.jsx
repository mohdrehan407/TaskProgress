import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import Taskform from './Components/Taskform'
import Tasklist from './Components/Tasklist'
import ProgressTracker from './Components/ProgressTracker'
import './App.css'



export default function App() {
 const[tasks, setTasks] = useState([]);

 useEffect( ()=> {
  localStorage.setItem('tasks', JSON.stringify(tasks))
 });

 const addTask = (task) => {
  setTasks([...tasks, task]);
 }

 const updateTask = (updatedTask, index) => {
   const newtasks = [...tasks];
   newtasks[index] = updatedTask;
   setTasks(newtasks);
 }

 const deleteTask = (index) => {
   setTasks(tasks.filter((_, i) => i != index))

 }

 const clearTasks = () => {
  setTasks([]);
 }

  return (
    <div>
      <h1>Task Progress</h1>
      <h4><i>The friendly task progress tracker</i></h4>
      <Taskform  addTask={addTask}/>
      <Tasklist tasks={tasks}
      updateTask={updateTask}
      deleteTask={deleteTask} />
      <ProgressTracker tasks={tasks} />

      {tasks.length > 0 && (<button onClick = {clearTasks} className='clear-btn'>Clear All Tasks</button>)}
    </div>
  )
}

