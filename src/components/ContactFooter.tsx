import React, { useState } from 'react';

export const ContactFooter: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Internship / Full-Time Role');
  const [message, setMessage] = useState('');
  const [sentStatus, setSentStatus] = useState('');
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('yochitcheedella@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;
    if (endpoint) {
      setSending(true);
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, topic, message }),
        });
        if (res.ok) {
          setSentStatus("Thanks, I'll get back to you shortly.");
          setName('');
          setEmail('');
          setMessage('');
          setSending(false);
          return;
        }
      } catch {
        // Fallback to mailto below
      }
      setSending(false);
    }

    const subject = encodeURIComponent(`[${topic}] Enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nEnquiry Type: ${topic}\n\n${message}`
    );
    window.location.href = `mailto:yochitcheedella@gmail.com?subject=${subject}&body=${body}`;
    setSentStatus("Thanks, I'll get back to you shortly.");
  };

  return (
    <>
      <section id="contact" className="contact">
        <div className="sec-top mono">
          <span>(09)</span>
          <span>Contact &amp; Enquiry</span>
        </div>
        <h3 className="title">
          Let&apos;s talk<em>.</em>
        </h3>
        <p className="lede">
          Open to internships, full-time roles and collaborations in AI, computer vision and web
          development. Send an enquiry below and I&apos;ll reply soon.
        </p>

        <div className="contact-grid">
          <div className="clist">
            <div className="clist-row">
              <div>
                <div className="mono clist-label">Email</div>
                <a className="clist-value" href="mailto:yochitcheedella@gmail.com">
                  yochitcheedella@gmail.com
                </a>
              </div>
              <button
                type="button"
                className="copy-btn"
                onClick={handleCopyEmail}
              >
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            <a
              className="clist-row"
              href="https://github.com/yochitcheedella"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div>
                <div className="mono clist-label">GitHub</div>
                <div className="clist-value">github.com/yochitcheedella</div>
              </div>
              <span className="red">↗</span>
            </a>

            <a
              className="clist-row"
              href="https://www.linkedin.com/in/yochit-cheedella-548530350/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div>
                <div className="mono clist-label">LinkedIn</div>
                <div className="clist-value">Yochit Cheedella</div>
              </div>
              <span className="red">↗</span>
            </a>

            <a
              className="clist-row"
              href="/Yochit_Cheedella_Resume.pdf"
              download="Yochit_Cheedella_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div>
                <div className="mono clist-label">Resume</div>
                <div className="clist-value">Yochit_Cheedella_Resume.pdf</div>
              </div>
              <span className="red">↓</span>
            </a>
          </div>

          <div className="enquiry-box">
            <div className="mono red">Direct Enquiry Form</div>
            <form className="enquiry-form" onSubmit={handleSubmit}>
              <div className="field-wrap">
                <label htmlFor="enq-name" className="mono">
                  Your Name
                </label>
                <input
                  id="enq-name"
                  type="text"
                  placeholder="Ada Lovelace"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="field-wrap">
                <label htmlFor="enq-email" className="mono">
                  Your Email
                </label>
                <input
                  id="enq-email"
                  type="email"
                  placeholder="ada@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="field-wrap full">
                <label htmlFor="enq-topic" className="mono">
                  Enquiry Type
                </label>
                <select
                  id="enq-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                >
                  <option value="Internship / Full-Time Role">
                    Internship / Full-Time Role
                  </option>
                  <option value="AI / Computer Vision Project">
                    AI / Computer Vision Project
                  </option>
                  <option value="Full-Stack Web Development">
                    Full-Stack Web Development
                  </option>
                  <option value="Collaboration / Speaking">
                    Collaboration / Speaking
                  </option>
                </select>
              </div>

              <div className="field-wrap full">
                <label htmlFor="enq-msg" className="mono">
                  Message
                </label>
                <textarea
                  id="enq-msg"
                  placeholder="Share role details, project scope, or timeline..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <div className="enquiry-actions full">
                <button type="submit" disabled={sending}>
                  {sending ? 'Sending...' : 'Send enquiry ↗'}
                </button>
                {sentStatus && <span className="form-status">{sentStatus}</span>}
              </div>
            </form>
          </div>
        </div>
      </section>

      <footer className="mono">
        <span>© 2026 Yochit Cheedella</span>
        <span>Bhimavaram, Andhra Pradesh, India · 16°32&apos;N 81°31&apos;E</span>
      </footer>
    </>
  );
};
