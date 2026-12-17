import ExperienceCard from '../components/ExperienceCard'
import { experiences } from '../data/experiences'
import './Pages.css'

const Experience = () => {
  return (
    <div className="experience-container">
      <div className="experience-header">
        <h1>Work Experience</h1>
        <p>Internships and hands-on industry experience building production applications.</p>
      </div>

      <div className="experience-timeline">
        {experiences.map((exp) => (
          <ExperienceCard key={exp.id} experience={exp} />

        ))}
      </div>

    </div>
  )
}

export default Experience
