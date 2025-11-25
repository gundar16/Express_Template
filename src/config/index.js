const config = {
    // Configurações do servidor
    server: {
        port: process.env.PORT || 3000,
        host: process.env.HOST || 'localhost'
    },

    // Configurações da base de dados
    database: {
        url: process.env.DATABASE_URL || "postgres://connection",
        maxConnections: process.env.DB_MAX_CONNECTIONS || 10,
        timeout: process.env.DB_TIMEOUT || 30000
    },

    // Configurações de autenticação
    auth: {
        jwtSecret: process.env.JWT_SECRET || 'your-secret-key',
        jwtExpiresIn: process.env.JWT_EXPIRES_IN || '24h',
        bcryptRounds: process.env.BCRYPT_ROUNDS || 10
    },

    // Configurações da aplicação
    app: {
        name: 'ArchProj API',
        version: '1.0.0',
        env: process.env.NODE_ENV || 'development'
    }
};

module.exports = config;