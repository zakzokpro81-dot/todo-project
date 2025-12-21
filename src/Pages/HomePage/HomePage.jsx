import { Header } from "../Header/Header";
import {ListContainer} from "../List/ListContainer.jsx"
import { useState } from "react";
import './HomePage.css'
export function HomePage() {
  const [newList, setNewList] = useState([]);
  
   function addNewList() {
   const addNewList = [...newList,<ListContainer key={crypto.randomUUID()}
 
   />]
   setNewList(addNewList)

  }
  return (
    <>
      <Header />
     
      <div className="home-page">
     
      <div className="lists-container">     
         {newList}
      </div>
        <div className="add-new-list">
        <button onClick={addNewList}>add new list</button>
      </div>
      </div>
    </>
  );
}
