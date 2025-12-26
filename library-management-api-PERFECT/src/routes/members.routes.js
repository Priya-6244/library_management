const r = require("express").Router();
const { PrismaClient } = require("@prisma/client");
const p = new PrismaClient();
r.post("/", async (req,res)=>res.json(await p.member.create({data:req.body})));
r.get("/:id/borrowed", async (req,res)=>res.json(
  await p.transaction.findMany({where:{memberId:Number(req.params.id),status:"active"}})
));
module.exports = r;