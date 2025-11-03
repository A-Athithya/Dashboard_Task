import React, { useRef, useEffect } from "react";
import Navbar from "../Components/Navbar";

function Contact() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <>
      <Navbar />
      <div className="contact">
        <h1>Contact Us</h1>
        <input ref={inputRef} type="text" placeholder="Enter your message" />
        <button>Submit</button>
      </div>
    </>
  );
}

export default Contact;

