import { useState, useRef, useEffect } from "react";
export function InputTask({
  setTasks,
  tasks,
  setTitle,
  setArea,
  title,
  area,
  isInputOn,
  setIsInputOn,
}) {
  const [noTask, setNoTask] = useState("");

  const inputRef = useRef(null);
  useEffect(() => {
    if (isInputOn) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isInputOn]);

  function titleChange(event) {
    setTitle(event.target.value);
  }
  function areaChange(event) {
    setArea(event.target.value);
  }

  function taskConfirm() {
    if (title === "") {
      setNoTask("There are no Title");
    } else {
      const newTasks = [
        ...tasks,
        { id: crypto.randomUUID(), title: title, area: area },
      ];
      setTasks(newTasks);
      setTitle("");
      setArea("");
      setNoTask("");
      setIsInputOn((prev) => !prev);
    }
  }
  function cancelTask() {
    setIsInputOn((prev) => !prev);
    setTitle("");
    setArea("");
    setNoTask("");
  }
  return (
    <>
      <div>
        <input
          ref={inputRef}
          className="input-title"
          placeholder="Title"
          onChange={titleChange}
          value={title}
        ></input>
      </div>
      <div>
        <textarea
          className="input-desception"
          placeholder="Descreption"
          value={area}
          onChange={(e) => {
            areaChange;
            setArea(e.target.value);
            e.target.style.height = "auto";
            e.target.style.height = e.target.scrollHeight + "px";
          }}
        ></textarea>
      </div>
      <div className="noTaskTitle">{noTask}</div>
      <div className="confirm-cancel">
        <div className="confirm" onClick={taskConfirm}>
          Ok
        </div>
        <div> </div>
        <div className="cancel" onClick={cancelTask}>
          Cancel
        </div>
      </div>
    </>
  );
}
