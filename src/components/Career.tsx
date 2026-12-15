import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&amp;</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Freelance Designer &amp; Developer</h4>
                <h5>Part-Time Freelance</h5>
              </div>
              <h3>2 YRS</h3>
            </div>
            <p>
              2 years of part-time freelance experience working with business
              owners and individuals, designing and developing modern websites
              to improve their online presence.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>CEO &amp; Founder</h4>
                <h5>Raiyan Web Design Agency</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Founder of Raiyan Web Design Agency, providing modern website
              design and development solutions for businesses and individuals.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
