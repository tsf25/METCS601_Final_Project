// Controlled React contact form with client-side validation and direct contact links
import { useState } from 'react';

function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  }

  function validateForm() {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  }

  return (
    <div className="contact-page">
      <header className="page-header">
        <h1 className="page-title">Contact</h1>
        <p className="page-subtitle">
          Reach out via email, GitHub, or the message form below.
        </p>
      </header>

      <div className="grid-2">
        <section className="card">
          <h2 className="section-heading">Direct Links</h2>
          <p className="body-text">
            I&apos;m currently focused on graduate coursework at Boston University and open to
            connecting about software development opportunities and projects.
          </p>
          <ul className="contact-info-list">
            <li>
              <strong>BU Email:</strong>{' '}
              <a href="mailto:tsf25@bu.edu" className="inline-link">
                tsf25@bu.edu
              </a>
            </li>
            <li>
              <strong>GitHub:</strong>{' '}
              <a
                href="https://github.com/tsf25"
                target="_blank"
                rel="noreferrer"
                className="inline-link"
              >
                github.com/tsf25
              </a>
            </li>
            <li>
              <strong>Location:</strong> Boston, MA
            </li>
          </ul>
        </section>

        <section className="card">
          <h2 className="section-heading">Send a Message</h2>

          {submitted && (
            <div className="form-success" role="status">
              Thanks for reaching out! Your message has been validated and recorded locally.
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="contact-form">
            <div className="form-group">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                placeholder="Your name"
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                placeholder="you@example.com"
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                placeholder="Write your message..."
              />
              {errors.message && <span className="form-error">{errors.message}</span>}
            </div>

            <button type="submit" className="btn">
              Send Message
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}

export default ContactPage;