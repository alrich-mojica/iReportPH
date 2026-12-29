import { useState } from 'react';
import './CreateComplainantAccount.css'
import axios from 'axios'

function CreateComplainantAccount({ onClose, onLoginSuccess }) {
    const [fullname, setFullname] = useState('');
    const [email, setEmail] = useState('');
    const [location, setLocation] = useState('');
    const [sex, setSex] = useState('Male');

  
    const handleSubmit = (e) => {
      e.preventDefault();
      onLoginSuccess();
      axios.post('http://localhost:4444/complainant', {fullname,email,sex,location})
        .then(res => {onLoginSuccess(); alert('Complainant Account Created')})
        .catch(err => console.log(err))
    };
  
    return (
      <div className="overlayStyle">
        <div className="popupStyle">
          <h2 style={{ color: "white" }}>Create Complainant Account</h2>
          <form onSubmit={handleSubmit} style={{ textAlign: "left" }}>
  
            <label style={{ color: "white" }}>Full Name:</label><br />
            <input
              required
              type="text"
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
              placeholder="Enter Full Name"
              className="inputStyle"/><br />
  
            <label style={{ color: "white" }}>Email:</label><br />
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Email"
              className="inputStyle"/><br />
  
            <label style={{ color: "white" }}>Location:</label><br />
            <input
              required
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter Location"
              className="inputStyle"
            /><br />
            <label style={{ color: "white" }}>Sex:</label><br />
            <select id="branch" name="branch" className="inputStyle" onChange={(e) => setSex(e.target.value)} value={sex} required>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>

            <button type="submit" className= "createAccountBtn" id='btn'>Create Account</button>
            <button type="button" className= "closeBtn" id='btn' onClick={onClose}>Cancel</button>
          </form>
        </div>
      </div>
    );
  }
  
  
  export default CreateComplainantAccount;