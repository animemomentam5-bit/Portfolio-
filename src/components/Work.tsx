import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Work = () => {
  useGSAP(() => {
  let translateX: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    const rectLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
    let padding: number =
      parseInt(window.getComputedStyle(box[0]).padding) / 2;
    translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
  }

  setTranslateX();

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${translateX}`, // Use actual scroll width
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

  // Clean up (optional, good practice)
  return () => {
    timeline.kill();
    ScrollTrigger.getById("work")?.kill();
  };
}, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {[
            {
              title: "Business & Company Website",
              category: "Raiyan Web Design Agency",
              tools: "Custom Website Design, Responsive Web Development",
            },
            {
              title: "Personal Portfolio Website",
              category: "Custom Design & Build",
              tools: "Modern UI Design, Responsive Layout, Interactive Motion",
            },
            {
              title: "High-Converting Landing Page",
              category: "Landing Page Design",
              tools: "Conversion-Focused Layout, Fast Performance, Mobile First",
            },
            {
              title: "Website Redesign & Upgrade",
              category: "Website Modernization",
              tools: "Visual Overhaul, UX Modernization, Speed Optimization",
            },
            {
              title: "Admin-Managed Business Portal",
              category: "Admin Panel Integration",
              tools: "Website Admin Panel Integration, Dynamic Content Control",
            },
            {
              title: "Brand Presence Website",
              category: "Custom Website Design",
              tools: "Modern Aesthetics, Business Identity, Responsive Design",
            },
          ].map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Focus &amp; capabilities</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage
                image="/images/placeholder.webp"
                alt={project.title}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
