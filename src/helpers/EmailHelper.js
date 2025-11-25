const config = require('../config/index');

/**
 * Classe para simular envio de emails
 */
class EmailHelper {
    async sendWelcomeEmail(user) {
        try {
            const emailData = {
                to: user.email,
                subject: `Bem-vindo ao ${config.app.name}, ${user.name}!`,
                template: 'welcome',
                data: {
                    userName: user.name,
                    userEmail: user.email,
                    appName: config.app.name,
                    supportEmail: 'suporte@exemplo.com'
                }
            };

            console.log(`Email enviado para ${user.email}:`, emailData);

            return {
                success: true,
                message: 'Email de boas-vindas enviado com sucesso',
                timestamp: new Date().toISOString()
            };

        } catch (error) {
            console.error(`Falha ao enviar email para ${user.email}:`, error.message);

            return {
                success: false,
                message: 'Falha no envio do email',
                error: error.message,
                timestamp: new Date().toISOString()
            };
        }
    }
}

const emailHelper = new EmailHelper();

module.exports = { emailHelper };