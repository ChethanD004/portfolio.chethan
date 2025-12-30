import "./Home.css";

function Home() {
  const openResume = () => {
    window.open("/Resume_chethan.pdf", "_blank");
  };

  return (
    <section className="home">
      <div className="home-content">

        <div className="text">
          <h1>
            Hi, I'm <span>Chethan Kumar Reddy</span>
          </h1>
          <h2>Frontend / Web Developer</h2>

          <p>
            I design and develop modern, responsive web applications that deliver
            seamless user experiences. Focused on performance, accessibility, and
            clean, maintainable code.
          </p>

          <p>
            I love building real‑world apps with React, JavaScript, and modern web
            technologies that solve real problems.
          </p>

          <div className="home-button">
            <button
              className="primary-btn"
              onClick={() => window.open("https://github.com/ChethanD004", "_blank")}
            >
             🐙GitHub
            </button>
            <button className="second-btn" onClick={openResume}>
              📄Resume
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Home;
