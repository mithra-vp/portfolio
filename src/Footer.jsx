import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa6";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        <h2 className="footer-logo">Self Portfolio</h2>
        
        <p className="footer-text">
          Building clean, creative, and user-friendly digital experiences with passion and precision.
        </p>

        <div className="footer-socials">
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaInstagram /></a>
          <a href="#"><FaLinkedinIn /></a>
          <a href="#"><FaGithub /></a>
        </div>

        <p className="footer-copy">
          © 2025 Mithra VP | All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
