const defaults = require('./defaults');
const { buildHstsValue } = require('./hsts');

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
    if (config.hsts) {
      res.setHeader('Strict-Transport-Security', buildHstsValue(config));
    }
    if (config.referrerPolicy) {
      res.setHeader('Referrer-Policy', config.referrerPolicy);
    }
    next();
  };
}

module.exports = { securityHeaders };
