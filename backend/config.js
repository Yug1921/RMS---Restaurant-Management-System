const mysql = require("mysql")

const con = mysql.createConnection({
    host: "localhost",
    user: "root",
    database: "rms_final_db"
})

con.connect((err) => {
    if (err) {
        console.log(err)
    } else {
        console.log("done connection to database")
    }
})

module.exports = con