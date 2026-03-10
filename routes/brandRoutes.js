const express = require("express")
const router = express.Router()

router.get("/:brand/products", (req, res) => {
const brand = req.params.brand
const products = require(`../brands/${brand}/products`)
res.json(products)
})

router.get("/:brand/products/:id", (req, res) => {
const brand = req.params.brand
const id = req.params.id
const products = require(`../brands/${brand}/products`)
const product = products.find(p => p._id === id)
if(!product) {
    return res.status(404).json({message: "Product not found"})
}
res.json(product)
})

router.get("/:brand/categories", (req, res) => {

const brand = req.params.brand
const categories = require(`../brands/${brand}/categories`)

res.json(categories)

})

router.get("/:brand/info", (req, res) => {

const brand = req.params.brand
const info = require(`../brands/${brand}/brand`)

res.json(info)

})

module.exports = router