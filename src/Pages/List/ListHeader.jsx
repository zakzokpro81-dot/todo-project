import { useState } from "react";
export function ListHeader({ tasks }) {
  const [isInputOn, setIsInputOn] = useState(false);
  const [inputValue, setInputValue] = useState("Title");

  function inputEdit() {
    setIsInputOn((prev) => !prev);
  }
  function inputChange(event) {
    let inputValue = event.target.value;
    if (!inputValue) {
      alert("Title is empty");
    } else {
      setInputValue(event.target.value);
    }
  }
  function deletList() {}
  const count = tasks.length || 0;
  return (
    <>
      <div className="header-container">
        <div>
          {isInputOn && (
            <input
              className="list-input-title"
              onBlur={inputEdit}
              onChange={inputChange}
              value={inputValue}
            ></input>
          )}
          {!isInputOn && <label onClick={inputEdit}>{inputValue}</label>}
        </div>
        <div className="list-right">
          <div className="counter">{count}</div>
          <div>
            <button className="list-menu-btn" onClick={deletList}>
              ⋯
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
