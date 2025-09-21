import React from 'react';
import './Navbar.css';

export default function Navbar({ title }) {
  return (
    <header className="navbar">
      <h1 className="navbar-text">{title}</h1>
    </header>
  );
}