const UserService = require('../services/UserService');
const { validateUserInput } = require('../helpers/ValidationHelper');

class UserController {
    constructor() {
        this.userService = new UserService();
    }

    /**
     * Criar user - POST /users
     */
    async createUser(req, res) {
        try {
            const { name, email, password } = req.body;

            validateUserInput({ name, email, password });

            const user = await this.userService.createUser({ name, email, password });

            res.status(201).json({
                success: true,
                message: 'Usuário criado com sucesso',
                data: user
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                message: error.message,
                data: null
            });
        }
    }

    /**
     * Listar todos os users - GET /users
     */
    async getAllUsers(req, res) {
        try {
            const users = await this.userService.getAllUsers();

            res.status(200).json({
                success: true,
                message: 'Usuários recuperados com sucesso',
                data: users,
                count: users.length
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message,
                data: null
            });
        }
    }

    /**
     * Buscar user por ID - GET /users/:id
     */
    async getUserById(req, res) {
        try {
            const { id } = req.params;

            const user = await this.userService.getUserById(id);

            res.status(200).json({
                success: true,
                message: 'Usuário encontrado com sucesso',
                data: user
            });
        } catch (error) {
            const statusCode = error.message.includes('não encontrado') ? 404 : 400;
            res.status(statusCode).json({
                success: false,
                message: error.message,
                data: null
            });
        }
    }

    /**
     * Buscar user por email - GET /users/email/:email
     */
    async getUserByEmail(req, res) {
        try {
            const { email } = req.params;

            const user = await this.userService.getUserByEmail(email);

            res.status(200).json({
                success: true,
                message: 'Usuário encontrado com sucesso',
                data: user
            });
        } catch (error) {
            const statusCode = error.message.includes('não encontrado') ? 404 : 400;
            res.status(statusCode).json({
                success: false,
                message: error.message,
                data: null
            });
        }
    }

    /**
     * Atualizar user - PUT /users/:id
     */
    async updateUser(req, res) {
        try {
            const { id } = req.params;
            const { name, email } = req.body;

            validateUserInput({ name, email }, true);

            const user = await this.userService.updateUser(id, { name, email });

            res.status(200).json({
                success: true,
                message: 'Usuário atualizado com sucesso',
                data: user
            });
        } catch (error) {
            const statusCode = error.message.includes('não encontrado') ? 404 : 400;
            res.status(statusCode).json({
                success: false,
                message: error.message,
                data: null
            });
        }
    }

    /**
     * Eliminar user - DELETE /users/:id
     */
    async deleteUser(req, res) {
        try {
            const { id } = req.params;

            const result = await this.userService.deleteUser(id);

            res.status(200).json({
                success: true,
                message: result.message,
                data: null
            });
        } catch (error) {
            const statusCode = error.message.includes('não encontrado') ? 404 : 400;
            res.status(statusCode).json({
                success: false,
                message: error.message,
                data: null
            });
        }
    }
}

module.exports = UserController;
