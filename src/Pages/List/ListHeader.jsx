import "./ListHeader.css"
import { useState } from "react";
export function ListHeader ({tasks}){
      const [isInputOn, setIsInputOn] = useState(false );
  const [inputValue, setInputValue] = useState("title");

  function inputEdit() {
    isInputOn === true ? setIsInputOn(false) : setIsInputOn(true);
  }
  function inputChange(event) {
    setInputValue(event.target.value);
  }
  const count= (tasks.length || 0)
    return(
        <>
        <div className="header-container">
        <div className="list-left">
          {isInputOn && ( <input onBlur={inputEdit} onChange={inputChange} />)}
          {!isInputOn && ( <label onClick={inputEdit}>{inputValue}</label>)}
        </div>
        <div className="list-right">
          <div className="counter">{count}</div>
          <button className="list-menu-btn">⋯</button>
        </div>
      </div>
        </>
    )
}