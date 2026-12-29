import { useState,useEffect } from 'react';
import {LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer} from 'recharts';
import './Analytics.css';
import axios from 'axios'

function Analytics(){
    
    const [cases,setCases] = useState([{name:'',case:''}]);
   
  useEffect(()=>{
    axios.get(`http://localhost:3333/reports/analytics`)
      .then(res => setCases(res.data))
      .catch((err => console.log(err)))
  },[]);
  const [total,setTotal] = useState(0);
useEffect(()=>{
      axios.get('http://localhost:3333/totalreports')
        .then(res => setTotal(res.data.total))
        .catch((err => console.log(err)))
    })
    return(
      <div className="chart-container">
        <div className="total">Total: {total}</div>
        <h2 className="chart-title">Reported Cases</h2>
        <ResponsiveContainer width="100%" height="90%">
        <LineChart data={cases} margin={{ top: 50, right: 50, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="total_case" stroke="#00ADB5" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
      </div>
    )
  }
  export default Analytics;