const express = require('express');
const path = require('path');
const app = express();
const fs = require('fs');
const { log } = require('console');


app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, "public")));

app.get('/', function(req, res){
    // res.send("welcome");
    fs.readdir(`./files`, function(err, files){
        res.render(`index.ejs`, {files: files});
    })
})

app.get('/file/:filename', function(req, res){
    fs.readFile(`./files/${req.params.filename}`, "utf-8", function(err, filedata){
        res.render('show', {filename: req.params.filename, filedata: filedata}); 
    })
})

app.get('/edit/:filename', function(req, res){
    res.render('edit', {filename: req.params.filename});
})

app.post('/edit', function(req, res){
    // console.log(req.body);
    fs.rename(`./files/${req.body.previous}`, `./files/${req.body.new}`, function(err){
        res.redirect('/');
    })
})

app.post('/create', function(req, res){
    //console.log(req.body);
    fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`, req.body.details, function(err){
        res.redirect("/");
    })
})



const PORT = 3000;
app.listen(PORT);