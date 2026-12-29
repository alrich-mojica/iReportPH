import { useState } from 'react';
import React from 'react';
import './App.css'
import Reports from './Reports';
import Analytics from './Analytics';
import Accounts from './Accounts';
import BackupReports from './BackupReports';
import { useNavigate,useLocation } from 'react-router-dom';

function App() {
  const navigate = useNavigate();
   const location = useLocation();
  const badgeID = location.state?.badgeID;

  if(!badgeID) setInterval(()=>{alert('access denied')},1000);
  const [click, setClick] = useState(2);

  return ( <>
    <nav className="navstyle">
      <table>
        <tbody>
          <tr>
            <td>
              <img className='HqLogo'
                src="E-Blotter_LogoText_White.png" alt="logo"
                style={{ height: '50px', margin: '20px 30px 10px' }}/>
              
            </td>
             <td style={{ fontSize: '25px', fontWeight: 'bold'}}>HEADQUARTERS</td>

            <td>
              <button className='navlink' onClick={()=>setClick(1)} id={click==1?'clicked':'notClick'} >ANALYTICS</button>
            </td>
            <td>
              <button className='navlink' onClick={()=>setClick(2)} id={click==2?'clicked':'notClick'} >ACCOUNTS</button>
            </td>
            <td>
              <button className='navlink' onClick={()=>setClick(3)} id={click==3?'clicked':'notClick'}>REPORTS</button>
            </td>
            <td>
              <button className='navlink' onClick={()=>setClick(4)} id={click==4?'clicked':'notClick'}>BACKUP REPORTS</button>
            </td>
            <td>
              <button className='navlink' onClick={()=>navigate('/')}>LOGOUT</button>
            </td>
          </tr>
        </tbody>
      </table>
    </nav>
    
    {click == 1 && <Analytics/>}
    {click == 2 && <Accounts/>}
    {click == 3 && <Reports/>}
    {click == 4 && <BackupReports/>}

    <footer className='footer'>
        <table style = {{width: "80%", height: "100%", margin: "0px auto"}}>
            <tr>
                <td>  
                    <p style={{fontSize: "20px", textAlign: "center", color: "white", margin: "0", fontStyle: "italic"}}>© {new Date().getFullYear()} iReportPH. All Rights Reserved </p>
                </td>
            </tr>
        </table>
    </footer>
    </> );
}

export default App;
