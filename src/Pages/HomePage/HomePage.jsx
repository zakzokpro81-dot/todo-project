import { Header } from "../Header/Header";
import { ListContainer } from "../List/ListContainer.jsx";
import { useState } from "react";
import "./HomePage.css";
export function HomePage() {
  const [lists, setLists] = useState([]);

  function addNewList() {
    const addNewList = [
      ...newList,
      <ListContainer key={crypto.randomUUID()} />,
    ];
    setNewList(addNewList);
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
