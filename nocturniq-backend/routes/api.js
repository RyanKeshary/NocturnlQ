const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// 1. Saari Food Items ki list fetch karne ka endpoint [cite: 139, 432]
router.get('/foods', (req, res) => {
    const filePath = path.join(__dirname, '../data/seedData.json');
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) return res.status(500).json({ error: "Data load nahi ho paya" });
        res.json(JSON.parse(data));
    });
});

// 2. Risk Scanning Logic (Circadian Multiplier + Dual Suggestions) [cite: 88, 93, 172]
router.post('/scan', (req, res) => {
    const { foodItem, orderTime, orderFrequency } = req.body; 

    // JSON file se saare items load karo
    const filePath = path.join(__dirname, '../data/seedData.json');
    const rawData = fs.readFileSync(filePath, 'utf8');
    const categories = JSON.parse(rawData);
    
    // Search in all categories
    const allItems = categories.flatMap(cat => cat.items);
    const foundFood = allItems.find(f => f.name.toLowerCase() === foodItem.toLowerCase());

    if (!foundFood) {
        return res.status(404).json({ message: "Food item database mein nahi mila!" });
    }

    // --- CIRCADIAN LOGIC --- [cite: 93, 149, 150]
    const hour = parseInt(orderTime.split(':')[0]);
    let multiplier = 1.0; 

    // 10 PM - 12 AM: 1.0x | 12 AM - 2 AM: 1.4x (Peak Risk) | 2 AM - 4 AM: 1.2x [cite: 99]
    if (hour >= 0 && hour < 2) multiplier = 1.4; 
    else if (hour >= 2 && hour < 4) multiplier = 1.2;
    else if (hour >= 22) multiplier = 1.0;

    // NightScore calculation [cite: 91, 98]
    const finalScore = Math.min(100, Math.round(foundFood.risk_score * multiplier)); 

    res.json({
        riskScore: finalScore,
        riskLabel: finalScore > 80 ? "Critical" : finalScore > 40 ? "Moderate" : "Healthy",
        novaCategory: `Group ${foundFood.nova}`,
        timingLevel: multiplier > 1.0 ? "High Risk Window" : "Normal", 
        impactMessage: multiplier > 1.0 ? "Insulin Spike & Deep Sleep Block" : "Digestive Slowdown", 
        
        // --- DUAL SUGGESTION LOGIC --- [cite: 172, 173]
        suggestions: {
            // Option 1: Completely different healthy dish
            alternative: foundFood.alternative || "Tandoori Paneer / Grilled Salad", 
            
            // Option 2: Making the SAME dish healthier (Hard Craving Hack)
            healthyHack: foundFood.healthy_hack || "Skip extra sauces/mayo, choose whole wheat options, and limit portion size."
        }
    });
});

module.exports = router;