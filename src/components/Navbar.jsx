import { Link } from "react-router-dom"
import logo from '../assets/icons8-building-64.png'

function Navbar() {
    return(
        <nav className="nav-section">

            <div className="logo-section">
                <div className="logo">
                    <img src={logo} alt="Yetu Housing" />
                </div>
                <h1>Yetu Housing</h1>
            </div>

            <div className="menu-section">
                <Link to='/'>Home</Link>
                <Link to='/properties'>Residences</Link>
                <Link to='/agent'>Agents</Link>
                <Link to='/favourites'>Saved</Link>
                <Link to='/contact'>Enquire</Link>
            </div>

        </nav>
    )
}

export default Navbar;