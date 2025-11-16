const express = require('express');
const app = express();
const morgan = require('morgan')
const path = require('path');
const fs = require('fs');


app.use(morgan('dev'))


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));


app.set("view engine", "ejs")


app.get('/', function (req, res) {
    fs.readdir(`./files`, function (err, files) {
        res.render('home', { files: files })
    })
})

app.post('/create', function (req, res) {
    // res.render('create')
    fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`, req.body.details, function(err)
   {
            res.redirect("/")
        });
})

app.get('/file/:filename', function (req, res) {
   fs.readFile(`./files/${req.params.filename}`,"utf-8",function(err,filedata){
    res.render('show',{filename:req.params.filename, filedata:filedata})
    // console.log(filedata)
   })
})


app.get('/edit/:filename', function (req, res) {
    res.render('edit',{filename:req.params.filename});   
})


app.post('/edit', function (req, res) {
    fs.rename(`./files/${req.body.previous}`,`./files/${req.body.new}`,function(err)
{
    res.redirect("/")
});  
})

// app.post('/edit', function (req, res) {
// console.log(req.body);
// })
app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
