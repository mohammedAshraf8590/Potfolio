import { About } from "../Components/About/About"
import { Contact } from "../Components/Contact/Contact"
import { Footer } from "../Components/Footer/Footer"
import { Hero } from "../Components/Hero/Hero"
import { Navbar } from "../Components/Navbar/Navbar"
import { Projects } from "../Components/Project/Project"
import { Skills } from "../Components/Skill/Skills"
import "./potfolio.css"

export function Potfolio() {
    return (
        <div>
            <Navbar />
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Contact />
            <Footer />
        </div>
    )
}