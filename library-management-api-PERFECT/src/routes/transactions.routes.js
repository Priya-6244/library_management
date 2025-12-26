const r = require("express").Router();
const c = require("../controllers/library.controller");
r.post("/borrow", c.borrow);
r.post("/:id/return", c.returnBook);
r.get("/overdue", c.overdue);
module.exports = r;