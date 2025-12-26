const r = require("express").Router();
const c = require("../controllers/library.controller");
r.post("/:id/pay", c.payFine);
module.exports = r;