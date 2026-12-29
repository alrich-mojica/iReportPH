import { useState,useEffect } from 'react';
import './reports.css'
import FullDetails from './FullDetails';
import axios from 'axios'

function Reports() {
   const [users, setUsers] = useState([])
     const [selectedBranch,setSelectedBranch] = useState('All Branch');
  useEffect(()=>{
    axios.get(`http://localhost:3333/reports`,{params: {selectedBranch}})
      .then(res => setUsers(res.data))
      .catch((err => console.log(err)))
  });

  //,[selectedBranch]


   const [reportDat,setReportDat] = useState({});

   const [search,setSearch] = useState();
    const [viewFullDetails, setViewFullDetails] = useState(false);
    const Reports = search ? users.filter(report => new RegExp(`^${search}`, 'i').test(report.complainee_name)): users;

   const fullD = (id) =>{
    setViewFullDetails(true);
    const fd = users.find(r => r.reportsID === id);
    setReportDat(fd)
   }
   return (<>
    {viewFullDetails && <FullDetails cancel={()=>{setViewFullDetails(false)}} reportData={reportDat}/>}
     <div className="container">
       <div className="card">
        <div className="fr">
          <h2 className="title">Blotter Report</h2> 
          <input className='search' type="text" placeholder='Search Report' onChange={(e)=> setSearch(e.target.value)}/>
          <select name="BRANCH" className='branchSelect' onChange={(e)=> setSelectedBranch(e.target.value)}>
            <option value="All Branch">All Branch</option>
            <option value="Trece Branch">Trece Branch</option>
            <option value="Dasma Branch">Dasma Branch</option>
          </select>
        </div>
        
         <div className="officerAccount">  <hr/>
 
           <table>
             <thead>
               <tr>
                 <th>#</th>
                 <th>Complainee Name</th>
                 <th>Incident Location</th>
                 <th>Type of Incident</th>
                 <th>Full Details</th>
               </tr>
             </thead>
             
             <tbody>
                {Reports.map(report => ( 
                 <tr key={report.reportsID}>
                   <td>{report.reportsID}</td>
                   <td>{report.complainee_name}</td>  
                   <td>{report.incident_location}</td>
                   <td>{report.type_of_incident}</td>
                   <td><button className='fullDetails' onClick={()=>fullD(report.reportsID)}>Full details</button></td>
                 </tr>
               ))}
             </tbody>
           </table>
         </div>
       </div>
     </div>
   </>);
 };
 
 export default Reports;