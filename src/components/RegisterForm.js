// src/components/RegisterForm.js
import React from 'react';
import { useForm } from '../hooks/useForm';

const RegisterForm = () => {
  const { values, handleChange, resetForm } = useForm({ username: '', email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Registration Data:', values);
    resetForm();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="username" value={values.username} onChange={handleChange} placeholder="Username" />
      <input name="email" value={values.email} onChange={handleChange} placeholder="Email" />
      <input name="password" value={values.password} onChange={handleChange} placeholder="Password" />
      <button type="submit">Register</button>
    </form>
  );
};

export default RegisterForm;
