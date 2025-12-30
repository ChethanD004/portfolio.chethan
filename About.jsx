import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-text">
          <h2>About Me</h2>

          {/* Two-line About Me */}
          <p>
            I am <strong>Chethan Kumar Reddy</strong>, a passionate <strong>Web Developer</strong> focused on building modern, responsive, and user-friendly web applications.
          </p>
          <p>
            I specialize in <strong>React.js, JavaScript, HTML, and CSS</strong> and continuously learn new technologies to write clean, scalable, and maintainable code.
          </p>

          <div className="education">
            <h3>Education</h3>
            <ul>
              <li>
                <strong>Bachelor of Technology (B.Tech) – Computer Science (AI & ML)</strong>
                <br />
                Sathyabhama University  
                <br />
                CGPA: 8.7 | Graduation: June 2025
              </li>
              <li>
                <strong>Intermediate</strong>
                <br />
                NRI Arts & Science Junior College  
                <br />
                Percentage: 83% | Year: 2021
              </li>
              <li>
                <strong>Secondary School Education</strong>
                <br />
                Keshava Reddy High School  
                <br />
                CGPA: 9.7 | Year: 2019
              </li>
            </ul>
          </div>

          <div className="certifications">
            <h3>Certifications</h3>
            <ul>
              <li>Machine Learning Training Certificate – Corizo</li>
              <li>AWS Python Course – Accredited Certification</li>
              <li>Project Management Course – Heuristics Technology Solutions (HTS)</li>
            </ul>
          </div>
        </div>

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80"
            alt="Chethan Kumar Reddy"
          />
        </div>

      </div>
    </section>
  );
}

export default About;
