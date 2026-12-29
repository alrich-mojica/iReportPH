import { useState } from 'react';
import './CreateAccount.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';

function Login({ onClose, onLoginSuccess }) {
    const [badgeID, setBadgeID] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
  
    const handleSubmit = (e) => {
      e.preventDefault();
      axios.get(`http://localhost:3333/officers/a`,{params: {badgeID}})
      .then(res => {
        const data = res.data;
        if(data.badgeID == badgeID && data.password == password){
          //navigate("/dashboard");
          navigate("/App", { state: { badgeID } });
        } else {
          alert('wrong password')
        }
      })
      .catch(err => alert('no account'))
    };
  
    return (
      <div className="overlayStyle">
        <div className="popupStyle">
          <h2 style={{ color: "white" }}>Welcome, Officer</h2>
          <form onSubmit={handleSubmit} style={{ textAlign: "left" }}>
           <label style={{ color: "white" }}>Badge Number:</label><br />
            <input
              required
              type="text"
              value={badgeID}
              onChange={(e) => setBadgeID(e.target.value)}
              placeholder="Enter Badge Number"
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

            <button type="submit" className= "createAccountBtn" id='btn'>LOGIN</button>
            <button type="button" className= "closeBtn" id='btn' onClick={onClose}>Cancel</button>
          </form>
        </div>
      </div>
    );
  }
  
  
  export default Login;