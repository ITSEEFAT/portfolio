import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Machine Learning, Data Science</h4>
                <h5>Summer Analytics '25 – IIT Guwahati</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Completed a 6-week ML and data science program covering NDVI-based land cover classification and age prediction using health data. Achieved a completion certificate awarded to the top 10 percentile.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Research Work</h4>
                <h5>Brain Tumor Detection</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Conducted research on CNN- and U-Net-based models for MRI image analysis to accurately detect and segment brain tumors, enabling better clinical decision-making.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech Computer Science</h4>
                <h5>G.L Bajaj Institute of Technology</h5>
              </div>
              <h3>2022-26</h3>
            </div>
            <p>
              Undergoing comprehensive studies in Computer Science, with an intensive focus on AI-related projects and domains. Have developed a strong foundation in Data Structures, DBMS, Object-Oriented Programming, and advanced Artificial Intelligence techniques. Currently hold a CGPA of 8.43.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
