const mathUtils = require('../utils/mathUtils');
const geminiService = require('../services/geminiService');
const { z } = require('zod');
const env = require('../config/env');

// Validation Schemas
const schemas = {
    fibonacci: z.object({ fibonacci: z.number().int().nonnegative() }),
    prime: z.object({ prime: z.array(z.number().int()) }),
    lcm: z.object({ lcm: z.array(z.number().int()) }),
    hcf: z.object({ hcf: z.array(z.number().int()) }),
    AI: z.object({ AI: z.string().min(1) }),
};

const handleBFHL = async (req, res) => {
    try {
        const keys = Object.keys(req.body);

        // Validate exactly one key
        if (keys.length !== 1) {
            return res.status(400).json({
                is_success: false,
                official_email: env.USER_EMAIL,
                message: "Request must contain exactly one valid key: fibonacci, prime, lcm, hcf, or AI."
            });
        }

        const key = keys[0];
        const value = req.body[key];

        if (!schemas[key]) {
            return res.status(400).json({
                is_success: false,
                official_email: env.USER_EMAIL,
                message: "Invalid key. Allowed keys: fibonacci, prime, lcm, hcf, AI."
            });
        }

        // Validate Value Type
        const validationResult = schemas[key].safeParse(req.body);
        if (!validationResult.success) {
            return res.status(400).json({
                is_success: false,
                official_email: env.USER_EMAIL,
                message: "Invalid value format.",
                details: validationResult.error.errors
            });
        }

        let data;

        switch (key) {
            case 'fibonacci':
                data = mathUtils.getFibonacciSeries(value);
                break;
            case 'prime':
                data = mathUtils.filterPrimes(value);
                break;
            case 'lcm':
                data = mathUtils.calculateLCM(value);
                break;
            case 'hcf':
                data = mathUtils.calculateHCF(value);
                break;
            case 'AI':
                data = await geminiService.getGeminiResponse(value);
                break;
        }

        return res.status(200).json({
            is_success: true,
            official_email: env.USER_EMAIL,
            data: data
        });

    } catch (error) {
        console.error("Error in BFHL controller:", error);
        return res.status(500).json({
            is_success: false,
            official_email: env.USER_EMAIL,
            message: "Internal Server Error"
        });
    }
};

module.exports = { handleBFHL };
