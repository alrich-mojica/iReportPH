import { useState,useEffect } from 'react';
import './Accounts.css'
import CreateAccount from './CreateAccount';
import { useLocation } from 'react-router-dom';
import axios from 'axios'

function Accounts() {
  const [officers, setOfficers] = useState([])
  const [selectedBranch,setSelectedBranch] = useState('All Branch');
  const [search,setSearch] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  //const location = useLocation();
  //const badgeID = location.state?.badgeID;
  const [actives, setActives] = useState([]);

  useEffect(()=>{
    axios.get(`http://localhost:3333/activeofficer`)
      .then(res => setActives(res.data))
      .catch((err => console.log(err)))
  });  

  

  useEffect(()=>{
    axios.get(`http://localhost:3333/officers`, {params: {selectedBranch}})
      .then(res => setOfficers(res.data))
      .catch((err => console.log(err)))
  });   
  
    return (
     <div className="container">
       <div className="card">
        <div className="fr">
          <h2 className="title">Account Manager</h2> <hr/>
          <button className="create-btn" onClick={() => setShowPopup(true)}>
            Create Officer Accounts
          </button>
          <select name="BRANCH" className='branchSelect' onChange={(e)=> setSelectedBranch(e.target.value)}>
            <option value="All Branch">All Branch</option>
            <option value="Trece Branch">TRECE BRANCH</option>
            <option value="Dasma Branch">DASMA BRANCH</option>
          </select>
        </div>
        {showPopup && (
            <CreateAccount onClose={() => setShowPopup(false)} onLoginSuccess={() => setShowPopup(false)}/>
          )}

        
         <div className="officerAccount"> 
 
         <table>
            <thead>
              <tr>
                <th>Badge Number</th>
                <th>Name</th>
                <th>Email</th>
              </tr>
            </thead>
            
            <tbody>
              {officers.map(acc => ( 
                 acc.badgeID  !=="A-1111" && ( <>
                <tr key={acc.badgeID}>
                  <td>{acc.badgeID}</td>
                  <td>{acc.name}</td>
                  <td>{acc.email}</td>
                  <td><div className={actives.find(active => active.badgeID === acc.badgeID)  ? 'status_actice':'status_offline'}>
                    </div></td>
                </tr> </>)
              ))}
            </tbody>
          </table>

         </div>
       </div>
     </div>
   );
 };
 
 export default Accounts;