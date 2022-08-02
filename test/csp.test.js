const { buildCspValue } = require('../src/csp');

describe('buildCspValue', () => {
  test('returns string CSP as-is', () => {
    const result = buildCspValue("default-src 'self'");
    expect(result).toBe("default-src 'self'");
  });

  test('builds CSP from object', () => {
    const result = buildCspValue({
      'default-src': ["'self'"],
      'script-src': ["'self'", 'cdn.example.com'],
    });
    expect(result).toContain("default-src 'self'");
    expect(result).toContain("script-src 'self' cdn.example.com");
  });

  test('returns null for invalid input', () => {
    expect(buildCspValue(null)).toBeNull();
    expect(buildCspValue(undefined)).toBeNull();
  });
});
