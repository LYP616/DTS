const http = require('http');

const body = (data) => JSON.stringify(data);

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,OPTIONS');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.url === '/health') {
    res.end(body({ status: 'ok' }));
    return;
  }

  if (req.url === '/api/auth/google' && req.method === 'POST') {
    res.end(body({
      code: 0,
      message: 'Login successful',
      data: {
        token: 'mock-token',
        id: 1,
        google_id: 'mock_user_001',
        email: 'test@example.com',
        name: 'TestPlayer',
        avatar: '',
        coin_num: 0,
        choosed_skin: 1
      }
    }));
    return;
  }

  if (req.url === '/api/user/info' && req.method === 'GET') {
    res.end(body({
      code: 0,
      message: 'Success',
      data: {
        id: 1,
        google_id: 'mock_user_001',
        email: 'test@example.com',
        name: 'TestPlayer',
        avatar: '',
        coin_num: 0,
        choosed_skin: 1,
        unlocked_skins: '1'
      }
    }));
    return;
  }

  if (req.url === '/api/user/info' && req.method === 'PUT') {
    res.end(body({ code: 0, message: 'Updated successfully' }));
    return;
  }

  res.writeHead(404);
  res.end(body({ code: 1, message: 'Not found' }));
});

server.listen(8080, '0.0.0.0', () => {
  console.log('Mock server listening on http://0.0.0.0:8080');
});
