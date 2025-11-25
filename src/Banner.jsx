import React from 'react'
import pr from './assets/pr.jpg'
import './banner.css';
import { FaInstagram } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa6";
import { RiGraduationCapFill } from "react-icons/ri";

import { useEffect } from 'react';

const Banner = () => {
    useEffect(() => {
        const cards = document.querySelectorAll(".ser-card");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry, index) => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            entry.target.classList.add("show");
                        }, index * 300); // delay each card
                    }
                });
            },
            { threshold: 0.3 }
        );

        cards.forEach(card => observer.observe(card));

        return () => observer.disconnect();
    }, []);


    return (
        <div>
            <section className="home" id="home">
                <div className="home-content">
                    <h3>Hello, It's Me</h3>
                    <h1>Mithra VP</h1>
                    <h3>And I'm a <span className="typing-text">Frontend Developer</span></h3>
                    <p>
                        I build modern, responsive, and user-friendly web applications using the MERN stack.
                        I love turning ideas into real, fully functional digital experiences.
                    </p>

                    <div className="social-media">
                        <a
                            href="https://instagram.com/mithravp"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <FaInstagram />

                        </a>

                        <a
                            href="https://linkedin.com/mithravp"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <FaLinkedinIn />
                        </a>

                        <a
                            href="https://github.com/mithravp"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <FaGithub />
                        </a>
                    </div>
                </div>

                <div className="home-img">
                    <div className="hexagon">
                        <img src={pr} alt="" />
                    </div>
                </div>
            </section >
            <div className="ser">
                <div className="ser-box">
                    <h2>My <span>Services</span></h2>
                    <p>I specialize in creating fast, responsive, and user-friendly web applications using the MERN stack.My services focus on delivering visually appealing UI/UX designs, efficient backend solutions, and seamless performance across all devices.I help businesses bring their digital vision to life with clean code and creative design.</p>
                    <a
                        href="/cv.pdf"
                        download
                        className="btn"
                    >
                        Download CV
                    </a>                </div>
                <div className="ser-box">
                    <div className="ser-card">
                        <h3>Web development</h3>
                        <p>I craft responsive and user-friendly websites that deliver smooth digital experiences.
                            From layouts to functionality, every part is built with clean code and modern tools.
                            My goal is to turn creative ideas into fast, secure, and visually appealing websites.</p>
                    </div>
                    <div className="ser-card">
                        <h3>UI/UX Design</h3>
                        <p>I design intuitive and visually appealing interfaces that enhance user experience.
                            My focus is on simplicity, clarity, and smooth interaction at every step.
                            I create layouts that feel natural to use and make your product stand out beautifully.</p>
                    </div>
                    <div className="ser-card">
                        <h3>Responsive Design</h3>
                        <p>I create layouts that adapt smoothly across all screen sizes and devices.
                            Your website will look clean, modern, and user-friendly whether on mobile, tablet, or desktop.
                            I ensure fast performance, flexible grids, and a seamless browsing experience everywhere.</p>
                    </div>
                </div>
            </div>

            <div className="edu">

                <div className="edu-box"><RiGraduationCapFill />
                    <h2>My <span>Education</span></h2>
                    <p>I completed my Bachelor's degree in Computer Applications from Calicut University in 2025, where I built a solid foundation in programming, web development, database management, and software engineering principles. Throughout my academic journey, I actively engaged in hands-on projects, coding challenges, and mini–internships that strengthened my technical and problem-solving abilities.

                        I worked on real-world applications involving full-stack development, UI/UX fundamentals, API integration, and modern web technologies. These experiences helped me understand both the creative and logical aspects of building digital solutions.

                        My time at university not only improved my technical expertise but also taught me teamwork, project planning, and adapting to new technologies quickly. I am passionate about continuous learning and excited to apply my skills to create impactful, user-focused digital experiences in the fast-evolving tech world.</p>
                </div>
            </div>

        </div >
    )
}

export default Banner
