import React, { useRef } from "react";
import emailjs from "emailjs-com";
import 'bootstrap/dist/css/bootstrap.min.css';

function ContactForm() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_xd4jjvg",
      "template_uw7gda6",
      form.current,
      "r2EjeSDcP9wxVEfo8"
    ).then(
      (result) => {
        console.log("Email sent:", result.text);
        alert("Message sent successfully!");
      },
      (error) => {
        console.error("Email error:", error.text);
        alert("Failed to send message.");
      }
    );
  };

  return (
    <form ref={form} onSubmit={sendEmail} className="p-4 shadow rounded bg-light">
      <div className="mb-3">
        <input type="text" name="user_name" className="form-control" placeholder="Your Name" required />
      </div>
      <div className="mb-3">
        <input type="email" name="user_email" className="form-control" placeholder="Your Email" required />
      </div>
      <div className="mb-3">
        <textarea name="message" className="form-control" placeholder="Your Message" required />
      </div>
      <button type="submit" className="btn btn-primary w-100">Send</button>
    </form>
  );
}

export default function ContactPage() {
  return (
    <div className="container-fluid px-0">
      
      {/* Hero Section */}
      <div 
        className="text-white text-center d-flex align-items-center justify-content-center" 
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1521790361543-f645cf042ec4?auto=format&fit=crop&w=1350&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "40vh",
          position: "relative"
        }}
      >
        <div 
          style={{
            position: "absolute",
            top: 0, left: 0,
            width: "100%", height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.6)",
            zIndex: 1
          }}
        ></div>
        <div className="container position-relative" style={{ zIndex: 2 }}>
          <h1 className="display-4 fw-bold mb-3">Contact Us</h1>
          <p className="lead mb-0">We’d love to hear from you! Get in touch with us anytime.</p>
        </div>
      </div>

      {/* Contact Information */}
      <div className="container py-5">
        <div className="row g-4">
          
          <div className="col-md-4">
            <div className="card shadow h-100 text-center p-4 border-0">
              <img 
                src="https://img.icons8.com/ios-filled/70/007bff/user.png" 
                alt="Name" 
                className="mx-auto mb-3"
              />
              <h5 className="fw-bold">Name</h5>
              <p className="mb-0">Aman Kumar Pal</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow h-100 text-center p-4 border-0">
              <img 
                src="https://img.icons8.com/ios-filled/70/28a745/new-post.png" 
                alt="Email" 
                className="mx-auto mb-3"
              />
              <h5 className="fw-bold">Email</h5>
              <p className="mb-0">pal028696@gmail.com</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow h-100 text-center p-4 border-0">
              <img 
                src="https://img.icons8.com/ios-filled/70/f39c12/phone.png" 
                alt="Phone" 
                className="mx-auto mb-3"
              />
              <h5 className="fw-bold">Phone</h5>
              <p className="mb-0">(+91) Your Phone Number Here</p>
            </div>
          </div>

        </div>

        {/* Contact Form Section */}
        <div className="row mt-5">
          <div className="col-md-6 mx-auto">
            <h3 className="text-center mb-4">Send us a message</h3>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
