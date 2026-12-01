import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Import internal image
import profile from './images/profile.jpg';

function App() {

  // Variables
  const personName = "Glen";
  const description = "I am a Computer Science graduate interested in technology and web development.";

  console.log("React app started");

  return (

    <div className="container d-flex justify-content-center align-items-center min-vh-100">

      <div className="profile-card text-center">

        <h2>{personName}</h2>

        <p>{description}</p>

        {/* Internal Image */}
        <img
          src={profile}
          alt="Internal Profile"
          className="img-fluid profile-image"
        />

        {/* External Image */}
        <img
          src="https://i.pravatar.cc/300"
          alt="External Profile"
          className="img-fluid profile-image mt-3"
        />

      </div>

    </div>

  );
}

export default App;