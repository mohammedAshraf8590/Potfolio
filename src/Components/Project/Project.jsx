import './Project.css'
import theme_patten from '../../assets/theme_pattern.svg'
import mywork_data from '../../assets/mywork_data'

export function Projects(){
    return(
        <div id='projects' className="projects">
            <div className="project-title">
                <h1>My Projects</h1>
                <img src={theme_patten} alt="" />
            </div>
            <div className="project-container">
                {mywork_data.map((work, index)=>{
                    return <img key={index} src={work.w_img}/>
                })}
            </div>
            <div className="project-show">
                <p>Porject Add</p>
                <i class="bi bi-plus-square"></i>
            </div>
        </div>
    )
}