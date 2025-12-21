import { Header } from "../Header/Header";
import { ListContainer } from "../List/ListContainer.jsx";
import { useState } from "react";
import "./HomePage.css";
export function HomePage() {
  const [lists, setLists] = useState([]);

  const handleDeleteList = (id) => {
    setLists((prev) => prev.filter((list) => list.id !== id));
  };
  function addNewList() {
    setLists((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
      },
    ]);
  }

  return (
    <>
      <Header />

      <div className="home-page">
        <div className="lists-container">
          {lists.length > 0 &&
            lists.map((list) => (
              <ListContainer
                key={list.id}
                id={list.id}
                onDelete={handleDeleteList}
              />
            ))}
        </div>
        <div className="add-new-list" onClick={addNewList}>
          Add New List
        </div>
      </div>
    </>
  );
}
