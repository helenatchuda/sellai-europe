import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const app = express();
const port = process.env.PORT || 3000;

main()
  .then(()=> console.log("connected to DB"))
  .catch((err) => console.log(err));
async function main(){
    await mongoose.connect("mongodb://localhost:27017/sellaieuropedb");
 }

app.use(cors());
app.use(express.json());

