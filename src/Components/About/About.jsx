import "./About.css"
import theme_patten from '../../assets/theme_pattern.svg'
import aboutimg from '../../assets/profile.jpg'

export function About() {
    return (
        <div id="about" className="about">
            <div className="about-title">
                <h1>About me</h1>
                <img src={theme_patten} alt="" />
            </div>

            <div className="about-section">
                <div className="about-left">
                    <img src={aboutimg} alt="" />
                </div>
                <div className="about-right">
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
                            Obcaecati odit omnis atque natus nesciunt consectetur architecto ea tenetur at
                            vero et enim error blanditiis sequi eveniet minus voluptatum molestias ratione quisquam,
                            animi doloremque dolor iure! Iste officiis blanditiis dignissimos tempora, eum unde, 
                            itaque aliquid nemo maxime consequuntur consequatur culpa accusantium?
                        </p>
                </div>
            </div>
            <div className="about-achivements">
                <div className="about-achivement">
                    {/* <h1>1+</h1> */}
                    <p>I'M A FRESHER</p>
                </div>
                {/* <hr /> */}
                <div className="about-achivement">
                    <h1>3+</h1>
                    <p>PROJECT COMPLETED</p>
                </div>
                {/* <hr /> */}
                {/* <div className="about-achivement">
                    <h1>15+</h1>
                    <p>HAPPY CLIENTS</p>
                </div> */}
            </div>
        </div>
    )
}