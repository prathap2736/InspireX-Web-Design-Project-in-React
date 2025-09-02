import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
// images
import service from "../assets/service1.png";
import WD from "../assets/WD.png";
import PWA from "../assets/pwa.png";
import sketch from "../assets/sketch1.png";
// import the css
import "./services.css";
function Services() {
    return (
        <>
            <main>
                <Navbar />
                {/* ======container 1 ======== */}
                <section className="ser-container1">
                    <div className="ser-co">
                    <h1>A Great user experience</h1>
                    <h2>is <span className="thir-color">Our Priority</span></h2>
                    <p className="service-para1">We create user experience with accessibility in mind.</p>
                    <p className="service-para">We are here to give modern solutions to the modern problems.</p>
                    <button className="btn-ser">Our Work</button>
                    </div>
                    <img src={service} alt="service image" className="services-img" />
                </section>
                {/* ======== container 2 ========= */}
                <section className="ser-container2">
                    <div className="ser-content1 autoshow">
                        <h1>Web Development</h1>
                        <h6>Website and Web App Development</h6>
                        <p className="service-para2">A website is something that gives you and your
                            buisness a Web presence. Here at Syntrax, We exactly take care of that.
                        </p>
                        <button className="btn-mor">More</button>
                    </div>
                    <div className="img-ser-container imageReveal">
                        <img src={WD} alt="Wed Development" />
                    </div>
                </section>
                {/* ========== container 3 ======== */}
                <section className="ser-container3">
                    <div className="img-ser2-container imageReveal">
                        <img src={PWA} alt="Progressive Web Apps" />
                    </div>
                    <div className="ser-content2 autoshow">
                        <h1>Progressive web Apps</h1>
                        <h6>Progressive web app development</h6>
                        <p className="service-para3">Progressive web apps are the futre of Modern web and We understand that as We’ve been working with those.
                        </p>
                        <button className="btn-mor">More</button>
                    </div>
                </section>
                {/* ========== container 4 ========== */}
                <section className="ser-container4">
                    <div className="ser-content3 autoshow">
                        <h1>User interface Design</h1>
                        <h6>User interface and User experience design</h6>
                        <p className="service-para4">As a Design focused digital agency we are highly
                            concerned about the overall product design.
                        </p>
                        <button className="btn-mor">More</button>
                    </div>
                    <div className="img-ser3-container imageReveal">
                        <img src={sketch} alt="User interface Design" />
                    </div>
                </section>
                <Footer />
            </main>
        </>
    )
}
export default Services;