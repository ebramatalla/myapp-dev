const express = require("express");
const app = express();

app.get("/hello", (req, res) => res.json({ message: "hello" }));

// هنضيف /goodbye لاحقًا
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`listening on ${port}`));
