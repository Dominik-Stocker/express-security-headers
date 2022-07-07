/**
 * Express security headers middleware.
 */

const defaults = require('./defaults');

function securityHeaders(options = {}) {
  const config = { ...defaults, ...options };

  return function securityHeadersMiddleware(req, res, next) {
    if (config.noSniff) {
      res.setHeader('X-Content-Type-Options', 'nosniff');
    }
    if (config.frameOptions) {
      res.setHeader('X-Frame-Options', config.frameOptions);
    }
    if (config.xssProtection) {
      res.setHeader('X-XSS-Protection', '1; mode=block');
    }
    next();
  };
}

module.exports = { securityHeaders };
