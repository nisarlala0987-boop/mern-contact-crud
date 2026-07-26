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
app.get("/test",async (req,res)=>{

try {
const user =new contact({name:"nisar"})
  await user.save()
res.send(user)
} catch (error) {
  console.error(error)
}
await user.save()
res.send(user)

})



















// app.post("/add-contact", async (req,res)=>{
// const adduser=new contact(req.body)
// await adduser.save()
// res.redirect("/")
  
// })
// app.get("/add-contact", (req, res) => {
//   res.render("add-contact")
// })

// app.get("/", async (req, res) => {
//   const contacts = await contact.find()
//   res.render("home", { contacts })
//   console.log(contact)
// })

// app.get("/edit/:id",async(req,res)=>{
// const useredit = await contact.findById(req.params.id)
// res.render("edit",{useredit})

// })
// app.post("/edit/:id",async(req,res)=>{

//   const update = await contact.findByIdAndUpdate(req.params.id,req.body)
//   res.redirect("/")
// })
// app.get("/delete/:id", async (req, res) => {
//   await contact.findByIdAndDelete(req.params.id)
//   res.redirect("/")})


 