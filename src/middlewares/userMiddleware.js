/**
 * Middleware para validar parâmetros de ID
 * Assegura que o ID fornecido é um número inteiro positivo
 */
const validateUserId = (req, res, next) => {
    const { id } = req.params;

    if (!id || isNaN(id) || parseInt(id) < 1) {
        throw new Error('ID inválido');
    }

    req.params.id = parseInt(id);
    next();
};

module.exports = {
    validateUserId
};