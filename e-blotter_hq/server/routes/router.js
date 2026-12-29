const express = require('express');

module.exports = (trece_branch,dasma_branch,headquarter) => {
    const router = express.Router();

    router.route('/officers/a').get((req,res)=>{
        //const db = req.query.selectedBranch === 'Branch1' ? eblotter_branch1 : eblotter_branch2;
        const badgeID = req.query.badgeID;
        const sql = 'SELECT * FROM officers where badgeID = ?';
        headquarter.query(sql,[badgeID], (err, result) => {
        if(err) return res.status(500).json(err);
        if(result.length === 0) return res.status(404).send('NO OFFICER FOUND')
        res.json(result[0]);
        });
    })

    router.route('/officers').get((req,res)=>{
        const dbb = req.query.selectedBranch;
        var db=undefined;
        if(dbb==='All Branch'){
            db=headquarter;
        } else if(dbb==='Trece Branch'){
            db=trece_branch;
        } else {
            db=dasma_branch;
        }

        const sql = 'select * from officers';
        db.query(sql, (err, result) => {
        if(err) throw err;
        res.json(result);
        });
    }).post((req,res)=>{
        const {fullname,email,password,branch} = req.body;
        var db=headquarter;
        //SHA2('mySecurePassword', 256)
        const sql = 'CALL InsertOfficer(?,?,?,?)';
        db.query(sql,[fullname,email,password,branch], (err, result) => {
        if(err) throw err;
        res.json(result);
         });
    })

    router.route('/reports').get((req,res)=>{
        const dbb = req.query.selectedBranch;
        var db=undefined;
        if(dbb==='All Branch'){
            db=headquarter;
        } else if(dbb==='Trece Branch'){
            db=trece_branch;
        } else {
            db=dasma_branch;
        }

        const sql = 'select * from view_report_details';
        db.query(sql, (err, result) => {
        if(err) throw err;
        res.json(result);
        });
    })

    router.route('/reports/analytics').get((req,res)=>{
        
        const sql = 'select * from view_analytics ';
        headquarter.query(sql, (err, result) => {
        if(err) throw err;
        res.json(result);
        });
    })

    router.route('/activeofficer').get((req,res)=>{
        
       // const sql = 'SELECT * FROM eblotter_dasma_branch.activeofficers';
        const sql ='SELECT * FROM eblotter_dasma_branch.activeofficer UNION SELECT * FROM eblotter_trece_branch.activeofficer';
        headquarter.query(sql, (err, result) => {
        if(err) throw err;
        res.json(result);
        });
    })

    router.route('/backup_reports').get((req,res)=>{
         const sql ='SELECT * FROM backup_reports';
         headquarter.query(sql, (err, result) => {
         if(err) throw err;
         res.json(result);
         });
     }).delete((req,res)=>{
        const reportsID = req.query.id;
        const sql = 'delete from backup_reports where reportsID = ?';
        headquarter.query(sql,[reportsID], (err,result)=>{
            if(err) return res.status(500).json(err);
            if(result.affectedRow === 0) return res.status(404).send('NO reports')
            res.send('reports deleted');
        })
    })

    router.route('/totalreports').get((req,res)=>{

        const sql = 'select total_reports()  AS total';
        headquarter.query(sql, (err, result) => {
        if(err) throw err;
        res.json({ total: result[0].total});
        });
    })

    return router;
}