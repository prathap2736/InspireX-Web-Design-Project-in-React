import React from "react";
import "./About.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
// images
import about1 from "../assets/about1.png";
import about2 from "../assets/about2.png";
import about3 from "../assets/about3.png";

function About() {
    return (
        <>
            <main>
                <Navbar />
                {/* =========== 1 container ========== */}
                <section className="about-container1">
                    <h1>We are helping <span className="pink-about">people</span> with</h1>
                    <h1>building their <span className="pink-about">brands</span>.</h1>
                    <p>We help people build strong and lasting brands by blending creativity with strategy. Our goal is to craft unique identities that connect with audiences and inspire trust.</p>
                    <img src={about1} alt="" />
                    <button>Our Story</button>
                </section>
                {/* ======= 2 container ========== */}
                <section className="about-container2">
                    <div className="about-content2 autoshow">
                        <h1>How we <span className="pink-about">started</span> doing</h1>
                        <h1>what we <span className="pink-about">love</span></h1>
                        <p className="about-para1">Our journey began with a simple passion for creativity and problem-solving.
                            What started as small ideas soon grew into meaningful projects.
                            Each step taught us the value of dedication and consistency.
                        </p>
                        <p className="about-para2">
                            We turned our love for innovation into a mission to help others succeed.
                            By combining skills with purpose, we built something we truly believe in.
                            Today, we continue doing what we love—creating impact through our work.
                        </p>
                        <button>Our Work</button>
                    </div>
                    <div className="about-img imageReveal">
                        <img src={about2} alt="" />
                    </div>
                </section>
                {/* =========== 3 container ========== */}
                <section className="about-container3">
                    <div className="about-img2 imageReveal">
                        <img src={about3} alt="" />
                    </div>
                    <div className="about-content3 autoshow">
                        <h1>We are Concerned about</h1>
                        <h1>the <span className="pink-about">End Product</span></h1>
                        <p className="about-para1">From the very beginning, we pay close attention to every detail.
                            Our process is built on creativity, precision, and consistency.
                            This ensures that nothing is overlooked on the journey to the final result.
                        </p>
                        <p className="about-para2">
                            We believe the end product should reflect both quality and purpose.
                            That’s why we refine, test, and perfect until it’s ready to shine.
                            Your satisfaction is our ultimate measure of success.
                        </p>
                        <button>Our Work</button>
                    </div>
                </section>
                {/* =============== 4 container =========== */}
                <section className="about-container4">
                    <h1>Excited to work <span className="pink-about">with</span> us ?</h1>
                    <h1>Lets Connect</h1>
                    <button>Contact Us</button>
                </section>
                <Footer />
            </main>
        </>
    )
}

export default About;