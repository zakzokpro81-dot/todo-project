import "./ListContainer.css";
import { useEffect, useState } from "react";
export function ListContainer() {

  const [isInputOn, setIsInputOn] = useState(false);
  const [inputValue, setInputValue] = useState("title");
  const [task, setTask] = useState([
    
  ]);

  function inputEdit() {
    isInputOn === true ? setIsInputOn(false) : setIsInputOn(true);
  }
  function inputChange({event}) {
    setInputValue(event.target.value);
  }
  function addTask(){

   setTask([{id:2,title:"task 2",body:"This is task 2"}])
  }
  useEffect(()=>{
     
  },[task])
  return (
    <div className="list-container" id="1" order="1" name="name" color="red">
      <ul>
        <li className="list-header">
          <div className="header-container">
            <div className="list-left">
              {isInputOn && (<input
                className={isInputOn ? "input-name-off" : "input-name-on"}
                onBlur={inputEdit}
                onChange={inputChange}
                value={inputValue}
              />)}
              
              {!isInputOn && (<label 
             style={{backgroundColor:"#f0f"}}
                onClick={inputEdit}
              > 
              {inputValue ?? "hello"} 
              </label>)}
            </div>
            <div className="list-right">
              <button className="list-menu-btn">⋯</button>
            </div>
          </div>
        </li>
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
       
        <li className="list-bottom">
          <button className="add-task-btn" onClick={addTask}>+add task</button>
        </li>
      </ul>
    </div>
  );
}
