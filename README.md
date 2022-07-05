# express-security-headers

Lightweight Express.js middleware for setting security-related HTTP headers.

## Install

```bash
npm install express-security-headers
```

## Usage

```js
const express = require('express');
const { securityHeaders } = require('express-security-headers');

const app = express();
app.use(securityHeaders());
```

## Headers Set

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Strict-Transport-Security` (HSTS)
- `Content-Security-Policy`
- `X-XSS-Protection`
- `Referrer-Policy`

## License

MIT
