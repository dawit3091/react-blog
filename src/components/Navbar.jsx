import { NavLink } from "react-router";

function Navbar(){
    return(
        <nav className="navbar">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/new">New Post</NavLink>
            <NavLink to="/about">About</NavLink>
        </nav>
    )
}

export default Navbar;