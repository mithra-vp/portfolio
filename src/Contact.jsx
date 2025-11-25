import React, { useState } from "react";
import "./contact.css";

const Contact = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let temp = {};

    if (!data.name.trim()) temp.name = "Name is required";
    if (!data.email) temp.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(data.email))
      temp.email = "Enter a valid email";

    if (!data.phone) temp.phone = "Phone number is required";
    else if (!/^[0-9]{10}$/.test(data.phone))
      temp.phone = "Enter a valid 10-digit phone number";

    if (!data.message.trim()) temp.message = "Message cannot be empty";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Form Submitted Successfully!");
      setData({ name: "", email: "", phone: "", message: "" });
    }
  };

  return (
    <div className="contact-box">
    <div className="contact">
      <h1>Contact Me</h1>

      <form onSubmit={handleSubmit} className="contact-form">
        <div className="field">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={data.name}
            onChange={handleChange}
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div className="field">
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={data.email}
            onChange={handleChange}
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        <div className="field">
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={data.phone}
            onChange={handleChange}
          />
          {errors.phone && <p className="error">{errors.phone}</p>}
        </div>

        <div className="field">
          <textarea
            name="message"
            placeholder="Write your message..."
            value={data.message}
            onChange={handleChange}
          ></textarea>
          {errors.message && <p className="error">{errors.message}</p>}
        </div>

        <button type="submit" className="send-btn">
          Send Message
        </button>
      </form>
    </div>

   <div className="map" style={{backgroundColor:'#0f172a'}}>
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15662.621546057027!2d76.25863534270697!3d11.064442833861738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba62d7d45dd126d%3A0xc6e84abecff9c104!2sMelattur%2C%20Kerala%20679326!5e0!3m2!1sen!2sin!4v1764008266818!5m2!1sen!2sin"
    style={{ border: 0, width: "100%", height: "350px",marginBottom: "4%" }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>

    </div>
  );
};

export default Contact;
