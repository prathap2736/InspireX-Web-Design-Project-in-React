import React from "react";
import "./footer.css"
function Footer() {
  return (
    <>
      <footer className="fifth-container">
        <div className="title-content">
          <h3 className="head-fifth">InspireX</h3>
          <p className="para-fifth">
            InspireX is where creativity meets innovation, helping you transform
            ideas into impactful solutions. We empower individuals and
            businesses to achieve their goals with passion and purpose.
          </p>
          <h2 className="icons-social">
            <i className="ri-facebook-fill"></i>
            <i className="ri-twitter-fill"></i>
            <i className="ri-instagram-fill"></i>
            <i className="ri-global-line"></i>
            <i className="ri-linkedin-box-fill"></i>
          </h2>
        </div>

        <div className="contact-content">
          <h3 className="head-fifth">Contact</h3>
          <h6 className="cc-email">
            <i className="ri-mail-fill"></i> contactatsytrax@gmail.com
          </h6>
          <h6 className="cc-phone">
            <i className="ri-phone-fill"></i> +91 6266625558
          </h6>
        </div>

        <div className="abo-content">
          <h3 className="head-fifth">About</h3>
          <h5 className="link-title">About Us</h5>
          <h5 className="link-title">Contact Us</h5>
        </div>
      </footer>

      <hr />
      <h4 className="links">@ 2020 InspireX.in All Rights Reserved.</h4>
    </>
  );
}

export default Footer;
