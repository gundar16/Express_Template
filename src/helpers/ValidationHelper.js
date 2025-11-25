/**
 * Função auxiliar de validação de user
 */
function validateUserInput({ name, email, password }, isUpdate = false) {

    if (!isUpdate) {
        if (!name || !email || !password) {
            throw new Error("Todos os campos (name, email, password) são obrigatórios.");
        }
    }

    // Validar nome
    if (name !== undefined) {
        if (typeof name !== "string" || name.trim().length === 0) {
            throw new Error("O nome deve ser uma string não vazia.");
        }
    }

    // Validar email
    if (email !== undefined) {
        if (typeof email !== "string" || email.trim().length === 0) {
            throw new Error("O email deve ser uma string não vazia.");
        }
    }

    // Validar password (só no create)
    if (!isUpdate && password !== undefined) {
        if (typeof password !== "string" || password.trim().length === 0) {
            throw new Error("A password deve ser uma string não vazia.");
        }
    }
}

module.exports = { validateUserInput };
