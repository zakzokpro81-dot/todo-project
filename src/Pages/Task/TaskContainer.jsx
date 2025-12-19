import {  useState,useEffect } from "react";
import "./TaskContainer.css";
export function TaskContainer({title,body }) {
  const [task, setTask] = useState([
    {id:1,title:"task 1",body:"This is task 1"},
   
  ]);



  useEffect(()=>{
   
 
  },[])
  return (
    <>
      {task.map((item) => {
          return(
          <li className="list-body" key={item.id}>
            <div className="task-item">
              <h4 className="task-title">{item.title}</h4>
              <p className="task-body">{item.body}</p>
            </div>
          </li>
          )
        })}
    </>
  );
}
