const r = require("express").Router();
const { PrismaClient } = require("@prisma/client");
const p = new PrismaClient();
r.post("/", async (req,res)=>res.json(await p.book.create({data:req.body})));
r.get("/", async (_,res)=>res.json(await p.book.findMany()));
r.get("/available", async (_,res)=>res.json(await p.book.findMany({where:{status:"available"}})));
module.exports = r;