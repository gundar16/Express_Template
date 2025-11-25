const express = require('express');
const config = require('./config/index');
const Routes = require('./routes/index');

/**
 * Aplicação principal
 */
class App {
  constructor() {
    this.app = express();
    this.port = config.server.port;
    this.host = config.server.host;

    this.initializeMiddlewares();
    this.initializeRoutes();
  }

  /**
   * Configurar middlewares globais
   */
  initializeMiddlewares() {
    // Middleware para parsing de JSON
    this.app.use(express.json({ limit: '10mb' }));

    // Middleware para parsing de URL encoded
    this.app.use(express.urlencoded({ extended: true }));

    // Middleware para CORS (básico)
    this.app.use((req, res, next) => {
      // Permite qualquer origem (não recomendado para produção, deve ser configurado adequadamente com os domínios permitidos)
      res.header('Access-Control-Allow-Origin', '*');
      // Permite os métodos GET, POST, PUT, DELETE e OPTIONS
      res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
      // Permite os cabeçalhos Content-Type e Authorization bastante comum
      res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');

      if (req.method === 'OPTIONS') {
        res.sendStatus(200);
      } else {
        next();
      }
    });
  }

  /**
   * Configurar rotas
   */
  initializeRoutes() {
    // Rota inicial
    this.app.get('/', (req, res) => {
      res.json({
        success: true,
        message: `Bem-vindo ao ${config.app.name}!`,
        version: config.app.version,
        environment: config.app.env,
        timestamp: new Date().toISOString(),
        endpoints: {
          users: '/api/users',
          documentation: 'Veja o README para mais informações'
        }
      });
    });

    // Configurar rotas da API
    const routes = new Routes();
    this.app.use('/api', routes.getRouter());
  }

  /**
   * Iniciar servidor
   */
  start() {
    this.app.listen(this.port, this.host, () => {
      console.log(`Servidor online em http://${this.host}:${this.port}/`);
    });
  }
}

const app = new App();

module.exports = app;