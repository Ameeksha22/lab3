//query parmsd
//https://localhost:4000/product/catag/123
//https://localhost:4000/product/catag/113
//https://localhost:4000/product/catag/111

//https://localhost:4000/product/catag/id

//install express to create server
//params ->refers to the route parameters that Express extracts from the URL when you define a route with placeholders like :id

let express=require('express');

let app=express();
let path=require('path');
app.set('view engine',"ejs");
app.set("views",path.join(__dirname,'views'));
let obj={
    id:1212
}
app.get('/',(req,res)=>{
    res.render('index',{obj});
})

app.listen(3000,()=>{
    console.log("server is running at port 3000");
})


//create array...map k through how we itterate
let todo=[
    "coding",
    "reading books",
    "go to market"
]









// app.get('/product/:id',(req,res)=>{//product fic id kkuch bhi hoskti h
//     console.log(req.params);
//     res.send("this is a product route")//get-> used for getting content from server
// })

// // /todo/:id
// app.get('/todo/:id',(req,res)=>{
//     console.log(req.params.id);//.id when i want only number ->111
//     res.send("this is a todo route");
// })








