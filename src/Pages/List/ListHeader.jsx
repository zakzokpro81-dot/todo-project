import { useState,useRef,useEffect } from "react";
export function ListHeader({ tasks, onDelete, deletConfirm }) {
  const [isInputOn, setIsInputOn] = useState(false);
  const [inputValue, setInputValue] = useState("Title");
  const inputRef = useRef(null);

useEffect(() => {
  if (isInputOn) {
    inputRef.current.focus();
    inputRef.current.select();
 
  }
}, [isInputOn]);

  function inputEdit() {
    setIsInputOn((prev) => !prev);
    let testinputValue = inputValue;
    if (!testinputValue) {
      setInputValue("Empty Title");
    }
  }
  function inputChange(event) {
    setInputValue(event.target.value);
  }

  const count = tasks.length || 0;
  return (
    <>
      <div className="header-container">
        <div>
          {isInputOn && (
            <input
            ref={inputRef}
            type="text"
              className="list-input-title"
              onBlur={inputEdit}
              onChange={inputChange}
              value={inputValue}
            ></input>
          )}
          {!isInputOn && (
            <label  className="list-title" onClick={inputEdit}>
              {inputValue}
            </label>
          )}
        </div>
        <div className="list-options">
          <div className="counter">{count}</div>
          <div>
            <button className="list-menu-btn" onClick={deletConfirm}>
              ⋯
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
