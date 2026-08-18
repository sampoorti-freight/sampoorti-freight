import React, { useState } from 'react';
import '../styles/Quote.css';

const Quote = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    pickupLocation: '',
    deliveryLocation: '',
    shipmentType: '',
    cargoType: '',
    weight: '',
    shippingMethod: '',
    shippingDate: '',
    additionalRequirements: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    let newErrors = {};
    if (!formData.fullName) newErrors.fullName = 'Full Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.phone) newErrors.phone = 'Phone Number is required';
    if (!formData.pickupLocation) newErrors.pickupLocation = 'Pickup Location is required';
    if (!formData.deliveryLocation) newErrors.deliveryLocation = 'Delivery Location is required';
    if (!formData.shippingMethod) newErrors.shippingMethod = 'Shipping Method is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Simulate API call
      setTimeout(() => {
        setIsSubmitted(true);
      }, 800);
    }
  };

  return (
    <div className="quote-page">
      <div className="quote-header">
        <div className="container">
          <h1 className="quote-heading">REQUEST A QUOTE</h1>
          <p className="quote-subtitle">
            Provide the details of your shipment below, and our logistics experts will get back to you with a tailored solution.
          </p>
        </div>
      </div>
      
      <div className="container quote-container">
        {isSubmitted ? (
          <div className="quote-success">
            <h2>Quote Request Received!</h2>
            <p>Thank you, {formData.fullName}. Our team is reviewing your requirements and will contact you shortly.</p>
            <button className="btn btn-primary" onClick={() => setIsSubmitted(false)}>
              Submit Another Request
            </button>
          </div>
        ) : (
          <form className="quote-form" onSubmit={handleSubmit} noValidate>
            <div className="form-section">
              <h3 className="form-section-title">Contact Information</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="fullName">Full Name *</label>
                  <input type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} className={errors.fullName ? 'error' : ''} />
                  {errors.fullName && <span className="error-message">{errors.fullName}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="companyName">Company Name</label>
                  <input type="text" id="companyName" name="companyName" value={formData.companyName} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className={errors.email ? 'error' : ''} />
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className={errors.phone ? 'error' : ''} />
                  {errors.phone && <span className="error-message">{errors.phone}</span>}
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3 className="form-section-title">Route Details</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="pickupLocation">Pickup Location *</label>
                  <input type="text" id="pickupLocation" name="pickupLocation" placeholder="City, Country or ZIP" value={formData.pickupLocation} onChange={handleChange} className={errors.pickupLocation ? 'error' : ''} />
                  {errors.pickupLocation && <span className="error-message">{errors.pickupLocation}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="deliveryLocation">Delivery Location *</label>
                  <input type="text" id="deliveryLocation" name="deliveryLocation" placeholder="City, Country or ZIP" value={formData.deliveryLocation} onChange={handleChange} className={errors.deliveryLocation ? 'error' : ''} />
                  {errors.deliveryLocation && <span className="error-message">{errors.deliveryLocation}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="shippingDate">Expected Shipping Date</label>
                  <input type="date" id="shippingDate" name="shippingDate" value={formData.shippingDate} onChange={handleChange} />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3 className="form-section-title">Shipment Information</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="shippingMethod">Preferred Shipping Method *</label>
                  <select id="shippingMethod" name="shippingMethod" value={formData.shippingMethod} onChange={handleChange} className={errors.shippingMethod ? 'error' : ''}>
                    <option value="">Select Method</option>
                    <option value="Air Freight">Air Freight</option>
                    <option value="Ocean Freight">Ocean Freight</option>
                    <option value="Road Transport">Road Transport</option>
                  </select>
                  {errors.shippingMethod && <span className="error-message">{errors.shippingMethod}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="shipmentType">Shipment Type</label>
                  <select id="shipmentType" name="shipmentType" value={formData.shipmentType} onChange={handleChange}>
                    <option value="">Select Type</option>
                    <option value="FCL">FCL (Full Container Load)</option>
                    <option value="LCL">LCL (Less than Container Load)</option>
                    <option value="Bulk">Bulk Cargo</option>
                    <option value="Palletized">Palletized</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="cargoType">Cargo Type / Description</label>
                  <input type="text" id="cargoType" name="cargoType" placeholder="e.g. Electronics, Textiles, Machinery" value={formData.cargoType} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="weight">Approximate Weight</label>
                  <input type="text" id="weight" name="weight" placeholder="e.g. 500 kg, 2 tons" value={formData.weight} onChange={handleChange} />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3 className="form-section-title">Additional Information</h3>
              <div className="form-group full-width">
                <label htmlFor="additionalRequirements">Additional Requirements</label>
                <textarea 
                  id="additionalRequirements" 
                  name="additionalRequirements" 
                  rows="4" 
                  placeholder="Tell us about any special handling, hazardous materials, temperature control, or timeline constraints."
                  value={formData.additionalRequirements} 
                  onChange={handleChange}
                ></textarea>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary submit-btn">
                REQUEST A QUOTE
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Quote;
