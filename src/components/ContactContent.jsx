import React, { useState } from 'react';

const ContactContent = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    let newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First Name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error for the field being typed in
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      // Simulate API call delay
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
        // Clear form
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          subject: '',
          message: ''
        });
      }, 1000);
    }
  };

  return (
    <section className="contact-content-section">
      <div className="container">
        <div className="contact-content-grid">
          
          {/* Left Side: Contact Form */}
          <div className="contact-form-wrapper">
            <div className="contact-card">
              {isSubmitted ? (
                <div className="contact-success">
                  <h2>Message Sent!</h2>
                  <p>Thank you for reaching out. Our team will get back to you shortly.</p>
                  <button className="submit-btn" onClick={() => setIsSubmitted(false)}>
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="firstName">First Name</label>
                      <input 
                        type="text" 
                        id="firstName" 
                        name="firstName" 
                        value={formData.firstName} 
                        onChange={handleChange} 
                        className={errors.firstName ? 'error' : ''}
                      />
                      {errors.firstName && <span className="error-message">{errors.firstName}</span>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="lastName">Last Name</label>
                      <input 
                        type="text" 
                        id="lastName" 
                        name="lastName" 
                        value={formData.lastName} 
                        onChange={handleChange} 
                        className={errors.lastName ? 'error' : ''}
                      />
                      {errors.lastName && <span className="error-message">{errors.lastName}</span>}
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      value={formData.email} 
                      onChange={handleChange} 
                      className={errors.email ? 'error' : ''}
                    />
                    {errors.email && <span className="error-message">{errors.email}</span>}
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="subject">Subject</label>
                    <input 
                      type="text" 
                      id="subject" 
                      name="subject" 
                      value={formData.subject} 
                      onChange={handleChange} 
                      className={errors.subject ? 'error' : ''}
                    />
                    {errors.subject && <span className="error-message">{errors.subject}</span>}
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea 
                      id="message" 
                      name="message" 
                      placeholder="Write your notes or questions here..."
                      value={formData.message} 
                      onChange={handleChange} 
                      className={errors.message ? 'error' : ''}
                    ></textarea>
                    {errors.message && <span className="error-message">{errors.message}</span>}
                  </div>
                  
                  <button type="submit" className="submit-btn" disabled={isSubmitting}>
                    {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
                  </button>
                </form>
              )}
            </div>
          </div>
          
          {/* Right Side: Contact Information & More Info */}
          <div className="contact-info-wrapper">
            
            <div className="contact-card">
              <div className="info-section">
                <h3 className="info-heading">Address</h3>
                <p className="info-text">
                  203 Fake St. Mountain View,<br />
                  San Francisco,<br />
                  California, USA
                </p>
              </div>
              
              <div className="info-section">
                <h4 className="info-subheading">Phone</h4>
                <a href="tel:+12323235324" className="info-highlight">+1 232 3235 324</a>
              </div>
              
              <div className="info-section">
                <h4 className="info-subheading">Email Address</h4>
                <a href="mailto:youremail@domain.com" className="info-highlight">youremail@domain.com</a>
              </div>
            </div>
            
            <div className="contact-card">
              <h3 className="info-heading">More Info</h3>
              <p className="more-info-text">
                Our logistics team is ready to help with your shipping, transportation, warehousing and international supply chain requirements. Contact us for more information about our services and solutions.
              </p>
              <button className="learn-more-btn">LEARN MORE</button>
            </div>
            
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default ContactContent;
