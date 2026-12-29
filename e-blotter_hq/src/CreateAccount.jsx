import { useState } from 'react';
import './CreateAccount.css'
import axios from 'axios'

function CreateAccount({ onClose, onLoginSuccess }) {
    const [badgeNumber, setBadgeNumber] = useState('');
    const [fullname, setFullname] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [branch, setBranch] = useState('Trece Branch');
  
    const handleSubmit = (e) => {
      e.preventDefault();
      axios.post('http://localhost:3333/officers', {fullname,email,password,branch})
        .then(res => {onLoginSuccess(); alert('Account Created')})
        .catch(err => console.log(err))
    };
  
    return (
      <div className="overlayStyle">
        <div className="popupStyle">
          <h2 style={{ color: "white" }}>Create Officer Account</h2>
          <form onSubmit={handleSubmit} style={{ textAlign: "left" }}>
           {/* <label style={{ color: "white" }}>Badge Number:</label><br />
            <input
              required
              type="text"
              value={badgeNumber}
              onChange={(e) => setBadgeNumber(e.target.value)}
              placeholder="Enter Badge Number"
              className="inputStyle"/><br />*/}
  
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
  
            <label style={{ color: "white" }}>Password:</label><br />
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Password"
              className="inputStyle"
            /><br />
            <label style={{ color: "white" }}>Assign To:</label><br />
            <select id="branch" name="branch" className="inputStyle" onChange={(e) => setBranch(e.target.value)} value={branch} required>
              <option value="Trece Branch">Trece Branch</option>
              <option value="Dasma Branch">Dasma Branch</option>
            </select>

            <button type="submit" className= "createAccountBtn" id='btn'>Create Account</button>
            <button type="button" className= "closeBtn" id='btn' onClick={onClose}>Cancel</button>
          </form>
        </div>
      </div>
    );
  }
  
  
  export default CreateAccount;