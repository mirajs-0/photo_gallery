import { useState, useEffect } from 'react';
import Button from '../common/Button';
import '../../styles/ServiceBooking.css';

const ServiceBooking = () => {
  const [services, setServices] = useState([
    { id: 1, name: 'Portrait Photography', price: 250, duration: 2 },
    { id: 2, name: 'Event Photography', price: 500, duration: 4 },
    { id: 3, name: 'Landscape Photography', price: 300, duration: 3 },
    { id: 4, name: 'Wedding Photography', price: 1200, duration: 8 }
  ]);

  const [formData, setFormData] = useState({
    service_id: '',
    event_date: '',
    location: '',
    notes: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    if (formData.service_id) {
      const selected = services.find((s) => s.id === parseInt(formData.service_id));
      if (selected) {
        setTotalPrice(selected.price);
      }
    }
  }, [formData.service_id, services]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.service_id) newErrors.service_id = 'Please select a service';
    if (!formData.event_date) newErrors.event_date = 'Please select a date';
    if (!formData.location.trim()) newErrors.location = 'Location is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'service_id' ? value : value
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setSubmitSuccess(true);
      setFormData({ service_id: '', event_date: '', location: '', notes: '' });
      setTotalPrice(0);

      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      setErrors({ submit: 'Booking failed. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="service-booking" onSubmit={handleSubmit}>
      {submitSuccess && (
        <div className="success-message">
          Booking request submitted! We'll contact you soon to confirm.
        </div>
      )}

      {errors.submit && (
        <div className="error-message">{errors.submit}</div>
      )}

      <div className="form-group">
        <label htmlFor="service">Select Service *</label>
        <select
          id="service"
          name="service_id"
          value={formData.service_id}
          onChange={handleChange}
          required
        >
          <option value="">-- Choose a Service --</option>
          {services.map((service) => (
            <option key={service.id} value={service.id}>
              {service.name} - ${service.price}
            </option>
          ))}
        </select>
        {errors.service_id && <span className="error-message">{errors.service_id}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="event_date">Event Date *</label>
        <input
          type="date"
          id="event_date"
          name="event_date"
          value={formData.event_date}
          onChange={handleChange}
          required
        />
        {errors.event_date && <span className="error-message">{errors.event_date}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="location">Location *</label>
        <input
          type="text"
          id="location"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Event Location"
          required
        />
        {errors.location && <span className="error-message">{errors.location}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="notes">Special Requests</label>
        <textarea
          id="notes"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          placeholder="Any special requests or details..."
          rows={4}
        />
      </div>

      {totalPrice > 0 && (
        <div className="price-summary">
          <strong>Estimated Price: ${totalPrice.toFixed(2)}</strong>
        </div>
      )}

      <Button
        text={isSubmitting ? 'Submitting...' : 'Book Now'}
        variant="primary"
        type="submit"
        disabled={isSubmitting}
        loading={isSubmitting}
      />
    </form>
  );
};

export default ServiceBooking;
