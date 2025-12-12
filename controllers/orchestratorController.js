const orchestratorService = require('../services/orchestratorService');

// GET /health
function healthCheck(req, res) {
    res.json({
        status: 'ok',
        service: 'orchestrator'
    });
}

// POST /run
async function runPipeline(req, res) {
    console.log(`[CONTROLLER] Iniciando flujo de orquestación...`);
    const startTime = Date.now();

    try {
        // 1. Obtener datos de Acquire
        const acquireData = await orchestratorService.callAcquire();
        console.log(`[CONTROLLER] Datos obtenidos: ID=${acquireData.dataId}`);

        // 2. Obtener predicción de Predict
        const predictData = await orchestratorService.callPredict(acquireData);
        console.log(`[CONTROLLER] Predicción: ${predictData.prediction}`);

        // 3. Responder al cliente final
        res.status(200).json({
            status: 'success',
            dataId: acquireData.dataId,
            predictionId: predictData.predictionId,
            prediction: predictData.prediction,
            timestamp: new Date(),
            executionTimeMs: Date.now() - startTime
        });

    } catch (error) {
        console.error(`[CONTROLLER] Error: ${error.message}`);

        // Diferenciar errores de conexión vs errores internos
        if (error.message.includes('ACQUIRE_ERROR') || error.message.includes('PREDICT_ERROR')) {
            return res.status(502).json({
                error: 'Bad Gateway',
                message: 'Falló la comunicación con un microservicio dependiente',
                details: error.message
            });
        }

        res.status(500).json({
            error: 'Internal Server Error',
            message: error.message
        });
    }
}

module.exports = {
    healthCheck,
    runPipeline
};