import { useEffect, useState ,useRef,useLayoutEffect } from "react";
import "./TaskContainer.css";
export function TaskContainer({
  tasks,

  setTasks,
}) {
  const [isOn, setIsOn] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [taskUpdate, setTaskUpdate] = useState(false);
  const [tasiskDelete, setTasiskDelete] = useState(false);
  const [itemId, setItemId] = useState(null);
  const [newTitle, setNewTitle] = useState("");
  const [newArea, setNewArea] = useState("");
  const [noTask, setNoTask] = useState("");
  const [isCompleted, setIscompleted] = useState(false);


  function changeisCompleted() {
    setIscompleted((prev) => !prev);
  }

  function changetasiskDelete() {
    setTasiskDelete((prev) => !prev);
  }
  function optionList() {
    setIsOn((prev) => !prev);
  }
  function changeIsEdit() {
    setIsEdit((prev) => !prev);
  }
  function changeTaskUpdate() {
    setTaskUpdate((prev) => !prev);
  }

  function taskDelete(id) {
    const newTasks = tasks.filter((task) => task.id !== id);
    setTasks(newTasks);
  }

  function detectId(id) {
    setItemId(id);
  }
  function titleChange(event) {
    setNewTitle(event.target.value);
  }
  function areaChange(event) {
    setNewArea(event.target.value);
  }

  function changeTitleArea() {
    if (newTitle.trim() === "") {
      setNoTask("There are no Title");
      return;
    }

    const newTasks = tasks.map((task) => {
      if (task.id === itemId) {
        return {
          ...task,
          title: newTitle,
          area: newArea,
        };
      }
      return task;
    });
    setTasks(newTasks);
    setTaskUpdate((prev) => !prev);
  }

  function cancelTask() {
    setIsEdit((prev) => !prev);

    setNoTask("");
    setTaskUpdate((prev) => !prev);
  }

  return (
    <>
      {tasks.map((task) => {
        return (
          <div 
           
             key={task.id}
            className="list-middel"
             >
            
            {
              <>
                <div className="task-header">
                  <div>{task.title}</div>
                  <div
                    className="edit-task-option"
                    onClick={() => {
                      optionList(), detectId(task.id);
                    }}
                  >
                    ...
                  </div>
                  {task.id === itemId && isOn === true && (
                    <div className="task-options-menu">
                      <div
                        onClick={() => {
                          setNewTitle(task.title);
                          setNewArea(task.area);
                          changeTaskUpdate();
                          optionList();
                        }}
                      >
                        Edit
                      </div>
                      <div
                        onClick={() => {
                          changetasiskDelete();
                          optionList();
                        }}
                      >
                        Delete
                      </div>
                      <div
                        onClick={() => {
                          changeisCompleted();
                          optionList();
                        }}
                      >
                        Completed
                      </div>
                    </div>
                  )}
                </div>
                {task.id === itemId && isCompleted === true && (
                  <div className="complete-div">
                    <div className="complete-flag">✔</div>
                    <div className="task-area">Completed</div>
                  </div>
                )}
                {task.id === itemId && isCompleted === false && (
                  <div className="task-area">{task.area}</div>
                )}
                {task.id !== itemId && (
                  <div className="task-area">{task.area}</div>
                )}
              </>
            }

            {taskUpdate === true && task.id === itemId && (
              <div className="list-footer">
                <div>
                  <input
                    className="input-title"
                    placeholder="Title"
                    onChange={titleChange}
                    value={newTitle}
                  ></input>
                </div>
                <div>
                  <textarea
                    className="input-desception"
                    placeholder="Descreption"
                    value={newArea}
                    onChange={(e) => {
                      areaChange;
                      setNewArea(e.target.value);
                      e.target.style.height = "auto";
                      e.target.style.height = e.target.scrollHeight + "px";
                    }}
                  ></textarea>
                </div>
                <div className="noTaskTitle">{noTask}</div>
                <div className="confirm-cancel">
                  <div
                    className="confirm"
                    onClick={() => {
                      changeTitleArea();
                    }}
                  >
                    Ok
                  </div>
                  <div> </div>
                  <div className="cancel" onClick={cancelTask}>
                    Cancel
                  </div>
                </div>
              </div>
            )}

            {tasiskDelete === true && task.id === itemId && (
              <div className="list-footer">
                <div>
                  <div>Do you want delete this task? </div>
                </div>
                <div className="confirm-cancel">
                  <div
                    className="confirm"
                    onClick={() => {
                      taskDelete(task.id);
                      changetasiskDelete;
                    }}
                  >
                    Ok
                  </div>
                  <div> </div>
                  <div className="cancel" onClick={changetasiskDelete}>
                    Cancel
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </>
  );
}
