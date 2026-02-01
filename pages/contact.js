import Head from 'next/head';

export default function Contact() {
  return (
    <>
      <Head>
        <title>Contact - Portfolio</title>
        <meta name="description" content="Get in touch with me" />
        <meta name="og:title" content="Contact - Portfolio" />
        <meta name="og:description" content="Get in touch with me" />
      </Head>

      <div className="container" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
        <h1 style={{ marginBottom: '0.5rem' }}>Get In Touch</h1>
        <p style={{ fontSize: '1.1rem', color: '#7f8c8d', marginBottom: '3rem', maxWidth: '600px' }}>
          I'd love to hear from you! Whether you have a project in mind, a question, or just want
          to say hello, feel free to reach out.
        </p>

        <div style={{ maxWidth: '600px' }}>
          <section style={{ marginBottom: '3rem' }}>
            <h2>Contact Information</h2>

            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ color: '#3498db', marginBottom: '0.5rem' }}>Email</h3>
              <a
                href="mailto:your.email@example.com"
                style={{
                  fontSize: '1.1rem',
                  color: '#3498db',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }}
                onMouseOver={(e) => (e.target.style.color = '#2980b9')}
                onMouseOut={(e) => (e.target.style.color = '#3498db')}
              >
                your.email@example.com
              </a>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ color: '#3498db', marginBottom: '0.5rem' }}>Phone</h3>
              <a
                href="tel:+1234567890"
                style={{
                  fontSize: '1.1rem',
                  color: '#3498db',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }}
                onMouseOver={(e) => (e.target.style.color = '#2980b9')}
                onMouseOut={(e) => (e.target.style.color = '#3498db')}
              >
                +1 (234) 567-890
              </a>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ color: '#3498db', marginBottom: '0.5rem' }}>Location</h3>
              <p style={{ margin: 0, fontSize: '1.05rem' }}>City, Country</p>
            </div>
          </section>

          <section>
            <h2>Connect With Me</h2>
            <p style={{ marginBottom: '1.5rem' }}>
              You can also find me on these platforms:
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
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
                GitHub
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-block',
                  backgroundColor: '#0077b5',
                  color: 'white',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '4px',
                  textDecoration: 'none',
                  transition: 'background-color 0.3s ease',
                }}
                onMouseOver={(e) => (e.target.style.backgroundColor = '#005885')}
                onMouseOut={(e) => (e.target.style.backgroundColor = '#0077b5')}
              >
                LinkedIn
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-block',
                  backgroundColor: '#1da1f2',
                  color: 'white',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '4px',
                  textDecoration: 'none',
                  transition: 'background-color 0.3s ease',
                }}
                onMouseOver={(e) => (e.target.style.backgroundColor = '#1a91da')}
                onMouseOut={(e) => (e.target.style.backgroundColor = '#1da1f2')}
              >
                Twitter
              </a>
            </div>
          </section>

          <section style={{ marginTop: '3rem', backgroundColor: '#ecf0f1', padding: '1.5rem', borderRadius: '8px' }}>
            <h3>Quick Response</h3>
            <p style={{ margin: '0.5rem 0' }}>
              I aim to respond to all messages within 24 hours. For urgent matters, please call or
              email directly.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
