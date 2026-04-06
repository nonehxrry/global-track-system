const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    productName: { type: String, required: true, unique: true },
    category: { type: String, enum: ['Electronics', 'Hardware', 'Office'], required: true },
    unitPrice: { type: Number, required: true, min: 0.01 },
    currentStock: { type: Number, required: true, min: 0 },
    vendorName: { type: String, required: true },
    paymentStatus: { type: String, enum: ['Paid', 'Partial', 'Due'], default: 'Due' },
    addedDate: { type: Date, default: Date.now },
    reorderLevel: { type: Number, default: 15 }
});

module.exports = mongoose.model('Product', ProductSchema);