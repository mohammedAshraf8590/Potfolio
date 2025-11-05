import "./Skills.css"
import theme_patten from '../../assets/theme_pattern.svg'

export function Skills() {
    return (
        <div id="skills" className="skills">
            <div className="skills-title">
                <h1>Skills</h1>
                <img src={theme_patten} alt="" />
            </div>
            <div className="skill-type">
                <div className="skill">
                    <p>HTML & CSS</p> <hr style={{ width: '90%' }} /> <span style={{ fontSize: '12px' }}>90%</span>
                </div>
                <div className="skill">
                    <p>JavaScript</p> <hr style={{ width: '30%' }} /> <span style={{ fontSize: '12px' }}>30%</span>
                </div>
                <div className="skill">
                    <p>J-Query</p> <hr style={{ width: '30%' }} /> <span style={{ fontSize: '12px' }}>30%</span>
                </div>
                <div className="skill">
                    <p>Bootstrap</p> <hr style={{ width: '50%' }} /> <span style={{ fontSize: '12px' }}>60%</span>
                </div>
                <div className="skill">
                    <p>Responsive</p> <hr style={{ width: '30%' }} /> <span style={{ fontSize: '12px' }}>30%</span>
                </div>
                <div className="skill">
                    <p>Mongo DB</p> <hr style={{ width: '40%' }} /> <span style={{ fontSize: '12px' }}>40%</span>
                </div>
                <div className="skill">
                    <p>Node Js & Express Js</p> <hr style={{ width: '50%' }} /> <span style={{ fontSize: '12px' }}>50%</span>
                </div>
                <div className="skill">
                    <p>React Js</p> <hr style={{ width: '50%' }} /> <span style={{ fontSize: '12px' }}>50%</span>
                </div>
            </div>
        </div>
    )
}