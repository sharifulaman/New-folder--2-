import { useState, type FormEvent } from "react";
import { profile } from "../../data/profile";
import SocialLinks from "../shared/SocialLinks";

/*
 * The form opens the visitor's email app with the message filled in.
 * To receive messages without that step, post FormData to Formspree, EmailJS or your own API in onSubmit.
 */
export default function Contact() {
  const [status, setStatus] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const name = String(d.get("name") ?? "");
    const body = `${d.get("message")}\n\nName: ${name}\nEmail: ${d.get("email")}\nPhone: ${d.get("phone") || "-"}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Project enquiry from ${name}`)}&body=${encodeURIComponent(body)}`;
    setStatus("Opening your email app to send the message.");
  };

  return (
    <section className="wrap contact reveal">
      <div>
        <div className="quote-head">
          <svg className="face-inline" viewBox="0 0 100 96" aria-hidden="true">
            <use href="#smiley" />
          </svg>
          <h2>Get a quote</h2>
        </div>
        <p>
          Have a website or mobile app in mind, or a developer role to fill? Tell me what you need, your timeline and any references, and
          I’ll get back to you with the next steps. I usually reply within 24 hours.
        </p>
        <SocialLinks className="row-social" />
        <ul className="details">
          <li>
            <b>Email:</b>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
          {profile.phone && (
            <li>
              <b>Phone:</b>
              <span>{profile.phone}</span>
            </li>
          )}
          <li>
            <b>Location:</b>
            <span>{profile.location}</span>
          </li>
          <li>
            <b>Resume:</b>
            <a href={profile.resume} download>
              Download PDF
            </a>
          </li>
        </ul>
      </div>
      <form onSubmit={onSubmit}>
        <div className="form-in">
          <label>
            NAME
            <input name="name" autoComplete="name" placeholder="Your Full Name" required />
          </label>
          <label>
            EMAIL ADDRESS
            <input name="email" type="email" autoComplete="email" placeholder="Your Email Address" required />
          </label>
          <label>
            PHONE NUMBER
            <input name="phone" type="tel" autoComplete="tel" placeholder="Your Phone Number" />
          </label>
          <label>
            MESSAGE
            <textarea name="message" placeholder="Type Your Message..." required />
          </label>
          <button className="send" type="submit">
            Send message
          </button>
          <p className="status" role="status">
            {status}
          </p>
        </div>
      </form>
    </section>
  );
}
