import { useState } from 'react';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css'
import AddReport from './AddReport';
import Reports from './Reports';
import axios from 'axios';


function Dashboard() {
  const navigate = useNavigate();
  const [click, setClick] = useState(1);

  const kalick = () =>{

    axios.delete(`http://localhost:5555/activeofficer`)
            .then(res=>console.log('active'))
            .catch(err=>console.log(err));
    navigate('/');
  }

  return ( <>
    <nav className="navstyle">
      <table>
        <tbody>
          <tr>
            <td>
              <img
                src="E-Blotter_LogoText_White.png" alt="logo"
                style={{ height: '50px', margin: '5px 30px' }}/>
            </td>
            <td style={{ fontSize: '25px', fontWeight: 'bold'}}>DASMARIÑAS</td>
            <td>
              <button className='navlink' onClick={()=>setClick(1)} id={click==1?'clicked':'notClick'} >ADD REPORT</button>
            </td>
            <td>
              <button className='navlink' onClick={()=>setClick(2)} id={click==2?'clicked':'notClick'}>REPORTS</button>
            </td>
            <td>
              <button className='navlink' onClick={kalick}>LOGOUT</button>
            </td>
          </tr>
        </tbody>
      </table>
    </nav>
    <div className="addReport" style={{display: 'flex',justifyContent: 'center'}}>
      {click == 1 && <AddReport/>}
    </div>
    
    {click == 2 && <Reports/>}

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

export default Dashboard;
