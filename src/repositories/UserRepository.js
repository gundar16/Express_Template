const User = require('../entities/User');

/**
 * UserRepository - Camada de acesso aos dados
 * Num projeto real, aqui seriam feitas as queries para a bd
 */
class UserRepository {
    constructor() {
        // Simulando uma bd em memória
        this.users = [];
        this.nextId = 1;
    }

    /**
     * Criar um novo user
     */
    async create(userData) {
        try {
            const user = new User(
                this.nextId++,
                userData.name,
                userData.email,
                userData.password
            );

            // Exemplo sem armazenar na bd, apenas na memória
            this.users.push(user);
            return user;
        } catch (error) {
            throw new Error(`Erro ao criar user: ${error.message}`);
        }
    }

    /**
     * Buscar todos os users
     */
    async findAll() {
        try {
            return [...this.users];
        } catch (error) {
            throw new Error(`Erro ao buscar users: ${error.message}`);
        }
    }

    /**
     * Buscar o user por ID
     */
    async findById(id) {
        try {
            const user = this.users.find(u => u.id === parseInt(id));
            return user || null;
        } catch (error) {
            throw new Error(`Erro ao buscar user por ID: ${error.message}`);
        }
    }

    /**
     * Buscar o user por email
     */
    async findByEmail(email) {
        try {
            const user = this.users.find(u => u.email === email);
            return user || null;
        } catch (error) {
            throw new Error(`Erro ao buscar user por email: ${error.message}`);
        }
    }

    /**
     * Atualizar user
     */
    async update(id, updateData) {
        try {
            const userIndex = this.users.findIndex(u => u.id === parseInt(id));

            if (userIndex === -1) {
                return null;
            }

            const user = this.users[userIndex];

            // Atualizar apenas os campos fornecidos
            if (updateData.name) user.name = updateData.name;
            if (updateData.email) user.email = updateData.email;

            user.updateTimestamp();

            return user;
        } catch (error) {
            throw new Error(`Erro ao atualizar user: ${error.message}`);
        }
    }

    /**
     * Eliminar user
     */
    async delete(id) {
        try {
            const userIndex = this.users.findIndex(u => u.id === parseInt(id));

            if (userIndex === -1) {
                return false;
            }

            this.users.splice(userIndex, 1);
            return true;
        } catch (error) {
            throw new Error(`Erro ao eliminar user: ${error.message}`);
        }
    }

    /**
     * Verificar se email já existe
     */
    async emailExists(email, excludeId = null) {
        try {
            const user = this.users.find(u =>
                u.email === email && (excludeId ? u.id !== parseInt(excludeId) : true)
            );
            return !!user;
        } catch (error) {
            throw new Error(`Erro ao verificar email: ${error.message}`);
        }
    }
}

module.exports = UserRepository;