import React, { useRef } from "react";

const ScrollContent = () => {

    const homeRef = useRef(null);
    const aboutRef = useRef(null);
    const contactRef = useRef(null);

    const scrollHome = () => {

        homeRef.current.scrollIntoView({
            behavior: "smooth"
        });

    };

    const scrollAbout = () => {

        aboutRef.current.scrollIntoView({
            behavior: "smooth"
        });

    };

    const scrollContact = () => {

        contactRef.current.scrollIntoView({
            behavior: "smooth"
        });

    };

    const backToTop = () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    };

    return (
        <div>

            <h2>Scroll Navigation</h2>

            <button onClick={scrollHome}>
                Home
            </button>

            <button onClick={scrollAbout}>
                About
            </button>

            <button onClick={scrollContact}>
                Contact
            </button>

            <div
                ref={homeRef}
                style={{ height: "500px", background: "lightblue" }}
            >

                <h1>Home Section</h1>

            </div>

            <div
                ref={aboutRef}
                style={{ height: "500px", background: "lightgreen" }}
            >

                <h1>About Section</h1>

            </div>

            <div
                ref={contactRef}
                style={{ height: "500px", background: "lightyellow" }}
            >

                <h1>Contact Section</h1>

            </div>

            <button onClick={backToTop}>
                Back to Top
            </button>

        </div>
    );

};

export default ScrollContent;