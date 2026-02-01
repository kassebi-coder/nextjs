import Head from 'next/head';

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-featured e-commerce platform built with React and Node.js with payment integration and user authentication.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      link: '#',
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates, team features, and customizable workflows.',
      technologies: ['Next.js', 'Firebase', 'Tailwind CSS'],
      link: '#',
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'A responsive weather application that displays current weather, forecasts, and historical data with beautiful visualizations.',
      technologies: ['React', 'TypeScript', 'API Integration', 'Chart.js'],
      link: '#',
    },
    {
      id: 4,
      title: 'Content Management System',
      description: 'A headless CMS platform for managing digital content with version control, multi-language support, and advanced publishing options.',
      technologies: ['Next.js', 'GraphQL', 'PostgreSQL'],
      link: '#',
    },
    {
      id: 5,
      title: 'Social Media Analytics',
      description: 'Analytics dashboard for tracking social media metrics across multiple platforms with data visualization and insights.',
      technologies: ['React', 'D3.js', 'Python', 'AWS'],
      link: '#',
    },
    {
      id: 6,
      title: 'Portfolio Website',
      description: 'This responsive portfolio website showcasing projects and skills, optimized for performance and SEO.',
      technologies: ['Next.js', 'CSS', 'Vercel'],
      link: '#',
    },
  ];

  return (
    <>
      <Head>
        <title>Projects - Portfolio</title>
        <meta name="description" content="View my portfolio projects" />
        <meta name="og:title" content="Projects - Portfolio" />
        <meta name="og:description" content="View my portfolio projects" />
      </Head>

      <div className="container" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
        <h1 style={{ marginBottom: '0.5rem' }}>My Projects</h1>
        <p style={{ fontSize: '1.1rem', color: '#7f8c8d', marginBottom: '3rem' }}>
          Here are some of my recent projects that showcase my skills and expertise.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
            gap: '2rem',
          }}
        >
          {projects.map((project) => (
            <div
              key={project.id}
              style={{
                backgroundColor: 'white',
                borderRadius: '8px',
                padding: '1.5rem',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                cursor: 'pointer',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.15)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
              }}
            >
              <h3 style={{ color: '#2c3e50', marginBottom: '0.75rem' }}>{project.title}</h3>
              <p style={{ marginBottom: '1rem', color: '#555', lineHeight: '1.6' }}>
                {project.description}
              </p>

              <div style={{ marginBottom: '1rem' }}>
                <h4 style={{ fontSize: '0.9rem', color: '#7f8c8d', marginBottom: '0.5rem' }}>
                  Technologies:
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      style={{
                        backgroundColor: '#ecf0f1',
                        color: '#2c3e50',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '20px',
                        fontSize: '0.85rem',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={project.link}
                style={{
                  color: '#3498db',
                  textDecoration: 'none',
                  fontWeight: '500',
                  transition: 'color 0.3s ease',
                }}
                onMouseOver={(e) => (e.target.style.color = '#2980b9')}
                onMouseOut={(e) => (e.target.style.color = '#3498db')}
              >
                View Project →
              </a>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
