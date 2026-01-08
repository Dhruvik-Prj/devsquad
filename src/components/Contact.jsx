import React, { useState } from 'react';
import { Mail, MessageSquare, Send } from 'lucide-react';
import { companyInfo } from '../mock';
import { toast } from 'sonner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission
    toast.success('Message sent! We\'ll get back to you within 24 hours.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${companyInfo.whatsapp}`, '_blank');
  };

  return (
    <section id="contact" className="section-container contact-section">
      <div className="section-header">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          Ready to start your project? Reach out and let's discuss how we can help.
        </p>
      </div>
      
      <div className="contact-container">
        <div className="contact-left">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
                className="form-input"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
                className="form-input"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your project..."
                required
                rows="5"
                className="form-textarea"
              ></textarea>
            </div>
            
            <button type="submit" className="btn-primary btn-full">
              Send Message
              <Send size={20} />
            </button>
          </form>
        </div>
        
        <div className="contact-right">
          <div className="contact-methods">
            <h3 className="contact-methods-title">Direct Contact</h3>
            
            <div className="contact-method">
              <Mail size={24} />
              <div>
                <div className="method-label">Email</div>
                <a href={`mailto:${companyInfo.email}`} className="method-value">
                  {companyInfo.email}
                </a>
              </div>
            </div>
            
            <button className="btn-secondary btn-full" onClick={handleWhatsApp}>
              <MessageSquare size={20} />
              Chat on WhatsApp
            </button>
            
            <div className="contact-info">
              <p className="response-time">⚡ Average response time: 2-4 hours</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;