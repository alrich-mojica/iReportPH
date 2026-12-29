import { useState } from 'react';
import React from 'react';
import './App.css'
import { useNavigate } from 'react-router-dom';
import Login from './LOGIN';
function LandingPage() {
const navigate = useNavigate();
  const [click, setClick] = useState(0);
  const [showPopup, setShowPopup] = useState(false);

  return ( <>
    <nav className="navstyle">
      <table>
        <tbody>
          <tr>
            <td>
              <img className='HqLogo'
                src="E-Blotter_LogoText_White.png" alt="logo" style={{ height: '80px', margin: '0px 30px' }}/>

            </td>
            <td>
              <button className='navlink' style={{ margin: '5px -20px' }} onClick={()=>setShowPopup(true)}>LOGIN</button>
            </td>
          </tr>
        </tbody>
      </table>

    </nav>
    
    {showPopup && (
            <Login onClose={() => setShowPopup(false)} onLoginSuccess={() => setShowPopup(false)}/>
          )}

    <main style = {{padding: "250px 20px",color: "black", fontFamily: "Arial, sans-serif"}}>

            <img src="../public/police-image.png" alt="images" style={{float: "right", marginTop: "-160px", height:"700px"}}/>
            <p style={{fontSize: "40px", margin: "0",fontStyle: "italic", display: "inline"}}>Welcome to iReportPH</p><br/>
            <h1 style = {{fontSize: "100px", margin: "0",fontWeight: "900", display: "inline"}}>Headquarters</h1><br/>
            <p style={{fontSize: "40px", fontStyle: "italic", margin: "0", display: "inline"}}>Electronic Blotter System</p>
        </main>

    <footer className='footer'>
        <table style = {{width: "80%", height: "100%", margin: "0px auto"}}>
            <tr>
                <td>  
                    <p style={{fontSize: "20px", textAlign: "center", color: "white", margin: "0", fontStyle: "italic"}}>© {new Date().getFullYear()} iReportPH Headquarter. All Rights Reserved </p>
                </td>
            </tr>
        </table>
    </footer>
    </> );
}

export default LandingPage;
