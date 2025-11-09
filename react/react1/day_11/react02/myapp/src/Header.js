import './Header.css';


const headerStyle = {
    height: "100px",
    display: "flex",
    backgroundColor: "lightgray",
    justify 
}

const Header = () => {
    return(
        <div id ="header" style={headerStyle}>
            <img id="logo" src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon Logo"></img>
            <ul id ="nav-list">
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
            <li>Cart</li>
            </ul>
        </div>
        )
    }
    export default Header;