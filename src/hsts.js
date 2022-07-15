function buildHstsValue(config) {
  let value = `max-age=${config.hstsMaxAge}`;
  if (config.hstsIncludeSubDomains) {
    value += '; includeSubDomains';
  }
  if (config.hstsPreload) {
    value += '; preload';
  }
  return value;
}

module.exports = { buildHstsValue };
