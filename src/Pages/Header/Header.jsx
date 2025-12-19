import './header.css'
export function Header (){
    return(
        <>
                <div className="header">
      <div className="left-section">
        Project Alpha
      </div>

      <div className="middle-section">
        <input className="search-bar" type="text" placeholder="Search tasks" />

        <button className="search-button">
          <img className="search-icon" src="images/icons/search-icon.png" />
        </button>
      </div>

      <div className="right-section">
        <button>+ New Board</button>
       
      </div>
    </div>
        </>
    )
}