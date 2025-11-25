const express = require('express');
const UserRoutes = require('./userRoutes');

/**
 * Arquivo principal de rotas
 * Centraliza todas as rotas da aplicação
 */
class Routes {
    constructor() {
        this.router = express.Router();
        this.initializeRoutes();
    }

    initializeRoutes() {
        // Rotas de users
        const userRoutes = new UserRoutes();
        this.router.use('/users', userRoutes.getRouter());

        // Adicionar outras rotas aqui à medida que o projeto cresce
    }

    getRouter() {
        return this.router;
    }
}

module.exports = Routes;