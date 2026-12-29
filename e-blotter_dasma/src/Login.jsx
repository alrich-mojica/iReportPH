import { useState } from 'react';
import './Login.css';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'

function Login() {
  const navigate = useNavigate();
  const [badgeID, setBadgeID] = useState('');
  const [password, setPassword] = useState('');
 

  const login = (e) =>{
    e.preventDefault();
    axios.get(`http://localhost:5555/officers`,{params: {badgeID}})
      .then(res => {
        const data = res.data;
        if(data.badgeID == badgeID && data.password == password){
          //navigate("/dashboard");
          navigate("/dashboard", { state: { badgeID } });
          axios.post(`http://localhost:5555/activeofficer`,{ badgeID })
            .then(res=>console.log('active'))
            .catch(err=>console.log(err));
        } else {
          alert('no account')
        }
      })
      .catch(err => alert('no account'))
  }

  return (
    <>
      <div className="login-container">
        <img className='logo' src="E-Blotter_LogoText_Black.png" alt="" />
        <form className="login-inner" onSubmit={login}>
          <h2 className="login-title">Log  In</h2>
          <input type="text" placeholder="Badge Number" className="login-input" required value={badgeID} onChange={(e)=>setBadgeID(e.target.value)}/><br />
          <input type="password" placeholder="Password" className="login-input password" required value={password} onChange={(e)=>setPassword(e.target.value)}/><br />
          
          <button className="login-button" >Log In</button>
          
        </form>
      </div>
    </>
  );
}

export default Login;
