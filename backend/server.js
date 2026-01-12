require("dotenv").config();
const app = require("./src/app");
require("./src/config/db")();

app.listen(process.env.PORT, () =>
  console.log("Server running on port " + process.env.PORT)
);
