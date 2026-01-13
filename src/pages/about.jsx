import "../CSS/about.css";

export const About = () => {
  return (
    <section className="about">

      
      <div className="about-intro">
        <h3>
          Hello! I'm <span>Subhabrata Paul</span>, an engineering student passionate
          about technology and innovation. I enjoy working with{" "}
          <em>web development, system design, and problem solving</em> and love
          building impactful projects.
        </h3>
      </div>

     
      <div className="about-cards">
        <div className="about-card">
          <h2>What I Do</h2>
          <p>
            I build responsive web applications using React, JavaScript, and
            modern UI practices. I focus on clean code, performance, and great
            user experience.
          </p>
        </div>

        <div className="about-card">
          <h2>Skills</h2>
          <p>
            React, JavaScript, HTML, CSS, C++, Python, Git/GitHub, UI Design,
            and continuous learning mindset.
          </p>
        </div>
      </div>

      
      <div className="about-social">
        <a href="https://github.com/Subha12125" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/subha12125/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="mailto:subhabratapaul277@gmail.com">Email</a>
      </div>

    </section>
  );
};
