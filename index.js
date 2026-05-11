const express = require("express");
const app = express();

app.get("/healthz", (_, res) => {
  res.json({
    success: true,
    message: "ok",
  });
});

app.listen(4040, () => {
  console.log("Hello World!");
});
