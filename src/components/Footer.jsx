import {
    FaFacebookF,
    FaInstagram,
    FaXTwitter,
    FaLinkedinIn,
} from "react-icons/fa6"
import { Link } from "react-router-dom"

function Footer(){
    return(
        <footer className="footer">
          <div className="footer-container">

            <div className="footer-box">
                <h2>Yetu Housing</h2>
                <p>
                    A curated collection of residences across Nairobi and beyond.
                    Quietly presented, personally guided. Excellence in real estate since 2010.
                </p>
            </div>

            <div className="footer-box">
                <h3>Explore</h3>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/properties">Residences</Link></li>
                    <li><Link to="/agent">Our Agents</Link></li>
                    <li><Link to="/favourites">Saved</Link></li>
                </ul>
            </div>

            <div className="footer-box">
                <h3>Contact</h3>
                <p>123 Real Estate KE</p>
                <p>Nairobi, Kenya</p>
                <p>+254 712 345 678</p>
                <p>info@yetuhousing.co.ke</p>
            </div>

            <div className="footer-box">
                <h3>Follow</h3>
                <div className="social-icons">
                    <a href="#" aria-label="Facebook"><FaFacebookF /></a>
                    <a href="#" aria-label="Instagram"><FaInstagram /></a>
                    <a href="#" aria-label="X"><FaXTwitter /></a>
                    <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
                </div>
            </div>
         </div>

         <div className="footer-bottom">
            <span>© 2026 Yetu Housing Agency. All rights reserved.</span>
            <span>Curated residences · Nairobi, Kenya</span>
         </div>
        </footer>
    )
}

export default Footer