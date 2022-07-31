const { securityHeaders } = require('../src/index');

describe('securityHeaders defaults', () => {
  let mockReq, mockRes, headers;

  beforeEach(() => {
    headers = {};
    mockReq = {};
    mockRes = {
      setHeader: (key, value) => { headers[key] = value; },
    };
  });

  test('sets X-Content-Type-Options by default', (done) => {
    const middleware = securityHeaders();
    middleware(mockReq, mockRes, () => {
      expect(headers['X-Content-Type-Options']).toBe('nosniff');
      done();
    });
  });

  test('sets X-Frame-Options to DENY by default', (done) => {
    const middleware = securityHeaders();
    middleware(mockReq, mockRes, () => {
      expect(headers['X-Frame-Options']).toBe('DENY');
      done();
    });
  });

  test('sets HSTS header', (done) => {
    const middleware = securityHeaders();
    middleware(mockReq, mockRes, () => {
      expect(headers['Strict-Transport-Security']).toContain('max-age=');
      done();
    });
  });
});
