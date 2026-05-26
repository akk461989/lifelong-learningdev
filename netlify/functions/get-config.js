// get-config.js
const fs = require('fs');
const path = require('path');

exports.handler = async (event, context) => {
    // CORS အတွက်
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'GET, OPTIONS',
    };

    if (event.httpMethod === 'OPTIONS') {
        return {
            statusCode: 200,
            headers,
            body: '',
        };
    }

    if (event.httpMethod !== 'GET') {
        return {
            statusCode: 405,
            headers,
            body: JSON.stringify({ error: 'Method not allowed' }),
        };
    }

    try {
        const filePath = path.join(__dirname, 'config.json');
        
        // JSON file ကိုဖတ်မယ်
        if (fs.existsSync(filePath)) {
            const data = fs.readFileSync(filePath, 'utf8');
            return {
                statusCode: 200,
                headers,
                body: data,
            };
        } else {
            // Default config
            const defaultConfig = {
                kpay: { number: '', holder: '', enabled: true },
                wave: { number: '', holder: '', enabled: true },
                aya: { number: '', holder: '', enabled: true },
                cb: { number: '', holder: '', enabled: true }
            };
            return {
                statusCode: 200,
                headers,
                body: JSON.stringify(defaultConfig),
            };
        }
    } catch (error) {
        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({ error: error.message }),
        };
    }
};