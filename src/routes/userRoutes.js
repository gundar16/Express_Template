const express = require('express');
const UserController = require('../controllers/UserController');
const { validateUserId } = require('../middlewares/userMiddleware');

/**
 * Routes para Users com métodos básicos e validações com os middlewares
 */
class UserRoutes {
    constructor() {
        this.router = express.Router();
        this.userController = new UserController();
        this.initializeRoutes();
    }

    initializeRoutes() {
        /*
         * Rotas para Users seguindo o formato:
         *
         * this.router.METHOD(PATH, MIDDLEWARES..., HANDLER)
         */

        // POST /users - Criar user
        this.router.post('/',
            this.userController.createUser.bind(this.userController)
        );

        // GET /users - Buscar todos os users
        this.router.get('/',
            this.userController.getAllUsers.bind(this.userController)
        );

        // GET /users/:id - Buscar user por ID
        this.router.get('/:id',
            validateUserId,
            this.userController.getUserById.bind(this.userController)
        );

        // GET /users/email/:email - Buscar user por email
        this.router.get('/email/:email',
            this.userController.getUserByEmail.bind(this.userController)
        );

        // PUT /users/:id - Atualizar user
        this.router.put('/:id',
            validateUserId,
            this.userController.updateUser.bind(this.userController)
        );

        // DELETE /users/:id - Eliminar user
        this.router.delete('/:id',
            validateUserId,
            this.userController.deleteUser.bind(this.userController)
        );
    }

    getRouter() {
        return this.router;
    }
}

module.exports = UserRoutes;