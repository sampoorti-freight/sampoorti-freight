import React, { useState, useEffect } from 'react';
import { X, CheckCircle } from 'lucide-react';
import '../styles/Quote.css';

const Quote = () => {
  const initialFormState = {
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    pickupLocation: '',
    deliveryLocation: '',
    pickupDate: '',
    deliveryDate: '',
    shipmentType: '',
    cargoType: '',
    weight: '',
    quantity: '',
    packageType: '',
    dimensions: '',
    specialRequirements: '',
    additionalNotes: ''
  };

  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    let timer;
    if (showToast) {
      timer = setTimeout(() => {
        setShowToast(false);
      }, 4000);
    }
    return () => clearTimeout(timer);
  }, [showToast]);

  const validate = () => {
    let newErrors = {};
    if (!formData.fullName) newErrors.fullName = 'Please enter your full name.';
    if (!formData.email) newErrors.email = 'Please enter a valid email address.';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Please enter a valid email address.';
    if (!formData.phone) newErrors.phone = 'Please enter your phone number.';
    if (!formData.pickupLocation) newErrors.pickupLocation = 'Please select a pickup location.';
    if (!formData.deliveryLocation) newErrors.deliveryLocation = 'Please select a delivery location.';
    if (!formData.pickupDate) newErrors.pickupDate = 'Please select a pickup date.';
    if (!formData.shipmentType) newErrors.shipmentType = 'Please select a shipment type.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (validate()) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        setShowToast(true);
        setFormData(initialFormState); // Reset form
      }, 1500);
    }
  };

  return (
    <div className="quote-page">
      <div className="quote-header">
        <div className="container">
          <h1 className="quote-heading">REQUEST A QUOTE</h1>
          <p className="quote-subtitle">
            Provide your shipment details and our logistics team will prepare a customized quote for you.
          </p>
        </div>
      </div>
      
      <div className="container quote-container">
        <form className="quote-form" onSubmit={handleSubmit} noValidate>
          <div className="form-section">
            <h3 className="form-section-title">CONTACT INFORMATION</h3>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="fullName">Full Name *</label>
                <input type="text" id="fullName" name="fullName" placeholder="Enter your full name" value={formData.fullName} onChange={handleChange} className={errors.fullName ? 'error' : ''} />
                {errors.fullName && <span className="error-message">{errors.fullName}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="companyName">Company Name</label>
                <input type="text" id="companyName" name="companyName" placeholder="Enter company name" value={formData.companyName} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input type="email" id="email" name="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} className={errors.email ? 'error' : ''} />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input type="tel" id="phone" name="phone" placeholder="+91 XXXXX XXXXX" value={formData.phone} onChange={handleChange} className={errors.phone ? 'error' : ''} />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">ROUTE DETAILS</h3>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="pickupLocation">Pickup Location *</label>
                <input type="text" id="pickupLocation" name="pickupLocation" placeholder="Enter pickup city/location" value={formData.pickupLocation} onChange={handleChange} className={errors.pickupLocation ? 'error' : ''} />
                {errors.pickupLocation && <span className="error-message">{errors.pickupLocation}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="deliveryLocation">Delivery Location *</label>
                <input type="text" id="deliveryLocation" name="deliveryLocation" placeholder="Enter delivery city/location" value={formData.deliveryLocation} onChange={handleChange} className={errors.deliveryLocation ? 'error' : ''} />
                {errors.deliveryLocation && <span className="error-message">{errors.deliveryLocation}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="pickupDate">Pickup Date *</label>
                <input type="date" id="pickupDate" name="pickupDate" value={formData.pickupDate} onChange={handleChange} className={errors.pickupDate ? 'error' : ''} />
                {errors.pickupDate && <span className="error-message">{errors.pickupDate}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="deliveryDate">Delivery Date</label>
                <input type="date" id="deliveryDate" name="deliveryDate" value={formData.deliveryDate} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="shipmentType">Shipment Type *</label>
                <select id="shipmentType" name="shipmentType" value={formData.shipmentType} onChange={handleChange} className={errors.shipmentType ? 'error' : ''}>
                  <option value="">Select shipment type</option>
                  <option value="Air Freight">Air Freight</option>
                  <option value="Ocean Freight">Ocean Freight</option>
                  <option value="Ground Shipping">Ground Shipping</option>
                  <option value="Warehousing">Warehousing</option>
                  <option value="Storage">Storage</option>
                </select>
                {errors.shipmentType && <span className="error-message">{errors.shipmentType}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="cargoType">Cargo Type</label>
                <select id="cargoType" name="cargoType" value={formData.cargoType} onChange={handleChange}>
                  <option value="">Select cargo type</option>
                  <option value="General Cargo">General Cargo</option>
                  <option value="Fragile Goods">Fragile Goods</option>
                  <option value="Perishable Goods">Perishable Goods</option>
                  <option value="Heavy Cargo">Heavy Cargo</option>
                  <option value="Hazardous Materials">Hazardous Materials</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">SHIPMENT DETAILS</h3>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="weight">Weight</label>
                <input type="text" id="weight" name="weight" placeholder="e.g. 500 kg" value={formData.weight} onChange={handleChange} />
                <span className="helper-text">Total weight including packaging.</span>
              </div>
              <div className="form-group">
                <label htmlFor="quantity">Quantity</label>
                <input type="text" id="quantity" name="quantity" placeholder="e.g. 20 packages" value={formData.quantity} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="packageType">Package Type</label>
                <select id="packageType" name="packageType" value={formData.packageType} onChange={handleChange}>
                  <option value="">Select package type</option>
                  <option value="Pallets">Pallets</option>
                  <option value="Boxes">Boxes</option>
                  <option value="Crates">Crates</option>
                  <option value="Drums">Drums</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="dimensions">Dimensions</label>
                <input type="text" id="dimensions" name="dimensions" placeholder="L x W x H (cm or in)" value={formData.dimensions} onChange={handleChange} />
              </div>
              <div className="form-group full-width">
                <label htmlFor="specialRequirements">Special Requirements</label>
                <input type="text" id="specialRequirements" name="specialRequirements" placeholder="e.g. Temperature control, Liftgate needed" value={formData.specialRequirements} onChange={handleChange} />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">ADDITIONAL INFORMATION</h3>
            <div className="form-group full-width">
              <label htmlFor="additionalNotes">Additional Notes / Message</label>
              <textarea 
                id="additionalNotes" 
                name="additionalNotes" 
                rows="4" 
                placeholder="Tell us about your shipment requirements..."
                value={formData.additionalNotes} 
                onChange={handleChange}
              ></textarea>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary submit-btn" disabled={isSubmitting}>
              {isSubmitting ? 'SUBMITTING...' : 'REQUEST QUOTE'}
            </button>
          </div>
        </form>
      </div>

      <div className={`quote-toast ${showToast ? 'show' : ''}`}>
        <div className="toast-icon">
          <CheckCircle size={24} />
        </div>
        <div className="toast-content">
          <h4>Quote request submitted successfully!</h4>
          <p>Our team will contact you soon.</p>
        </div>
        <button className="toast-close" onClick={() => setShowToast(false)} aria-label="Close notification">
          <X size={20} />
        </button>
      </div>
    </div>
  );
};

export default Quote;
