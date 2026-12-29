import './AddReport.css'
import { useState,useRef } from 'react';
import UploadImage from './UploadImage';
import axios from 'axios'
import { useLocation } from 'react-router-dom';
import CreateComplainantAccount from './CreateCompalinantAccount';
import CreateComplaineeAccount from './CreateCompalineeAccount';

function AddReport() {

  const location = useLocation();
  const badgeID = location.state?.badgeID;

  if(!badgeID) setInterval(()=>{alert('access denied')},1000);
//  console.log(badgeID);

  const [showPopup, setShowPopup] = useState(false);
  const [showPopup2, setShowPopup2] = useState(false);

  const [reports, setReports] = useState({
    badgeID: badgeID,
    complainantFullName: '',
    complaineeFullName: '',
    complainantLocation: '',
    incidentLocation: '',
    incidentDetails: '',
    complainantGender: '',
    complainaneeGender: '',
    typeOfIncident: '',
    dateOfIncident: ''
  });
  
  

  const change = (e) => {
    const { name, value } = e.target;
    setReports(prev => ({...prev, [name]: value }));
  };
  

  const submit = async (e) =>{
    e.preventDefault();
    var complainant = false;
    var complainee = false;
    const complainantFullName = reports.complainantFullName;
    const complaineeFullName = reports.complaineeFullName; 
    await axios.get(`http://localhost:5555/complainant`,{params: {complainantFullName}})
      .then(res=>{setShowPopup(false); complainant=true})
      .catch(err=>{setShowPopup(true); complainant=false});
    await axios.get(`http://localhost:5555/complainee`,{params: {complaineeFullName}})
    .then(res=>{setShowPopup2(false); complainee=true})
    .catch(err=>{setShowPopup2(true); complainee=false});

    if( complainant==true&& complainee==true){
      await axios.post(`http://localhost:5555/reports`,reports)
    .then(res=>{alert('report recorded');
      setReports({
    badgeID: badgeID,
    complainantFullName: '',
    complaineeFullName: '',
    complainantLocation: '',
    incidentLocation: '',
    incidentDetails: '',
    complainantGender: '',
    complainaneeGender: '',
    typeOfIncident: '',
    dateOfIncident: ''
  });
    })
    .catch(err=>{console.log(err)});
    }
  }


  return(<>
      {showPopup2 && <CreateComplaineeAccount onClose={() =>setShowPopup2(false)} onLoginSuccess={() => setShowPopup2(false)} />} 
    {showPopup && <CreateComplainantAccount onClose={() =>setShowPopup(false)} onLoginSuccess={() => setShowPopup(false)} />}

      <div className="D-Rigth">
        <form className='form' onSubmit={submit}>
          <h3>Add Report</h3> <hr/>
          <div className="top"> <div>
          <div className='D-1'> 
            <label>
              <h6> Complainant Full Name</h6>
              <input style={{width: '20vw'}} type="text" placeholder="Enter Complainant Full Name" className='D-input' required 
                value={reports.complainantFullName} name="complainantFullName" onChange={change}/>
            </label>
            {/*<div className="gender-options">
              <label className="radio-label">
                <input type="radio" name="complainantGender" value="male"  onChange={change}/> <span>Male</span>
              </label>
              <label className="radio-label">
                <input type="radio" name="complainantGender" value="female" onChange={change}/> <span>Female</span>
              </label>
            </div>*/}
          </div>
          <div className='D-1'>
            <label>
              <h6> Complainee Full Name</h6>
              <input style={{width: '20vw'}} type="text" placeholder="Enter Complainee Full Name" className='D-input' required 
                value={reports.complaineeFullName} name="complaineeFullName" onChange={change}/>
            </label>
           {/**  <div className="gender-options">
              <label className="radio-label">
                <input type="radio" name="complainaneeGender" value="male" onChange={change}/> <span>Male</span>
              </label>
              <label className="radio-label">
                <input type="radio" name="complainaneeGender" value="female" onChange={change}/> <span>Female</span>
              </label>
            </div>*/}
          </div></div>
          <img className='logo-centers' src="E-Blotter_LogoText_Black.png" alt=""/>
          </div>
          {/*<label>
            <h6>Complainant Location</h6>
            <input style={{width: '42vw'}} type="text" placeholder="Enter Complainant Location" className='D-input' required 
              value={reports.complainantLocation} name='complainantLocation' onChange={change}/>
          </label>*/}
          <label>
            <h6>Incident Location</h6>
            <input style={{width: '42vw'}} type="text" placeholder="Enter Incident Location" className='D-input' required 
              value={reports.incidentLocation} name='incidentLocation' onChange={change}/>
          </label>
          <div className='D-1'>
            <label>
              <h6>Type of Incident</h6>
              <select name="typeOfIncident" className='D-input' style={{width: '20vw'}} onChange={change} value='other'>
                <option value="assault">Assault</option>
                <option value="theft">Theft</option>
                <option value="missing person">Missing Person</option>
                <option value="suspicious person">Suspicious Person</option>
                <option value="sexual assault">Sexual Assault</option>
                <option value="other">other</option>
              </select>
            </label>
            <label>
              <h6>Date of Incident</h6>
              <input style={{width: '20vw'}} type="Date" min="2020-01-01" max="2030-12-31" className='D-input' required value={reports.dateOfIncident} name='dateOfIncident' onChange={change}/>
            </label>
          </div>
          <label>
            <h6>Incident Details</h6>
            <textarea rows="5" cols="50" placeholder="Describe what happened..." className='D-input' style={{resize: 'none', width: '42vw', height:'25vh'}}
              value={reports.incidentDetails} name='incidentDetails' onChange={change}></textarea>
          </label> <br />
          <button className="submitt-button" >Submit</button>
        </form>
      </div>
  </>)

}

export default AddReport;