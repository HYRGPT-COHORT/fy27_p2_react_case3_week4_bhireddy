import React, { useMemo, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    mobile: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = (values) => {
    const next = {};

    if (!values.name.trim()) next.name = 'Name is required.';
    else if (values.name.trim().length < 6) next.name = 'Name must be at least 6 characters.';
    else if (!/^[A-Za-z\s]+$/.test(values.name.trim())) next.name = 'Letters only allowed.';

    if (!values.email.trim()) next.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) next.email = 'Enter a valid email.';

    if (!values.password) next.password = 'Password is required.';
    else if (values.password.length < 8) next.password = 'Minimum 8 characters required.';
    else if (!/[A-Z]/.test(values.password)) next.password = 'Must contain an uppercase letter.';
    else if (!/[a-z]/.test(values.password)) next.password = 'Must contain a lowercase letter.';
    else if (!/[0-9]/.test(values.password)) next.password = 'Must contain a number.';
    else if (!/[^A-Za-z0-9]/.test(values.password)) next.password = 'Must contain a special character.';

    if (!values.mobile.trim()) next.mobile = 'Mobile number is required.';
    else if (!/^\d{10}$/.test(values.mobile.trim())) next.mobile = 'Mobile number must contain exactly 10 digits.';

    return next;
  };

  const isValid = useMemo(() => Object.keys(validate(form)).length === 0, [form]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextForm = { ...form, [name]: value };
    setForm(nextForm);
    setErrors(validate(nextForm));
    setServerError('');
  };

  const getErrorMessage = (err) => {
    const data = err.response?.data;

    if (!data) return err.message || 'Registration failed.';

    if (typeof data === 'string') return data;

    if (data.message) return data.message;

    if (data.title) return data.title;

    if (data.errors) {
      const firstKey = Object.keys(data.errors)[0];
      if (firstKey && data.errors[firstKey]?.length > 0) {
        return data.errors[firstKey][0];
      }
    }

    return JSON.stringify(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    try {
      setLoading(true);

      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
        mobile: form.mobile,
      };

      await api.post('/User/register', payload);

      navigate('/login');
    } catch (err) {
      console.log('REGISTER ERROR:', err);
      console.log('STATUS:', err.response?.status);
      console.log('DATA:', err.response?.data);

      setServerError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-6 col-md-8">
        <div className="card">
          <div className="card-body p-4">
            <h2 className="section-title mb-3">Register</h2>

            {serverError && <div className="alert alert-danger">{serverError}</div>}

            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  className="form-control"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                />
                {errors.name && <div className="text-danger small mt-1">{errors.name}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  className="form-control"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                />
                {errors.email && <div className="text-danger small mt-1">{errors.email}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                />
                {errors.password && <div className="text-danger small mt-1">{errors.password}</div>}
              </div>

              <div className="mb-4">
                <label className="form-label">Mobile</label>
                <input
                  className="form-control"
                  name="mobile"
                  value={form.mobile}
                  onChange={handleChange}
                />
                {errors.mobile && <div className="text-danger small mt-1">{errors.mobile}</div>}
              </div>

              <button className="btn btn-success w-100" type="submit" disabled={!isValid || loading}>
                {loading ? 'Registering...' : 'Register'}
              </button>

              <div className="text-center mt-3">
                Already have an account? <Link to="/login">Login</Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
