import './ListBottom.css'
import { useState } from 'react'
export function ListBottom({setTasks,tasks}){
      const [title,setTitle]=useState("Title")
        const [area,setArea]= useState("Descreption")
    function titleChange(event){
        setTitle(event.target.value)
    }
    function areaChange(event){
        setArea(event.target.value)
    }
    function tasksChange(){
       const newTasks=[...tasks,{id:crypto.randomUUID(),title:title,area:area}]
       setTasks(newTasks)
       
    }

    return (
        <>
         <div className="list bottom">
            <div>
            <input placeholder='Title'
            onChange={titleChange}>
           
            </input>
            </div>
            <div>
            <textarea placeholder='Descreption'
            onChange={areaChange}>
               
            </textarea>
            </div>
            <div>
        <button className="add-task-btn"
        onClick={tasksChange}
       
        > + fffadd task</button>
        </div>
      </div>
        </>
    )
}