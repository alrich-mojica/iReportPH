import { useState,useEffect } from 'react';
import './reports.css'
import FullDetails from './FullDetails';
import axios from 'axios'

function Reports() {
    const [users, setUsers] = useState([])
  useEffect(()=>{
    axios.get(`http://localhost:3333/backup_reports`)
      .then(res => setUsers(res.data))
      .catch((err => console.log(err)))
  });
  
   const [reportDat,setReportDat] = useState({});

   const [search,setSearch] = useState();

   const [viewFullDetails, setViewFullDetails] = useState(false);

   const fullD = (id) =>{
    setViewFullDetails(true);
    const fd = users.find(r => r.reportsID === id);
    setReportDat(fd)
   }

   const restoreBtn = (id) =>{
    if(confirm('confirm restore')){
    axios.delete('http://localhost:3333/backup_reports', {params: {id}})
      .then(res => alert(`report restored`))
      .catch(err=>console.log(err))
    }
   }

   const Reports = search ? users.filter(report => new RegExp(`^${search}`, 'i').test(report.complainee_name)): users;  
   
 
   return ( <>
      {viewFullDetails && <FullDetails cancel={()=>{setViewFullDetails(false)}} reportData={reportDat}/>}
     <div className="container">
       <div className="card">
        <div className="fr">
          <h2 className="title">Blotter Report</h2>
          <input className='search' type="text" placeholder='Search Report' onChange={(e)=> setSearch(e.target.value)}/>
        </div>
         <div className="officerAccount"> <hr/>
           <table>
             <thead>
               <tr>
                 <th>#</th>
                 <th>Complainee Name</th>
                 <th>Date</th>
                 <th>Branch Name</th>
                 <th>Full Details</th>
                 
               </tr>
             </thead>
             <tbody>
               {Reports.map(report => (
                 <tr key={report.reportsID}>
                   <td>{report.reportsID}</td>
                   <td>{report.complainee_name}</td>
                   <td>{report.backup_time}</td>
                   <td>{report.branch_name}</td>
                   <td><button className='fullDetails' onClick={()=>fullD(report.reportsID)}>Full details</button></td>
                   <td><img  className='delBtn'  onClick={()=>restoreBtn(report.reportsID)} src='restore.png' title='Restore'></img></td>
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