const express = require("express");
const router = express.Router();
const pizzaController = require("../controller/pizzaController");

// Menu page
router.get("/menu", pizzaController.getMenu);

// Add pizza form (optional)
router.get("/add", (req, res) => {
  res.send(`
    <form method="POST" action="/add">
      <input name="name" placeholder="Pizza Name" />
      <input name="price" placeholder="Price" />
      <input name="size" placeholder="Size" />
      <button>Add Pizza</button>
    </form>
  `);
});

// Add pizza logic
router.post("/add", pizzaController.createPizza);


module.exports = router;