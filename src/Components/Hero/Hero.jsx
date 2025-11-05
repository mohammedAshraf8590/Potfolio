import "./Hero.css"
import profile from "../../assets/profile.jpg"
import AnchorLink from "react-anchor-link-smooth-scroll"

export function Hero() {
    return (
        <div id="home" className="hero">
            <img src={profile} alt="" />
            <h1><span>I'm Mohammed Ashraf,</span> Full<span>-</span>stack developer<span>.</span></h1>
            <p>I am a Fresher Full Stack Developer Lorem ipsum dolor sit amet consectetur,<br /> adipisicing elit. Dolores incidunt ipsam aperiam reiciendis necessitatibus fuga? </p>
            <div className="hero-action">
                <AnchorLink className="anchor-link" offset={50} href="#contact">
                <div className="connect-btn">  Connect With Me </div>
                </AnchorLink>
                <div className="hero-resume">My resume</div>
            </div>
        </div>
    )
}