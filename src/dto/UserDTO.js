/**
 * DTO para criação de usuário
 */
class CreateUserDTO {
    constructor(name, email, password) {
        this.name = name;
        this.email = email;
        this.password = password;
    }

    // Validação básica dos dados
    validate() {
        const errors = [];

        if (!this.name || this.name.trim().length < 2) {
            errors.push('Nome deve ter pelo menos 2 caracteres');
        }

        if (!this.email || !this.isValidEmail(this.email)) {
            errors.push('Email deve ter um formato válido');
        }

        if (!this.password || this.password.length < 6) {
            errors.push('Password deve ter pelo menos 6 caracteres');
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
}

/**
 * DTO para atualização de usuário
 */
class UpdateUserDTO {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }

    validate() {
        const errors = [];

        if (this.name && this.name.trim().length < 2) {
            errors.push('Nome deve ter pelo menos 2 caracteres');
        }

        if (this.email && !this.isValidEmail(this.email)) {
            errors.push('Email deve ter um formato válido');
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
}

/**
 * DTO para resposta de usuário (sem dados sensíveis)
 */
class UserResponseDTO {
    constructor(user) {
        this.id = user.id;
        this.name = user.name;
        this.email = user.email;
        this.createdAt = user.createdAt;
        this.updatedAt = user.updatedAt;
    }
}

module.exports = {
    CreateUserDTO,
    UpdateUserDTO,
    UserResponseDTO
};