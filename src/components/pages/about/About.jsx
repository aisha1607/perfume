import React from "react";
import scss from "./About.module.scss";
const About = () => {
  return (
    <div>
      <div className="container">
        <div className={scss.text}>
          <h1>About Us</h1>
          <p>
            Welcome to our company! We are dedicated to high-quality services
            and products to meet our clients' needs.
          </p>
          <div className={scss.pr}>
            <p>
              Our team consists of experiencsd professionals who share a comman
              goal:to offer innovatine solutions and ensure <br />
              exceptional service.
            </p>
          </div>
        </div>
        <div className={scss.pro}>
          <h1>Our Mission</h1>
          <p>
            We believe in building long-term relationships with our clients by
            delivering relivering and effective solutions. Our mission <br /> is
            to be leader in our industry and to inspire others to grow.
          </p>
        </div>
        <div className={scss.val}>
          <h1>Our Values</h1>
          <h3>
            Quality:{" "}
            <span>
              <p>We strive for excellence in everythin we do.</p>
            </span>
          </h3>
          <h3>
            Innovation:{" "}
            <span>
              <p>We value creative ideas and technologia advancements.</p>
            </span>
          </h3>
          <h3>
            Trust"{" "}
            <span>
              <p>We base our work on honesty and transparency.</p>
            </span>
          </h3>
        </div>
      </div>
    </div>
  );
};

export default About;
