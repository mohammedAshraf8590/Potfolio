import { useState } from "react"
import "./Navbar.css"
import underline from "../../assets/nav_underline.svg"
import { Potfolio } from "../../Pages/Potfolio"
import AnchorLink from "react-anchor-link-smooth-scroll"


export function Navbar() {

    const [menu, setmenu] = useState("")

    return (
        <div className="nav-bar">
            <h1>Potfolio</h1>
            <ul className="nav-menu">
                <li><AnchorLink className="anchor-link" href="#home"> <p onClick={() => setmenu("home")}>Home</p> </AnchorLink> {menu === "home" ? <img src={underline} alt="" /> : ''}</li>
                <li><AnchorLink className="anchor-link" href="#about"> <p onClick={() => setmenu("about")}>About Me</p> </AnchorLink> {menu === "about" ? <img src={underline} alt="" /> : ''}</li>
                <li><AnchorLink className="anchor-link" href="#skills"><p onClick={() => setmenu("skills")}>Skills</p></AnchorLink> {menu === "skills" ? <img src={underline} alt=""/> : ''}</li>
                <li><AnchorLink className="anchor-link" href="#projects"> <p onClick={() => setmenu("projects")}>Projects</p> </AnchorLink> {menu === "projects" ? <img src={underline} alt="" /> : ''}</li>
                <li><AnchorLink className="anchor-link" href="#contact"> <p onClick={() => { setmenu("contact") }}>Contact</p> </AnchorLink> {menu === "contact" ? <img src={underline} alt="" /> : ''}</li>
            </ul>
            <AnchorLink className="anchor-link" href="#contact"> <div className="nav-connect"> Connect With Me </div> </AnchorLink>
        </div>
    )
}