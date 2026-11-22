import { useRef, useState } from 'react'
import './Components.css'

const Card = (props) => {
  const [isOpen, setIsOpen] = useState(false);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--x', `${x}px`);
    cardRef.current.style.setProperty('--y', `${y}px`);
  };

  const hasTechStack = props.techStack && props.techStack.length > 0;

  return (
    <div 
      className="card-main" 
      ref={cardRef}
      onMouseMove={handleMouseMove}
    >
      <div className="image">
        <img src={props.logo} alt={`${props.name} snapshot`} />
      </div>

      <div className="details">
        <h2>{props.name}</h2>
        <h3>Created on: {props.date}</h3>
        <p className='description'>{props.desc}</p>
        <h5>{props.ver}</h5>

        {hasTechStack && (
          <div className="tech-stack-section">
            <button
              type="button"
              className={`tech-dropdown-toggle ${isOpen ? 'active' : ''}`}
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              title={isOpen ? 'Collapse Tech Stack' : 'Expand Tech Stack'}
            >
              <div className="tech-toggle-left">
                <span className="tech-toggle-title">Tech Stack</span>
                <span className="tech-counter">{props.techStack.length}</span>
              </div>
              <span className={`tech-dropdown-arrow ${isOpen ? 'expanded' : ''}`}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </span>
            </button>

            <div className={`tech-collapse-body ${isOpen ? 'show' : ''}`}>
              <div className="tech-collapse-content">
                <div className="tech-tags-wrapper">
                  {props.techStack.map((tech, index) => (
                    <div className="tech-item-badge" key={index} title={tech.name}>
                      <img
                        src={tech.logo}
                        alt={`${tech.name} logo`}
                        className="tech-item-icon"
                        style={{
                          height:'10px',
                          width:'10px'
                        }}
                      />
                      <span className="tech-item-name">{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className={props.link === 'NA' ? 'disabled-link' : 'link'}>
          {props.link === 'NA' ? (
            <a href="#projects" onClick={(e) => e.preventDefault()}>CURRENT PROJECT</a>
          ) : (
            <a href={props.link} target='_blank' rel="noopener noreferrer">VIEW PROJECT</a>
          )}
        </div>
      </div>
    </div>
  )
}

export default Card
