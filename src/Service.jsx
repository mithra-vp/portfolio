import React from "react";
import "./service.css";
import { Link } from "react-router-dom";


const Service = () => {
  const projects = [
    {
      title: "JavaScript Project",
      subtitle: "Artospace",
      description: "It is professional , business based website for an interior design company.",
    },
    {
      title: "React Project",
      subtitle: "Velvet Crumbs",
      description: "A bakery-themed React site featuring dynamic components and responsive UI.",
    },
    {
      title: "React Project",
      subtitle: "Fashion Threads",
      description: "A trendy fashion e-commerce UI built with React and reusable components.",
    },
  ];

  return (
    <div className="work">
      <h2 className="work-title">My Works</h2>

      <div className="work-container">
        {projects.map((p, i) => (
          <div key={i} className="work-card"><br/>
            <h3>{p.title}</h3><br/> <br/>
            <p>{p.description}</p> <br/> <br/>
            <a
              href="https://mithra-vp.github.io/ArtoSpace.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="work-btn"
            >
              View Project
            </a>          </div>
        ))}
      </div>
    </div>
  );
};

export default Service;
