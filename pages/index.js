import Head from 'next/head';
import Image from 'next/image';

export default function Home() {
  return (
    <>
      <Head>
        <title>Home - Portfolio</title>
        <meta name="description" content="Welcome to my portfolio" />
        <meta name="og:title" content="Home - Portfolio" />
        <meta name="og:description" content="Welcome to my portfolio" />
      </Head>

      <div className="container" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ marginBottom: '2rem' }}>
            <Image
              src="/profile.png"
              alt="Profile Picture"
              width={200}
              height={200}
              style={{
                borderRadius: '50%',
                border: '4px solid #3498db',
                objectFit: 'cover',
              }}
            />
          </div>

          <h1 style={{ marginBottom: '1rem' }}>Welcome to My Portfolio</h1>

          <p style={{ fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
            Hi! I'm a passionate developer with expertise in web development, UI/UX design, and
            modern technologies. I love creating beautiful and functional digital experiences.
          </p>

          <div style={{ marginTop: '2rem' }}>
            <a
              href="/about"
              style={{
                display: 'inline-block',
                backgroundColor: '#3498db',
                color: 'white',
                padding: '0.75rem 1.5rem',
                borderRadius: '4px',
                textDecoration: 'none',
                transition: 'background-color 0.3s ease',
                marginRight: '1rem',
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = '#2980b9')}
              onMouseOut={(e) => (e.target.style.backgroundColor = '#3498db')}
            >
              Learn More About Me
            </a>
            <a
              href="/projects"
              style={{
                display: 'inline-block',
                backgroundColor: '#2c3e50',
                color: 'white',
                padding: '0.75rem 1.5rem',
                borderRadius: '4px',
                textDecoration: 'none',
                transition: 'background-color 0.3s ease',
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = '#1a252f')}
              onMouseOut={(e) => (e.target.style.backgroundColor = '#2c3e50')}
            >
              View My Projects
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
