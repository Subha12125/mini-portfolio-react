import "../CSS/home.css";
import profile from "../assets/img1.jpg";

export const Home = () => {
  return (
    <section className="home">
      <div className="home-container">

        <div className="home-text">
          <h1>Hi, I'm <span>Subhabrata</span></h1>
          <h2>Web Developer & Engineering Student</h2>

          <p>
            I build modern, responsive websites and web applications using
            React, JavaScript, and clean UI design.
          </p>

          <div className="home-buttons">
            <a href="#about" className="btn primary">About Me</a>
            <a href="#contact" className="btn outline">Contact</a>
          </div>
        </div>

        <div className="home-image">
          <img src={profile} alt="Profile" />
        </div>

      </div>
    </section>
  );
};
