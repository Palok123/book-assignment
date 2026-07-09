const express = require("express");
const path = require('path');
const db = require('./database/db');
const app = express();


app.use(express.static(path.join(__dirname,'./','public')));
app.use(express.urlencoded());
app.use((req,res,next)=>{
  console.log(req.url,req.method,);
  next();
});
app.set('view engine','ejs');
app.set('views','view');

app.get('/',(req,res)=>{
  res.sendFile(path.join(__dirname,'./','view','home.html'));
});

db.connect((err) => {
    if (err) {
        console.log(err);
    } else {
      
        console.log("Database Connected");
    }
});

app.get('/all-book',(req,res)=>{

  const sql = "select * from books ";
  db.query(sql,((err,booklist)=>{
    if(err)
    {
      res.send(err);
    }
    else
    {
      console.log(booklist);
      
      res.render('allBook',{booklist});
    }
  }));

  app.get('/add-book',(req,res)=>{
    res.sendFile(path.join(__dirname,'./','view','addBook.html'));
  });

  app.post('/book-added-successfull',(req,res)=>{
    const {bookName,author,bookId} = req.body;
    console.log(req.body);
    const sql = "insert into books(bookName,author,bookId) values(?,?,?)";
    db.query(sql,[bookName,author,bookId],(err,result)=>{

        if(err)
        {
          res.send("can not added book");
        }
        else{
          res.redirect('/all-book')
        }

    });

  });
  app.get('/delete-book/:id',(req,res)=>{
    const bid = req.params.id;
    const sql = "delete from books where id=?";
    db.query(sql,[bid],(err,result)=>{
      if(err)
      {
        res.send(err)
      }
      else{
        res.redirect('/all-book');
      }
    })
  })


    

});
app.get('/edit-book/:id',(req,res)=>{
  const bid = req.params.id;
  const sql = "select * from books where id= ?";
  db.query(sql,[bid],((err,books)=>{
    if(err){
      res.send("can not update book");
    }
    else{
      res.render('updateBook',{books});
    }
  }))

});
app.post('/book-update-successfull/:id',(req,res)=>{

  const {bookName,author,bookId} = req.body;
   const bid = req.params.id;
   const sql = `update  books set bookName= ?, author = ? , bookId= ? where id = ?`;
   db.query(sql,[bookName,author,bookId,bid],(err,result)=>{
    if(err)
    {
      res.send(err);
    }
    else{
      res.redirect('/all-book');
    }
   })


})




const port = 3000;
app.listen(port,()=>{
  console.log(`server start at http://localhost${port}`);
});