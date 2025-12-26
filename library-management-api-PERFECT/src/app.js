const express = require("express");
const app = express();
app.use(express.json());

app.use("/books", require("./routes/books.routes"));
app.use("/members", require("./routes/members.routes"));
app.use("/transactions", require("./routes/transactions.routes"));
app.use("/fines", require("./routes/fines.routes"));

module.exports = app;