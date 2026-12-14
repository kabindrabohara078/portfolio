import Card from '../components/Card'
import './Pages.css'

const Project = () => {
  const projects = [
    {
      id: '5',
      project_name: 'Real-Sum',
      project_date: '29-08-2026',
      project_logo: '/real-sum.png',
      project_desc: 'A real world scenario oriented problem solving platform.',
      project_version: 'v1.0.0',
      project_link: 'https://real-sum-ui.vercel.app/',
      tech_stack: [
        { name: 'FastAPI', logo: '/skills/fastapi-svgrepo-com.svg' },
        { name: 'React', logo: '/skills/reactjs-svgrepo-com.svg' },
        { name: 'Tailwind CSS', logo: '/skills/tailwindcss-svgrepo-com.svg' }
      ]
    },
    {
      id: '4',
      project_name: 'Statics',
      project_date: '20-06-2026',
      project_logo: '/statics-logo.png',
      project_desc: 'A social media application which connects people based on interests of one another.',
      project_version: 'v0.0.5',
      project_link: 'https://static-ui-kappa.vercel.app/',
      tech_stack: [
        { name: 'React', logo: '/skills/reactjs-svgrepo-com.svg' },
        { name: 'Spring Boot', logo: '/skills/spring-boot-svgrepo-com.svg' },
        { name: 'PostgreSQL', logo: '/skills/postgresql-svgrepo-com.svg' },
        { name: 'Redis', logo: '/skills/redis-svgrepo-com.svg' }
      ]
    },
    {
      id: '3',
      project_name: 'EchoGraph',
      project_date: '07-06-2026',
      project_logo: '/echograph.png',
      project_desc: 'An AI semantic memory system built on React, allowing cognitive contextual storage, embedding search, and API queries.',
      project_version: 'v0.0.5',
      project_link: 'https://echograph-frontend.vercel.app/',
      tech_stack: [
        { name: 'FastAPI', logo: '/skills/fastapi-svgrepo-com.svg' },
        { name: 'PostgreSQL', logo: '/skills/postgresql-svgrepo-com.svg' },
        { name: 'Sentence Transformer', logo: '/skills/sentence-transformers.svg' },
        { name: 'React', logo: '/skills/reactjs-svgrepo-com.svg' },
        { name: 'Tailwind CSS', logo: '/skills/tailwindcss-svgrepo-com.svg' }
      ]
    },
    {
      id: '2',
      project_name: 'Personal Portfolio',
      project_date: '22-05-2026',
      project_logo: '/portfolio-logo.jpeg',
      project_desc: 'A portfolio showing skills, resume, experience and more. Built with React and love.',
      project_version: 'v1.0.0',
      project_link: 'NA',
      tech_stack: [
        { name: 'HTML5', logo: '/skills/language-html5-svgrepo-com.svg' },
        { name: 'CSS3', logo: '/skills/language-css3-svgrepo-com.svg' },
        { name: 'JavaScript', logo: '/skills/language-javascript-svgrepo-com.svg' },
        { name: 'React', logo: '/skills/reactjs-svgrepo-com.svg' },
        { name: 'Tailwind CSS', logo: '/skills/tailwindcss-svgrepo-com.svg' }
      ]
    },
    {
      id: '1',
      project_name: 'Basic Todo App',
      project_date: '15-05-2026',
      project_logo: '/just_do.png',
      project_desc: 'A clean and simple task manager. Add, complete, filter, and persist your daily todo items seamlessly.',
      project_version: 'v1.0.0',
      project_link: 'https://just-do-jet.vercel.app/',
      tech_stack: [
        { name: 'HTML5', logo: '/skills/language-html5-svgrepo-com.svg' },
        { name: 'CSS3', logo: '/skills/language-css3-svgrepo-com.svg' },
        { name: 'JavaScript', logo: '/skills/language-javascript-svgrepo-com.svg' },
        { name: 'Python', logo: '/skills/language-python-svgrepo-com.svg' },
        { name: 'FastAPI', logo: '/skills/fastapi-svgrepo-com.svg' }
      ]
    },
    {
      id: '0',
      project_name: 'Basic Text Game',
      project_date: '08-05-2026',
      project_logo: '/basic-text-game-app-logo.jpeg',
      project_desc: 'My first small project. A simple text modifier tool executing string operations such as reversal, casing changes, size variations, and count analysis.',
      project_version: 'v1.0.0',
      project_link: 'https://text-game-app.onrender.com/',
      tech_stack: [
        { name: 'HTML5', logo: '/skills/language-html5-svgrepo-com.svg' },
        { name: 'CSS3', logo: '/skills/language-css3-svgrepo-com.svg' },
        { name: 'JavaScript', logo: '/skills/language-javascript-svgrepo-com.svg' }
      ]
    }
  ]

  return (
    <div className="projects-container">
      <div className="projects-header">
        <h1>My Projects</h1>
        <p>A selection of application and database engineering projects I have built.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <Card
            key={project.id}
            id={project.id}
            name={project.project_name}
            date={project.project_date}
            logo={project.project_logo}
            desc={project.project_desc}
            ver={project.project_version}
            link={project.project_link}
            techStack={project.tech_stack}
          />
        ))}
      </div>
    </div>
  )
}

export default Project
