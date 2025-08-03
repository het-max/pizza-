// controller/pizzaController.js
const Pizza = require("../model/pizzaModel");

exports.getMenu = async (req, res) => {
  const pizzas = await Pizza.find();
  res.render("menu", { pizzas });
};


const pizza = require("../model/pizzaModel")


// Add new Pizza
exports.createPizza = async (req, res) => {
  const { name, price, size } = req.body;
  await pizza.create({ name, price, size });
  res.redirect("/menu");
};


// Show pizza list
exports.getMenu = async (req, res) => {
   try {
    const pizzas = await pizza.find();
    res.render("menu", { pizzas });
  } catch (err) {
    res.send("Error loading menu: " + err.message);
  }
};