const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3004;
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "studs"
});

app.use(express.static(path.join(__dirname, "public")));
app.use(cors());
app.use(express.json());


// This INSERT DATA to the DATABASE.
app.post('/add_user', (req, res) => {
    const sql = "INSERT INTO stud_details (`name`, `email`, `age`, `gender`) VALUES (?, ?, ?, ?)";
    const values = [
        req.body.name,
        req.body.email,
        req.body.age,
        req.body.gender,
    ]
    db.query(sql, values, (err, result) => {
        if(err) 
            return res.json({message: 'Something unexpected has occured' + err})
        return res.json({success: 'Student added successfully!'})   
    });
});

// GET STUDENT API
app.get('/students', (req, res) => {
    const sql = "SELECT * FROM stud_details";
    db.query(sql, (err, result) => {
        if(err) res.json({"message": "Server error"});
        return res.json(result);
    });
})

//Read API
app.get('/get_student/:id', (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM stud_details WHERE `id`=?";
    db.query(sql,[id], (err, result) => {
        if(err) res.json({"message": "Server error"});
        return res.json(result);
    });
});
//EDIT API
app.post("/edit_user/:id", (req, res) => {
    const id = req.params.id;
    const sql = "UPDATE stud_details SET `name`=?, `email`=?, `age`=?, `gender`=? WHERE id=?";
    const values = [req.body.name, req.body.email, req.body.age, req.body.gender, id];
    db.query(sql, values, (err, result) => {
        if(err)
            return res.json({message: "Something unexpected has occurred" + err});
        return res.json({success: "student added successfully!"});
    })
});
// DELETE API
 app.delete("/delete/:id", (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM stud_details WHERE id=?";
    const values = [id];
    db.query(sql, values, (err, result) => {
        if(err)
            return res.json({message: "Something unexpected has occurred" + err});
        return res.json({success: "student added successfully!"});
    })
});


app.listen(PORT, () => {
    console.log(`App listening on port localhost:${PORT}`);
});
