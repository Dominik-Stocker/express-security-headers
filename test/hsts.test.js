const { buildHstsValue } = require('../src/hsts');

describe('buildHstsValue', () => {
  test('builds basic HSTS value', () => {
    const result = buildHstsValue({ hstsMaxAge: 31536000 });
    expect(result).toBe('max-age=31536000');
  });

  test('includes subdomains', () => {
    const result = buildHstsValue({
      hstsMaxAge: 31536000,
      hstsIncludeSubDomains: true,
    });
    expect(result).toContain('includeSubDomains');
  });

  test('includes preload', () => {
    const result = buildHstsValue({
      hstsMaxAge: 31536000,
      hstsPreload: true,
    });
    expect(result).toContain('preload');
  });
});
