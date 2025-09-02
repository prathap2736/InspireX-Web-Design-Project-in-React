import React from "react";
//import the css
import "./Work.css";
// import the componetents
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
// images
import work1 from "../assets/work1.png";
import work2 from "../assets/work2.png";
import work3 from "../assets/work3.png";
import work4 from "../assets/work4.png";
import work5 from "../assets/work5.png";
function Work() {
    return (
        <>
            <main>
                <Navbar />
                {/* ========== container 1 ============ */}
                <section className="work-container">
                    <h1>What <span className="thir-color">we’ve</span> been working on</h1>
                    <p>We’ve been focusing on creating modern, user-friendly solutions that bring real value to businesses.Our goal is to design experiences that are both accessible and impactful for every user.</p>
                    <img src={work1} alt="" />
                </section>
                {/* ========== 2nd container ======== */}
                <section className="work-container2">
                    <h2 className="autoshow">Our recent work</h2>
                    <h4 className="autoshow">Check out our recent work</h4>
                    <div className="thir-btngrp autoshow">
                        <button className="btn3">Website</button>
                        <button className="btn4">UI/UX</button>
                        <button className="btn5">PWA's</button>
                    </div>
                    <div className="work-content">
                        <div className="work-content1">
                            <div className="wk-content1 imageReveal">
                                <img src={work2} alt="" />
                                <h4>Testcovid</h4>
                                <h5>Crossplatform app for Covid testing.</h5>
                                <h6>View Project</h6>
                            </div>
                            <div className="wk-content2 imageReveal">
                                <img src={work3} alt="" />
                                <h4>Edubin</h4>
                                <h5>Online E-learning mobile app.</h5>
                                <h6>View Project</h6>
                            </div>
                        </div>
                        <div className="work-content2">
                            <div className="wk-content3 imageReveal">
                                <img src={work4} alt="" />
                                <h4>Robert Berski</h4>
                                <h5>Portfolio for UI designer.</h5>
                                <h6>View Project</h6>
                            </div>
                            <div className="wk-content4 imageReveal">
                                <img src={work5} alt="" />
                                <h4>Fastcart</h4>
                                <h5>Crossplatform E-commerce Platform.</h5>
                                <h6>View Project</h6>
                            </div>
                        </div>
                    </div>
                </section>
                {/* ========== 3 container ======== */}
                <section className="work-container3">
                    <h1>Got a <span className="thir-color">Project</span> for us ? Let’s Connect</h1>
                    <button className="contact-btn">Contact Us</button>
                </section>
                <Footer />
            </main>
        </>
    )
}

export default Work;