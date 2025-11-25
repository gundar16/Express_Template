const UserRepository = require('../repositories/UserRepository');
const { CreateUserDTO, UpdateUserDTO, UserResponseDTO } = require('../dto/UserDTO');
const { emailHelper } = require('../helpers/EmailHelper');
const bcrypt = require('bcrypt');

/**
 * UserService - Camada de lógica do negócio
 */
class UserService {
    constructor() {
        this.userRepository = new UserRepository();
    }

    /**
     * Criar um novo user
     */
    async createUser(userData) {
        try {
            // Criar DTO e validar dados
            const createUserDTO = new CreateUserDTO(userData.name, userData.email, userData.password);
            const validation = createUserDTO.validate();

            if (!validation.isValid) {
                throw new Error(`Dados inválidos: ${validation.errors.join(', ')}`);
            }

            // Verificar se o email já existe
            const emailExists = await this.userRepository.emailExists(createUserDTO.email);
            if (emailExists) {
                throw new Error('Email já está em uso');
            }

            // Hashing da password
            const hashedPassword = await bcrypt.hash(createUserDTO.password, 10);
            createUserDTO.password = hashedPassword;

            // Criar o user
            const user = await this.userRepository.create(createUserDTO);

            // Enviar email de boas-vindas (não bloquear se falhar)
            emailHelper.sendWelcomeEmail(user)
                .then(result => {
                    if (result.success) {
                        console.log(`✅ Email de boas-vindas enviado para ${user.email}`);
                    } else {
                        console.warn(`⚠️ Falha no envio de email para ${user.email}: ${result.message}`);
                    }
                })
                .catch(error => {
                    console.error(`❌ Erro no envio de email para ${user.email}:`, error);
                });

            // Retornar DTO de resposta (sem password)
            return new UserResponseDTO(user);
        } catch (error) {
            throw new Error(`Erro ao criar user: ${error.message}`);
        }
    }

    /**
     * Listar todos os users
     */
    async getAllUsers() {
        try {
            const users = await this.userRepository.findAll();
            return users.map(user => new UserResponseDTO(user));
        } catch (error) {
            throw new Error(`Erro ao buscar users: ${error.message}`);
        }
    }

    /**
     * Buscar user por ID
     */
    async getUserById(id) {
        try {
            if (!id || isNaN(id)) {
                throw new Error('ID inválido');
            }

            const user = await this.userRepository.findById(id);

            if (!user) {
                throw new Error('user não encontrado');
            }

            return new UserResponseDTO(user);
        } catch (error) {
            throw new Error(`Erro ao buscar user: ${error.message}`);
        }
    }

    /**
     * Buscar user por email
     */
    async getUserByEmail(email) {
        try {
            if (!email) {
                throw new Error('Email inválido');
            }

            const user = await this.userRepository.findByEmail(email);

            if (!user) {
                throw new Error('user não encontrado');
            }

            return new UserResponseDTO(user);
        } catch (error) {
            throw new Error(`Erro ao buscar user por email: ${error.message}`);
        }
    }

    /**
     * Atualizar user
     */
    async updateUser(id, updateData) {
        try {
            if (!id || isNaN(id)) {
                throw new Error('ID inválido');
            }

            // Criar DTO e validar dados
            const updateUserDTO = new UpdateUserDTO(updateData.name, updateData.email);
            const validation = updateUserDTO.validate();

            if (!validation.isValid) {
                throw new Error(`Dados inválidos: ${validation.errors.join(', ')}`);
            }

            // Verificar se o user existe
            const existingUser = await this.userRepository.findById(id);
            if (!existingUser) {
                throw new Error('user não encontrado');
            }

            // Verificar se o email já existe (que não seja o user atual)
            if (updateUserDTO.email) {
                const emailExists = await this.userRepository.emailExists(updateUserDTO.email, id);
                if (emailExists) {
                    throw new Error('Email já está em uso');
                }
            }

            // Atualizar user
            const updatedUser = await this.userRepository.update(id, updateUserDTO);

            return new UserResponseDTO(updatedUser);
        } catch (error) {
            throw new Error(`Erro ao atualizar user: ${error.message}`);
        }
    }

    /**
     * Eliminar user
     */
    async deleteUser(id) {
        try {
            if (!id || isNaN(id)) {
                throw new Error('ID inválido');
            }

            // Verificar se o user existe
            const existingUser = await this.userRepository.findById(id);
            if (!existingUser) {
                throw new Error('user não encontrado');
            }

            // Eliminar o user
            const deleted = await this.userRepository.delete(id);

            if (!deleted) {
                throw new Error('Erro ao eliminar user');
            }

            return { message: 'user eliminado com sucesso' };
        } catch (error) {
            throw new Error(`Erro ao eliminar user: ${error.message}`);
        }
    }
}

module.exports = UserService;