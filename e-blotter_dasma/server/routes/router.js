const express = require('express');

module.exports = (dasma_branch_db) => {
    const router = express.Router();

    router.route('/officers').get((req,res)=>{
        //const db = req.query.selectedBranch === 'Branch1' ? eblotter_branch1 : eblotter_branch2;
        const badgeID = req.query.badgeID;
        const sql = 'SELECT * FROM officers where badgeID = ?';
        dasma_branch_db.query(sql,[badgeID], (err, result) => {
        if(err) return res.status(500).json(err);
        if(result.length === 0) return res.status(404).send('NO OFFICER FOUND')
        res.json(result[0]);
        });
    })

    router.route('/activeofficer').post((req,res)=>{
        //const db = req.query.selectedBranch === 'Branch1' ? eblotter_branch1 : eblotter_branch2;
        const badgeID = req.body.badgeID;
        const sql = 'insert into activeofficer(badgeID) values(?)';
        dasma_branch_db.query(sql,[badgeID], (err, result) => {
        if(err) return res.status(500).json(err);
        if(result.affectedRow === 0) return res.status(404).send('NOt active')
        res.send('active');
        });
    }).delete((req,res)=>{
        //const db = req.query.selectedBranch === 'Branch1' ? eblotter_branch1 : eblotter_branch2;
       // const badgeID = req.body.badgeID;
        const sql = 'delete from activeofficer';
        dasma_branch_db.query(sql, (err, result) => {
        if(err) return res.status(500).json(err);
        if(result.affectedRow === 0) return res.status(404).send('NOt active')
        res.send('active');
        });
    })

    router.route('/complainant').get((req,res)=>{
        //const db = req.query.selectedBranch === 'Branch1' ? eblotter_branch1 : eblotter_branch2;
        const complainantFullName = req.query.complainantFullName;
        const sql = 'SELECT * FROM complainant where name = ?';
        dasma_branch_db.query(sql,[complainantFullName], (err, result) => {
        if(err) return res.status(500).json(err);
        if(result.length === 0) return res.status(404).send('NO OFFICER FOUND')
        res.json(result[0]);
        });
    }).post((req,res)=>{
        const {fullname,email,sex,location} = req.body;
        const sql = 'insert into complainant(name,email,complainant_sex,location) values(?,?,?,?)';
        dasma_branch_db.query(sql,[fullname,email,sex,location], (err, result) => {
        if(err) return res.status(500).json(err);
        //if(result.length === 0) return res.status(404).send('NO OFFICER FOUND')
        res.send('account created');
        });
    })

    router.route('/complainee').get((req,res)=>{
        //const db = req.query.selectedBranch === 'Branch1' ? eblotter_branch1 : eblotter_branch2;
        const complaineeFullName = req.query.complaineeFullName;
        const sql = 'SELECT * FROM complainee where name = ?';
        dasma_branch_db.query(sql,[complaineeFullName], (err, result) => {
        if(err) return res.status(500).json(err);
        if(result.length === 0) return res.status(404).send('NO OFFICER FOUND')
        res.json(result[0]);
        });
    }).post((req,res)=>{
        const {fullname,sex,location} = req.body;
        const sql = 'insert into complainee(name,complainee_sex,location) values(?,?,?)';
        dasma_branch_db.query(sql,[fullname,sex,location], (err, result) => {
        if(err) return res.status(500).json(err);
        //if(result.length === 0) return res.status(404).send('NO OFFICER FOUND')
        res.send('account created');
        });
    })
  
    router.route('/reports').post((req,res)=>{
        const {badgeID,complainantFullName,complaineeFullName,complainantLocation,
            incidentLocation,incidentDetails,complainantGender,complainaneeGender,
            typeOfIncident,dateOfIncident} = req.body;
        const sql = 'CALL AddReport(?,?,?,?,?,?,?);';
        dasma_branch_db.query(sql,[badgeID,complainantFullName,complaineeFullName, incidentLocation,
            typeOfIncident,dateOfIncident,incidentDetails], (err, result) => {
        if(err) return res.status(500).json(err);
        if(result.affectedRow === 0) return res.status(404).send('NO OFFICER FOUND')
        res.send('account created');
        });
    }).get((req,res)=>{
        const sql = 'SELECT * FROM view_report_details';
        dasma_branch_db.query(sql, (err, result) => {
        if(err) throw err;
        res.json(result);
        });
    }).put((req,res)=>{
        const {complainantOldName,complaineeOldName,complainantFullName,complaineeFullName,reportsID,complainant_sex,complainee_sex,
            incidentLocation,complainantLocation,complaineeLocation,typeOfIncident,dateOfIncident,incidentDetails} = req.body;
            
        const sql = 'CALL update_report_info(?,?,?,?,?,?,?,?,?,?,?,?,?)';
        dasma_branch_db.query(sql,[complainantOldName,complaineeOldName,complainantFullName,complaineeFullName,reportsID,complainant_sex,complainee_sex,
            incidentLocation,complainantLocation,complaineeLocation,typeOfIncident,dateOfIncident,incidentDetails], (err, result) => {
        if(err) return res.status(500).json(err);
        if(result.affectedRow === 0) return res.status(404).send('NO OFFICER FOUND')
        res.send('account created');
        });
    }).delete((req,res)=>{
        const reportsID = req.query.id;
        const sql = 'delete from reports where reportsID = ?';
        dasma_branch_db.query(sql,[reportsID], (err,result)=>{
            if(err) return res.status(500).json(err);
            if(result.affectedRow === 0) return res.status(404).send('NO reports')
            res.send('reports deleted');
        })
    })

    return router;
}