module.exports = {
  noSniff: true,
  frameOptions: 'DENY',
  xssProtection: true,
  hsts: true,
  hstsMaxAge: 31536000,
  hstsIncludeSubDomains: true,
  referrerPolicy: 'strict-origin-when-cross-origin',
  csp: null,
};
