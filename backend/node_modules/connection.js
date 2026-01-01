const mysql=require('mysql2');
const db=mysql.createConnection({
    host:"localhost",
    user:'root',
    password:'Akku2004@',
    database:'akkudb'
});
//check connection
db.connect((err)=>{
    if(err){
        console.log("connection fsided")
      
        return;
    }
    console.log("success")
});
module.exports=db;
