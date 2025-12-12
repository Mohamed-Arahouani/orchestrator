require('dotenv').config();

const ACQUIRE_URL = process.env.ACQUIRE_URL || 'http://localhost:3001';
const PREDICT_URL = process.env.PREDICT_URL || 'http://localhost:3002';


async function callAcquire() {
    console.log(`[SERVICE] Llamando a Acquire (${ACQUIRE_URL}/data)...`);
    
    const response = await fetch(`${ACQUIRE_URL}/data`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}) // Body vacío según contrato
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`ACQUIRE_ERROR: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    
    if (!data.features || !data.dataId) {
        throw new Error('ACQUIRE_INVALID_RESPONSE: Faltan features o dataId');
    }

    return data;
}


async function callPredict(acquireData) {
    console.log(`[SERVICE] Llamando a Predict (${PREDICT_URL}/predict)...`);

    const predictBody = {
        features: acquireData.features,
        meta: {
            featureCount: acquireData.featureCount,
            dataId: acquireData.dataId,
            source: 'orchestrator'
        }
    };

    const response = await fetch(`${PREDICT_URL}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(predictBody)
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`PREDICT_ERROR: ${response.status} - ${errorText}`);
    }

    return await response.json();
}

module.exports = {
    callAcquire,
    callPredict
};