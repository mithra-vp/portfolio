import React from 'react'
import './about.css';
import { Link } from 'react-router-dom';
import pr from './assets/pr.jpg';

const About = () => {
    return (
        <div>
            <section className="about">
                <div className="home-img">
                    <div className="hexagon">
                        <img src={pr} alt="" />
                    </div>
                </div>
                <div className="about-box">
                    <h2>About <span>Me</span></h2>

                    <p>
                        I'm a passionate MERN Stack Developer who loves building clean, modern,
                        and interactive web applications. I enjoy turning ideas into fully
                        functional digital experiences with a focus on responsive design,
                        performance, and user-friendly interfaces.
                    </p>

                    <p>
                        I completed my Bachelor's degree in Computer Applications and have strong
                        experience in JavaScript, React, Node.js, MongoDB, UI/UX basics, and
                        full-stack development. I enjoy solving problems, learning new
                        technologies, and improving my craft every day.
                    </p>

                    <p>
                        My goal is to create meaningful, impactful products that make people’s
                        lives easier. I believe in continuous learning, clean code practices, and
                        delivering high-quality work with creativity and precision.
                    </p>

                    <Link to="/contact" className="btn">Contact Me</Link>
                </div>
            </section>

        </div>
    )
}

export default About
