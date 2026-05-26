// save-config.js
const fs = require('fs');
const path = require('path');

exports.handler = async (event, context) => {
    // CORS အတွက်
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
    };

    if (event.httpMethod === 'OPTIONS') {
        return {
            statusCode: 200,
            headers,
            body: '',
        };
    }

    if (event.httpMethod !== 'POST') {
        return {
            statusCode: 405,
            headers,
            body: JSON.stringify({ error: 'Method not allowed' }),
        };
    }

    try {
        const data = JSON.parse(event.body);
        const filePath = path.join(__dirname, 'config.json');

        // JSON file ထဲကို သိမ်းမယ်
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

        return {
            statusCode: 200,
            headers,
            body: JSON.stringify({ message: 'Configuration saved successfully!' }),
        };
    } catch (error) {
        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({ error: error.message }),
        };
    }
};