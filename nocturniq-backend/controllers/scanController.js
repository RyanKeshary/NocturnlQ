// Calculation Logic
const calculateNightScore = (foodData, orderTime, frequency) => {
    // 1. Base Risk (NOVA Scale & Calories)
    let baseRisk = (foodData.nova_group * 20) + (foodData.calories / 10);

    // 2. Circadian Multiplier [cite: 99]
    // 10 PM - 12 AM: 1.0x | 12 AM - 2 AM: 1.4x | 2 AM - 4 AM: 1.2x
    const hour = parseInt(orderTime.split(':')[0]);
    let multiplier = 1.0;

    if (hour >= 0 && hour < 2) multiplier = 1.4; // Peak Risk [cite: 99]
    else if (hour >= 2 && hour < 4) multiplier = 1.2;
    else if (hour >= 22) multiplier = 1.0;

    // 3. Frequency Penalty [cite: 96]
    const frequencyFactor = parseInt(frequency) * 5;

    // Final Score Calculation (0-100 scale)
    let score = Math.min(100, Math.round((baseRisk * multiplier) + frequencyFactor));
    
    return {
        score,
        level: score > 80 ? "Critical" : score > 60 ? "High Risk" : "Moderate",
        impact: multiplier > 1.0 ? "Insulin Spikes & Circadian Disruption" : "Digestive Slowdown"
    };
};

exports.scanOrder = async (req, res) => {
    const { foodItem, orderTime, orderFrequency } = req.body;

    // Mock Database Lookup (Jab tak MongoDB nahi hai)
    const mockFood = { 
        name: "Burger + Fries", 
        nova_group: 4, 
        calories: 850, 
        alternative: "Grilled Chicken Wrap" 
    };

    const result = calculateNightScore(mockFood, orderTime, orderFrequency);

    res.json({
        riskScore: result.score,
        riskLabel: result.level,
        impactMessage: result.impact,
        novaCategory: "Ultra-Processed (Group 4)",
        timingLevel: result.level,
        alternative: mockFood.alternative
    });
};