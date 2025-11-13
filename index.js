var mysql=require('mysql2');
var con=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"Madhu@#1234",
    database:"demo"
});
con.connect(function(err){
    if(err) throw err;
   const sql=`
   SELECT students.name,courses.course_name
   FROM students
   cross JOIN courses

   

   `;
   con.query(sql,function(err,result){
    if(err) throw err;
    console.table(result);
    con.end();
})
});
 