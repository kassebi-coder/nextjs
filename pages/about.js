import Head from 'next/head';

export default function About() {
  const skills = [
    'JavaScript / TypeScript',
    'React & Next.js',
    'HTML & CSS',
    'Node.js',
    'MongoDB & SQL',
    'Git & Version Control',
    'REST APIs',
    'UI/UX Design',
  ];

  return (
    <>
      <Head>
        <title>About - Portfolio</title>
        <meta name="description" content="Learn about me and my skills" />
        <meta name="og:title" content="About - Portfolio" />
        <meta name="og:description" content="Learn about me and my skills" />
      </Head>

      <div className="container" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
        <h1>About Me</h1>

        <section style={{ marginBottom: '3rem', maxWidth: '800px' }}>
          <h2>Background</h2>
          <p>
            I am a full-stack web developer with a passion for building elegant solutions to
            complex problems. With several years of experience in web development, I have worked
            on diverse projects ranging from small startups to large-scale applications.
          </p>
          <p>
            My journey in tech started with a curiosity about how websites work, which led me to
            learn programming and eventually pursue a career in web development. I'm constantly
            learning new technologies and best practices to stay current in this fast-paced
            industry.
          </p>
        </section>

        <section style={{ marginBottom: '3rem' }}>
          <h2>Skills</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem',
              maxWidth: '800px',
            }}
          >
            {skills.map((skill, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: '#ecf0f1',
                  padding: '1rem',
                  borderRadius: '8px',
                  border: '2px solid #3498db',
                  textAlign: 'center',
                  fontWeight: '500',
                }}
              >
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section style={{ maxWidth: '800px' }}>
          <h2>Experience</h2>
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#3498db' }}>Senior Developer</h3>
            <p style={{ margin: '0.5rem 0', color: '#7f8c8d', fontSize: '0.95rem' }}>
              Tech Company Inc. | 2022 - Present
            </p>
            <p>
              Led development of multiple web applications using React and Next.js. Mentored junior
              developers and contributed to architecture decisions.
            </p>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#3498db' }}>Full Stack Developer</h3>
            <p style={{ margin: '0.5rem 0', color: '#7f8c8d', fontSize: '0.95rem' }}>
              Digital Solutions Ltd. | 2020 - 2022
            </p>
            <p>
              Developed and maintained full-stack web applications. Implemented responsive designs
              and optimized performance.
            </p>
          </div>

          <div>
            <h3 style={{ color: '#3498db' }}>Junior Developer</h3>
            <p style={{ margin: '0.5rem 0', color: '#7f8c8d', fontSize: '0.95rem' }}>
              Web Startup Co. | 2019 - 2020
            </p>
            <p>
              Started my career building web applications with HTML, CSS, and JavaScript. Learned
              best practices and modern development tools.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
