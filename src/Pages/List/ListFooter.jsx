import { useState } from "react";
import { InputTask } from "./InputTask";
export function ListFooter({
  setTasks,
  tasks,
  setTitle,
  setArea,
  title,
  area,
  isInputOn,
  setIsInputOn,
}) {
  //  const [isInputOn, setIsInputOn] = useState(false);

  function changeisInputOn() {
    setIsInputOn((prev) => !prev);
  }

  return (
    <>
      <div className="list-footer">
        {isInputOn && (
          <InputTask
            setTasks={setTasks}
            tasks={tasks}
            setTitle={setTitle}
            setArea={setArea}
            title={title}
            area={area}
            isInputOn={isInputOn}
            setIsInputOn={setIsInputOn}
            changeisInputOn={changeisInputOn}
          />
        )}
        {!isInputOn && (
          <div className="add-task-btn" onClick={changeisInputOn}>
            <div className="plus"> +</div>
            Add Task
          </div>
        )}
      </div>
    </>
  );
}
