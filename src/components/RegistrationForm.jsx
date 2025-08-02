import React, { useState, useEffect } from 'react';

const RegistrationForm = () => {
  const [form, setForm] = useState(() => {
    return JSON.parse(localStorage.getItem('formData')) || {
      name: '',
      email: '',
      phone: ''
    };
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    localStorage.setItem('formData', JSON.stringify(form));
  }, [form]);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required.';
    if (!form.email.includes('@')) newErrors.email = 'Enter a valid email.';
    if (form.phone.length < 10) newErrors.phone = 'Enter a valid phone number.';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
    } else {
      alert('Registration submitted successfully!');
      localStorage.removeItem('formData');
      setForm({ name: '', email: '', phone: '' });
      setErrors({});
    }
  };

  return (
    <section id="register" className="form-section">
      <h1 className="form-title">Register for the Conference</h1>
      <div className="form-image-wrapper">
        <form onSubmit={handleSubmit} noValidate>
          <input
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          {errors.name && <span className="error">{errors.name}</span>}

          <input
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          {errors.email && <span className="error">{errors.email}</span>}

          <input
            type="tel"
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          {errors.phone && <span className="error">{errors.phone}</span>}

          <button type="submit" className='submit-btn'>Submit</button>
        </form>
        <div className="side-image">
          <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=500&q=80" alt="Tech Conference" />
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;