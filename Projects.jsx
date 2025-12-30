import "./Projects.css";
import winePDF from "../assets/Wine_Research.pdf";
import ecommercePDF from "../assets/E-commerce_Research.pdf";
import resumePDF from "../assets/Project_Research.pdf";
import portfolioPDF from "../assets/Portfolio_Research.pdf";

function Projects() {

  const openPDF = (pdfFile) => {
    window.open(pdfFile, "_blank");
  };

  return (
    <section className="projects">
      <div className="project-1">

        {/* Wine Quality Project */}
        <div className="project-card">
          <img
            src="https://pub.mdpi-res.com/beverages/beverages-11-00080/article_deploy/html/images/beverages-11-00080-ag.png?1748785407  "
            alt="Wine Quality Analysis"
          />
          <div className="project-overlay">
            <p>Wine Quality Analysis</p>
            <button onClick={() => openPDF(winePDF)}>Details</button>
          </div>
        </div>

        {/* Portfolio Project */}
        <div className="project-card">
         <img src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1200&q=80"
            alt="Portfolio Website"
          />
          <div className="project-overlay">
            <p>Portfolio Website</p>
            <button onClick={() => openPDF(portfolioPDF)}>Details</button>
          </div>
        </div>

        {/* Resume Analysis Project */}
        <div className="project-card">
          <img
            src="https://i.ytimg.com/vi/_lXOYUSbF5M/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDE6jw2NYBTz2US1VtXPKhblCOF0g"
            alt="Integrated Resume Analysis"
          />
          <div className="project-overlay">
            <p>Integrated Resume Analysis</p>
            <button onClick={() => openPDF(resumePDF)}>Details</button>
          </div>
        </div>

        {/* E-Commerce Project */}
        <div className="project-card">
          <img
            src="https://careertraining.online.colostate.edu/common/images/2/23557/Certified-E-Commerce-Specialist-935x572.jpg"
            alt="E-Commerce Website"
          />
          <div className="project-overlay">
            <p>E-Commerce Website</p>
            <button onClick={() => openPDF(ecommercePDF)}>Details</button>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Projects;
