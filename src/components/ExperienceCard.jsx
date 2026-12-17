import './Components.css'

const ExperienceCard = ({ experience }) => {
  const { role, type, company, location, duration, highlights, techStack } = experience;

  return (
    <article className="exp-card">
      <div className="exp-card-header">
        <div className="exp-title-group">
          <div className="exp-role-row">
            <h2>{role}</h2>
            {type && <span className="exp-type-badge">{type}</span>}
          </div>
          <p className="exp-company">
            {company}
            {location ? ` · ${location}` : ''}
          </p>
        </div>

        <span className="exp-duration">{duration}</span>
      </div>

      {highlights && highlights.length > 0 && (
        <ul className="exp-highlights">
          {highlights.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      )}

      {techStack && techStack.length > 0 && (
        <div className="exp-tech-section">
          <span className="exp-tech-label">Technologies Used</span>
          <div className="tech-tags-wrapper">
            {techStack.map((tech, index) => (
              <div className="tech-item-badge" key={index} title={tech.name}>
                <img
                  src={tech.logo}
                  alt={`${tech.name} logo`}
                  className="tech-item-icon"
                />
                <span className="tech-item-name">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  )
}

export default ExperienceCard
