import React, { useState, useEffect } from 'react';
import { CheckCircle2, RefreshCw } from 'lucide-react';
import '../styles/TrackShipment.css';

const TrackShipment = () => {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [isTracking, setIsTracking] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorToast, setErrorToast] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Toast timer cleanup
  useEffect(() => {
    let timer;
    if (showToast) {
      timer = setTimeout(() => {
        setShowToast(false);
      }, 3500);
    }
    if (errorToast) {
      timer = setTimeout(() => {
        setErrorToast(false);
      }, 3500);
    }
    return () => clearTimeout(timer);
  }, [showToast, errorToast]);

  const handleTrack = (e) => {
    e.preventDefault();
    setShowToast(false);
    setErrorToast(false);
    setIsTracking(false);

    const trimmedInput = trackingNumber.trim();

    if (!trimmedInput) {
      setErrorToast(true);
      return;
    }

    // Simulate loading
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsTracking(true);
      setShowToast(true);
    }, 1000);
  };

  const handleReset = () => {
    setIsTracking(false);
    setTrackingNumber('');
    setShowToast(false);
    setErrorToast(false);
    
    // Auto focus the input when resetting
    const inputEl = document.getElementById('tracking-number');
    if (inputEl) {
      inputEl.focus();
    }
  };

  return (
    <main className="track-page">
      {/* Hero Section */}
      <section className="track-hero">
        <div className="container">
          <h1 className="track-heading">TRACK YOUR SHIPMENT</h1>
          <p className="track-subtitle">
            Enter your tracking number to see the latest status and location of your shipment.
          </p>

          <div className="track-search-container">
            <form className="track-form" onSubmit={handleTrack}>
              <div className="track-input-group">
                <label htmlFor="tracking-number" className="track-input-label">
                  Tracking Number
                </label>
                <input 
                  id="tracking-number"
                  type="text" 
                  className="track-input"
                  placeholder="e.g. LX-20481"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                />
              </div>
              <div className="track-btn-wrapper">
                <button type="submit" className="track-btn" disabled={isSubmitting}>
                  {isSubmitting ? 'TRACKING...' : 'TRACK SHIPMENT'}
                </button>
              </div>
            </form>
            <p className="track-helper-text">
              Enter the tracking number provided with your shipment confirmation (e.g., LX-20481).
            </p>
          </div>
        </div>
      </section>

      {/* Tracking Result Container */}
      {isTracking && (
        <section className="container">
          <div className="track-result-simple">
            <div className="track-result-header-simple">
              <h3>TRACKING REQUEST</h3>
            </div>
            <div className="track-result-body-simple">
              <div className="info-row">
                <span className="info-label">Tracking Number:</span>
                <span className="info-value">{trackingNumber.trim()}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Status:</span>
                <span className="info-status">Request Received</span>
              </div>
              <div className="info-message">
                "Our logistics team is processing your tracking request."
              </div>
            </div>
            
            <div className="track-footer-simple">
              <button className="btn-track-another" onClick={handleReset}>
                <RefreshCw size={18} />
                TRACK ANOTHER SHIPMENT
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Success Toast */}
      <div className={`track-custom-toast success ${showToast ? 'show' : ''}`}>
        <CheckCircle2 size={24} className="toast-check-icon" />
        <div className="toast-content">
          <span className="toast-title">Tracking request submitted!</span>
          <span className="toast-desc">{trackingNumber.trim()}</span>
        </div>
      </div>

      {/* Error Toast */}
      <div className={`track-custom-toast error ${errorToast ? 'show' : ''}`}>
        <div className="toast-content">
          <span className="toast-title">Please enter your tracking number.</span>
        </div>
      </div>
    </main>
  );
};

export default TrackShipment;
