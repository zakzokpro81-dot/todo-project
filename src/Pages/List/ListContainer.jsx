import { useState } from "react";
import { TaskContainer } from "./TaskContainer";
import { ListBottom } from "./ListBottom";
import "./ListContainer.css";
import { ListHeader } from "./ListHeader";

export function ListContainer() {
 
  
    const [tasks,setTasks]=useState([
   
    ])


  return (
    <div className="list-container">
      <ListHeader tasks={tasks}/>
      <TaskContainer tasks={tasks} />
      <ListBottom setTasks={setTasks} tasks={tasks}/>
    </div>
  );
}
