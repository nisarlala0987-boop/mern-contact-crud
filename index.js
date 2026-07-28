import express from 'express';
const app = express();
const port =  3000;
import dotenv from 'dotenv';
app.set("view engine", "ejs")
dotenv.config();
import mongoose from 'mongoose';
import { contact } from './userSchema/schema.js';
app.use(express.urlencoded({ extended: false }))
mongoose.connect(process.env.MONGODB_URL)
  .then(() => console.log("db connected"))
  .catch((err) => console.log(err))
// app.get('/', (req, res) => {
//   res.send('Hello World!');
// });



app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});


// app.get("/test",async (req,res)=>{
// try {
// const user =new contact({name:"nisar",email:"nisar@example.com",password:"123456"})
// 
//   await user.save()
// res.send(user)
// } catch (error) {
//   console.log(error)
//    res.send("Something went wrong")
// }

// })

app.post("/add-contact", async (req,res)=>{
  try {
   const adduser=new contact(req.body)
await adduser.save() 
res.redirect()
  }
  catch (error) {
    res.send("something went wrong")
  }


  
})
app.get("/add-contact", (req, res) => {
  res.render("add-contact")
})

// app.get("/", async (req, res) => {
//   const contacts = await contact.find()
//   res.render("home", { contacts })
//   console.log(contact)
// })
function myfunc (req,res,next) {
  console.log("request is approve")
  next()
}
app.get("/",myfunc,(req,res)=>{
res.send("Home page")

})

app.get("/edit/:id",async(req,res)=>{
try {
  const useredit = await contact.findById(req.params.id)
if (!useredit) {
 return res.send("contact not found")
 
}
res.render("edit",{useredit})
} catch (error) {
  res.send("SOMETHINGE WRONG")
  
}
})
app.post("/edit/:id",async(req,res)=>{

  const update = await contact.findByIdAndUpdate(req.params.id,req.body)
  res.redirect("/")
})


app.get("/delete/:id", async (req, res) => {
  try {
   

    const delee=await contact.findByIdAndDelete(req.params.id)
    if (!delee) {
 return res.send("id didnot matct the exact id")

    } 
  res.redirect("/")  
} catch (error) {
  console.log(error)
  res.send("error is made ")
}

})


 