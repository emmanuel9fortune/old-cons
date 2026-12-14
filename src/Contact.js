
import React, { useState } from 'react';
import Header from './Header';
import Bottom from './Bottom';
import './contact.css';

import { db } from './firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

function Contact() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState({
    type: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() ||
        !formData.email.trim() ||
        !formData.phone.trim() ||
        !formData.message.trim()) {

      setStatus({
        type: 'error',
        message: 'Please fill in all fields.'
      });

      return;
    }

    try {
      setLoading(true);
      setStatus({ type: '', message: '' });

      await addDoc(collection(db, 'contact_messages'), {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        message: formData.message.trim(),
        createdAt: serverTimestamp()
      });

      setStatus({
        type: 'success',
        message: 'Your message has been sent successfully!'
      });

      setFormData({
        name: '',
        email: '',
        phone: '',
        message: ''
      });

    } catch (error) {
      console.error('Error submitting contact form:', error);

      setStatus({
        type: 'error',
        message: 'Something went wrong. Please try again.'
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='contact'>
      <Header />

      <div className='contacthd'>
        <h1>Contact us</h1>
        <div className='abtshd'></div>
      </div>

      <div className='contact_body'>

        <div className='comp'>
          <h1>Head Office</h1>

          <h3>Location</h3>
          <p>
            HQ OFFICE: 163-10 Sareung-ro, Jingeon-eup,
            Namyangju-si, Gyeonggi-do, South Korea
          </p>

          <h3>Contact info</h3>
          <p>allendeliverycourierservice@gmail.com</p>
          <p>+12146398281</p>
        </div>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Full name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Write a message"
            value={formData.message}
            onChange={handleChange}
            required
          />

          {status.message && (
            <p className={`form-status ${status.type}`}>
              {status.message}
            </p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? 'SENDING...' : 'SUBMIT'}
          </button>

        </form>

      </div>

      <Bottom />
    </div>
  );
}

export default Contact;
