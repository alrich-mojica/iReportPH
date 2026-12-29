import './FullDetails.css'
import { useState,useRef } from 'react';
import UploadImage from './UploadImage';
import axios from 'axios';

function FullDetails({cancel,reportData}) {
  
  const [report, setReport] = useState(reportData);
  const [edit, setEdit] = useState(true);
  const complainantOldName = useRef(report.complainant_name);
  const complaineeOldName = useRef(report.complainee_name);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setReport(prev => ({...prev, [name]: value }));
  };

  const update = (e) => {
    e.preventDefault(); 
    if (!edit) {
      if (confirm("Are you sure you want to save changes?")) {
        const {
          complainant_name: complainantFullName,
          complainee_name: complaineeFullName,
          complainant_sex,
          complainee_sex,
          incident_location: incidentLocation,
          complainant_location: complainantLocation,
          complainee_location: complaineeLocation,
          type_of_incident: typeOfIncident,
          date_of_incident: dateOfIncident,
          incident_details: incidentDetails,
          reportsID
        } = report;
  
        axios.put(`http://localhost:4444/reports`, {
          complainantOldName: complainantOldName.current, complaineeOldName: complaineeOldName.current, complainantFullName,
          complaineeFullName,reportsID, complainant_sex,complainee_sex,incidentLocation,
          complainantLocation,complaineeLocation,typeOfIncident,dateOfIncident,incidentDetails})
        .then(res => {alert('Report updated');  })
        .catch(err => {
          console.error(err);
          alert('Failed to update report');
        });
      }
    }
    setEdit(!edit); 
  };
  
  
  return(<>
  <div className="fd">
      <div className="D-Rigth">
        <form className='form'>
          <fieldset disabled={edit}>
          <h3>Full Details</h3> <hr/>
          <div className="top"> <div>
          <div className='D-1'> 
            <label>
              <h6> Complainant Full Name</h6>
              <input style={{width: '20vw'}} type="text" placeholder="Enter Complainant Full Name" className='D-input'  
                value={report.complainant_name} name="complainant_name"   onChange={handleChange}/>
            </label>
            <div className="gender-options">
              <label className="radio-label">
                <input type="radio" name="complainant_sex" value="Male"  checked={report.complainant_sex === 'Male'}   onChange={handleChange}/> <span>Male</span>
              </label>
              <label className="radio-label">
                <input type="radio" name="complainant_sex" value="Female"  checked={report.complainant_sex === 'Female'}   onChange={handleChange}/> <span>Female</span>
              </label>
            </div>
          </div>
          <div className='D-1'>
            <label>
              <h6> Complainee Full Name</h6>
              <input style={{width: '20vw'}} type="text" placeholder="Enter Complainee Full Name" className='D-input'  
                value={report.complainee_name} name="complainee_name"  onChange={handleChange}/>
            </label>
            <div className="gender-options">
              <label className="radio-label">
                <input type="radio" name="complainee_sex" value="Male" checked={report.complainee_sex === 'Male'}  onChange={handleChange}/> <span>Male</span>
              </label>
              <label className="radio-label">
                <input type="radio" name="complainee_sex" value="Female"  checked={report.complainee_sex === 'Female'}   onChange={handleChange}/> <span>Female</span>
              </label>
            </div>
          </div></div>
          <UploadImage/>
          </div>
          <label>
            <h6>Complainant Location</h6>
            <input style={{width: '42vw'}} type="text" placeholder="Enter Complainant Location" className='D-input'  
              value={report.complainant_location} name='complainant_location'  onChange={handleChange}/>
          </label>
          <label>
            <h6>Complainee Location</h6>
            <input style={{width: '42vw'}} type="text" placeholder="Enter Complainee Location" className='D-input'  
              value={report.complainee_location} name='complainee_location'  onChange={handleChange}/>
          </label>
          <label>
            <h6>Incident Location</h6>
            <input style={{width: '42vw'}} type="text" placeholder="Enter Incident Location" className='D-input'  
              value={report.incident_location} name='incident_location' onChange={handleChange}/>
          </label>
          <div className='D-1'>
            <label>
              <h6>Type of Incident</h6>
              <select name="type_of_incident" className='D-input' style={{width: '20vw'}}  value={report.type_of_incident}  onChange={handleChange}>
                <option value="assault">Assault</option>
                <option value="theft">Theft</option>
                <option value="missing person">Missing Person</option>
                <option value="Suspicious Person">Suspicious Person</option>
                <option value="Sexual Assault">Sexual Assault</option>
                <option value="other">other</option>
              </select>
            </label>
            <label>
              <h6>Date of Incident</h6>
              <input style={{width: '20vw'}} type="Date" min="2020-01-01" max="2030-12-31" className='D-input' value={report.date_of_incident?.slice(0, 10)} name='date_of_incident' onChange={handleChange}/>
            </label>
          </div>
          <label>
            <h6>Incident Details</h6>
            <textarea rows="5" cols="50" placeholder="Describe what happened..." className='D-input' style={{resize: 'none', width: '42vw', height:'15vh'}}
              value={report.incident_details} name='incident_details'  onChange={handleChange}></textarea>
          </label> <br />
          
          </fieldset>
          <button className="submit-button" onClick={(e) => {e.preventDefault(); cancel()}}>Cancel</button>
         {/* <button className="edit-button" onClick={update}>{edit ? 'Edit':'Save'}</button>*/}
        </form>
      </div>
      </div>
  </>)

}

export default FullDetails;