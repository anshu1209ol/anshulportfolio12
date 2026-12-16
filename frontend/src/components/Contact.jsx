import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { isApiConfigured, submitContactForm } from '../lib/api';

const ENQUIRY_TYPES = ['Career / Role', 'Freelance Project', 'General Enquiry'];

const Contact = ({ selectedTopic = '' }) => {
  const [enquiryType, setEnquiryType] = useState(ENQUIRY_TYPES[0]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    website: '',
  });
  const [status, setStatus] = useState({ type: '', msg: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedTopic) {
      setEnquiryType('Freelance Project');
      setFormData((prev) => ({
        ...prev,
        message: selectedTopic.includes('Project Type:')
          ? selectedTopic
          : prev.message || `Interested in discussing: ${selectedTopic}.\n\nProject details: `,
      }));
    }
  }, [selectedTopic]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validateClient = () => {
    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim();
    const cleanMessage = formData.message.trim();

    if (cleanName.length < 2 || cleanName.length > 100) {
      return 'Name must be between 2 and 100 characters.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      return 'Please enter a valid email address.';
    }
    if (cleanMessage.length < 10 || cleanMessage.length > 3000) {
      return 'Message must be between 10 and 3000 characters.';
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', msg: '' });

    const validationError = validateClient();
    if (validationError) {
      setStatus({ type: 'error', msg: validationError });
      return;
    }

    if (!isApiConfigured) {
      setStatus({
        type: 'error',
        msg: `Backend API URL is not configured in this environment. Please email directly at ${PROFILE.email}.`,
      });
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        message: `[${enquiryType}] ${formData.message.trim()}`,
        website: formData.website,
      };
      const result = await submitContactForm(payload);
      setStatus({
        type: 'success',
        msg: result.message || 'Message saved successfully!',
      });
      setFormData({ name: '', email: '', message: '', website: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        msg: err.message || 'Unable to send message right now. Please try again later.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="bg-void py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium mb-2">
                Contact
              </p>
              <h2 className="text-3xl sm:text-5xl font-display font-bold text-text-primary leading-tight mb-4">
                Let&apos;s work together.
              </h2>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                {PROFILE.availability} Send a message here or reach out directly by email.
              </p>
            </div>

            <div className="border-t border-hairline pt-6 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Mail size={17} className="text-accent mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-xs text-text-muted">Email</div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-text-primary hover:text-accent transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={17} className="text-text-muted mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-xs text-text-muted">Location</div>
                  <div className="text-text-primary">{PROFILE.location}</div>
                </div>
              </div>
            </div>

            <div className="border-t border-hairline pt-6 flex flex-wrap gap-5 text-sm">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-text-secondary hover:text-text-primary transition-colors"
              >
                <Github size={15} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-text-secondary hover:text-text-primary transition-colors"
              >
                <Linkedin size={15} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-hairline bg-obsidian p-6 sm:p-8 space-y-5"
            >
              <div>
                <span className="block text-xs text-text-muted mb-2">Topic</span>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Enquiry type">
                  {ENQUIRY_TYPES.map((type) => {
                    const active = enquiryType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setEnquiryType(type)}
                        aria-pressed={active}
                        className={`px-3 py-1.5 text-xs border transition-colors ${
                          active
                            ? 'bg-text-primary text-void border-text-primary font-medium'
                            : 'bg-void text-text-secondary border-hairline hover:border-hairline-strong'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  type="text"
                  id="website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs text-text-muted mb-1.5">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    minLength={2}
                    maxLength={100}
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 bg-void border border-hairline text-text-primary text-sm focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs text-text-muted mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 bg-void border border-hairline text-text-primary text-sm focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs text-text-muted mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={3000}
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share role details, project scope, or questions..."
                  className="w-full px-3.5 py-2.5 bg-void border border-hairline text-text-primary text-sm focus:border-accent focus:outline-none resize-y"
                />
              </div>

              {status.msg && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`p-3.5 border text-xs ${
                    status.type === 'success'
                      ? 'border-hairline-strong bg-void text-text-primary'
                      : 'border-accent bg-accent/10 text-accent'
                  }`}
                >
                  {status.msg}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-text-primary text-void hover:bg-accent hover:text-text-primary text-sm font-medium transition-colors disabled:opacity-50"
              >
                <span>{loading ? 'Sending...' : 'Send Message'}</span>
                <Send size={14} aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
