const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

router.get('/', async (req, res) => {
    try {
        const products = await Product.find();
        const processed = products.map(p => {
            let val = p.unitPrice * p.currentStock;
            
            const diffDays = Math.ceil((new Date() - p.addedDate) / (1000 * 60 * 60 * 24));
            if (p.paymentStatus === 'Due' && diffDays > 7) val *= 1.02;

            let tax = 0;
            if (p.category === 'Electronics') tax = val * 0.12;
            
            let finalVal = val + tax;
            if (finalVal > 100000) finalVal *= 0.95;

            return { ...p._doc, totalValue: finalVal, isLate: (p.paymentStatus === 'Due' && diffDays > 7) };
        });
        res.json(processed);
    } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/', async (req, res) => {
    const product = new Product(req.body);
    try {
        const saved = await product.save();
        res.status(201).json(saved);
    } catch (err) { res.status(400).json({ message: err.message }); }
});

router.patch('/:id/restock', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        product.currentStock += 50;
        await product.save();
        res.json(product);
    } catch (err) { res.status(400).json({ message: err.message }); }
});

router.delete('/:id', async (req, res) => {
    try {
        const p = await Product.findById(req.params.id);
        if (p.currentStock <= 0) return res.status(400).json({ message: "Cannot delete out of stock items" });
        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: "Deleted" });
    } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;