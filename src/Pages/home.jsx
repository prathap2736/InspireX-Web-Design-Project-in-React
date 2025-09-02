import React from "react";
import "./home.css";
// icons import
import { FaArrowRight } from "react-icons/fa";
// images import
import saly1 from "../assets/Saly-1.png";
import ui from "../assets/uiux.png";
import iMac from "../assets/iMac 1.png";
import phone from "../assets/Phone 1.png";
import snap from "../assets/snap.png";
import partners from "../assets/partners.png";
import production from "../assets/production.png";
import elearning from "../assets/elearn.jpg";
// import the compontent files navbar,footer
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
    return (
        <>
            <main className="">
                <Navbar />
                {/* ======== 1st container  =========== */}
                <section className="container-first">
                    <h3 className="people">We Help People To </h3>
                    <h3 className="people">Shine<span className="span-online"> Online</span></h3>
                    <p className="first-para">We are here to help <span className="para-purple">YOU</span> and <span className="para-purple">YOUR</span> buisenss to grow and shine online.</p>
                    <div className="btn-grp-first">
                        <button className="btn1">See How</button>
                        <button className="btn2">Lets Connect <FaArrowRight size={14} style={{ marginLeft: "8px" }} /></button>
                    </div>
                    <div className="first-imgcontainer">
                        <img src={saly1} alt="saly1" className="saly1-img" />
                    </div>
                </section>

                {/* =========== 2nd section ========= */}
                <section className="container-sec">
                    <h3 className="head1-sec autoshow">Services that will help</h3>
                    <h3 className="head2-sec autoshow">Your Buiseness</h3>
                    <p className="sec-para autoshow">We provide innovative digital solutions designed to grow your brand and streamline your operations. Our expert services ensure your business stays ahead in today’s competitive market.</p>
                    <div className="services-content">
                        <div className="ui-ux imageReveal">
                            <img src={ui} alt="ui design" className=""/>
                            <h6 className="name">UI / UX Design</h6>
                        </div>
                        <div className="web-dev imageReveal">
                            <img src={iMac} alt="web development" className=""/>
                            <h6 className="name">Web Development</h6>
                        </div>
                        <div className="progressive-apps imageReveal">
                            <img src={phone} alt="progressive web Apps" className=""/>
                            <h6 className="name">Progressive Web Apps</h6>
                        </div>
                    </div>
                </section>

                {/* =========== 3rd container ======== */}
                <section className="container-thir">
                    <h3 className="head1-thir autoshow">Let’s see <span className="thir-color">what</span> we’ve been</h3>
                    <h3 className="head2-thir autoshow">working on</h3>
                    <p className="thir-para autoshow">We believe that great work speaks for itself. Over the past months, our team has been busy creating projects that combine creativity, innovation, and functionality.</p>
                    <div className="thir-btngrp autoshow">
                        <button className="btn3">Website</button>
                        <button className="btn4">UI/UX</button>
                        <button className="btn5">PWA's</button>
                    </div>
                    <div className="third-container">
                        <div className="third-content snap">
                            <img src={snap} alt="snapchat clone" />
                            <h4 className="thir-name">Snapchat Clone</h4>
                            <h6 className="proj">View Project</h6>
                        </div>
                        <div className="third-content partners">
                            <img src={partners} alt="pagoda partners" />
                            <h4 className="thir-name">Pagoda Partners</h4>
                            <h6 className="proj">View Project</h6>
                        </div>

                        <div className="third-content production">
                            <img src={production} alt="Drumlotion production" className="production-img" />
                            <h4 className="thir-name">Drumlotion Production</h4>
                            <h6 className="proj">View Project</h6>
                        </div>
                        <div className="third-content elearn">
                            <img src={elearning} alt="E-learning App" className="elearning-img" />
                            <h4 className="thir-name">E-learning App</h4>
                            <h6 className="proj">View Project</h6>
                        </div>
                    </div>
                    <button className="btn-more">More</button>
                </section>
                {/* ============ 4th container ========== */}
                <section className="four-container">
                    <h1 className="head1-four">We can’t wait to work </h1>
                    <h1 className="head2-four">with <span className="thir-color">You</span></h1>
                    <button className="let-connect">Let's Connect</button>
                </section>
                <Footer />
            </main>
        </>
    )
}

export default Home;