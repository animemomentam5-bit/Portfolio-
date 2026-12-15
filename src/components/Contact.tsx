import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a
                href="mailto:raiyanishtiaqueevan@gmail.com"
                data-cursor="disable"
              >
                raiyanishtiaqueevan@gmail.com
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href="tel:+8801848309177" data-cursor="disable">
                01848309177
              </a>
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://g.page/r/Cd1QmgY60L7qEBI/review"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Google Business <MdArrowOutward />
            </a>
            <a
              href="https://www.facebook.com/share/1HYbBDvr8d/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Facebook <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Raiyan</span>
            </h2>
            <h5>
              <MdCopyright /> 2026 Raiyan Web Design Agency
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
