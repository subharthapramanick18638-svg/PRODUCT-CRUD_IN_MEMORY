const express = require("express");

const connectDB = require("./app/config/db");

const productRoutes = require("./app/routes/productRoutes");

const app = express();


// DATABASE CONNECTION
connectDB();


// MIDDLEWARE
app.use(express.json());


// ROUTES
app.use("/api", productRoutes);


// HOME ROUTE
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Product CRUD API Running"
  });
});
// TEST ROUTE
app.post("/test", (req, res) => {

  console.log(req.body);

  res.json({
    success: true,
    body: req.body
  });

});


// SERVER
const PORT = 4320

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});