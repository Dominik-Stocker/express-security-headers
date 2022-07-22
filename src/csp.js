const DIRECTIVES = [
  'default-src', 'script-src', 'style-src', 'img-src', 'font-src',
  'connect-src', 'media-src', 'object-src', 'frame-src', 'child-src',
  'worker-src', 'frame-ancestors', 'form-action', 'base-uri',
  'report-uri', 'report-to',
];

function buildCspValue(policy) {
  if (typeof policy === 'string') return policy;
  if (!policy || typeof policy !== 'object') return null;

  return Object.entries(policy)
    .filter(([key]) => DIRECTIVES.includes(key))
    .map(([key, values]) => {
      const v = Array.isArray(values) ? values.join(' ') : values;
      return `${key} ${v}`;
    })
    .join('; ');
}

module.exports = { buildCspValue };
