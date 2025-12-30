import React from "react";
import "./Skills.css";

function Skills() {
  return (
    <section className="skills">
      <h2>My Skills</h2>

      <div className="container">

        <div className="card">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
            alt="JavaScript"
          />
          <p>JavaScript</p>
        </div>

        <div className="card">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
            alt="React"
          />
          <p>React</p>
        </div>

        <div className="card">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"
            alt="HTML"
          />
          <p>HTML</p>
        </div>

        <div className="card">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"
            alt="CSS"
          />
          <p>CSS</p>
        </div>

        <div className="card">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
            alt="Python"
          />
          <p>Python</p>
        </div>

        <div className="card">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg"
            alt="Machine Learning"
          />
          <p>Machine Learning</p>
        </div>

        <div className="card">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg"
            alt="Django"
          />
          <p>Django</p>
        </div>

      </div>
    </section>
  );
}

export default Skills;
