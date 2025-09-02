import React from "react";
import "./Contact.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
//images
import contact from "../assets/contact.png"
function Contact() {
    return (
        <>
            <main>
                <Navbar />
                {/* =========== 1 container ========== */}
                <section className="contact-container">
                    <div className="contact-content">
                        <h1>Let’s Get Connected</h1>
                        <h4>Let’s get Connected and  Make that <span className="thir-color">Dream</span></h4>
                        <h5 className="thir-color">Project of Your’s</h5>
                        <div className="form">
                            <h3>Name</h3>
                            <h3>Email</h3>
                            <h3>Message</h3>
                        </div>
                        <button>Send</button>
                    </div>
                    <div className="img-contact">
                        <img src={contact}  />
                    </div>
                </section>
                <Footer />
            </main>
        </>
    )
}
export default Contact;