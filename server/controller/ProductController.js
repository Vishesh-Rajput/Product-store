import { sql } from "../config/db.js";



export const getallProduct =  async (req,res)=>{
console.log("controller runnning");
res.send("working ");
console.log(sql);

};

export const PostPorduct = (req,res)=>{
    console.log("post controoller");
    
}