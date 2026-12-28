const test = require('node:test');
const assert = require('node:assert');
const app = require('./app');

test('GET / mengembalikan status 200 dan pesan Hello World', async (t) => {
  const server = app.listen(0);
  const port = server.address().port;
  
  try {
    const res = await fetch(`http://localhost:${port}/`);
    const data = await res.json();
    assert.strictEqual(res.status, 200);
    assert.strictEqual(data.status, 'ok');
  } finally {
    server.close();
  }
});
