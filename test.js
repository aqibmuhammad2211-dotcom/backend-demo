const http = require('http');

const users = [
  { name: 'Muhammad Aqib', email: 'muhammadaqib@example.com', age: 25 },
  { name: 'Abdulwaheed', email: 'abdulwaheed@example.com', age: 25 },
  { name: 'Ahmed', email: 'ahmedkhan@example.com', age: 25 },
  { name: 'Thomas Muller', email: 'thomasmuller@example.com', age: 25 },
  { name: 'kingeleven', email: 'kingeleven@example.com', age: 25, password: 'kingeleven123' },
];

function insertUser(user) {
  return new Promise((resolve) => {
    const data = JSON.stringify(user);
    const req = http.request(
      {
        hostname: 'localhost',
        port: 3000,
        path: '/api/users',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(data),
        },
      },
      (res) => {
        let body = '';
        res.on('data', (d) => (body += d));
        res.on('end', () => {
          console.log(JSON.parse(body));
          resolve();
        });
      }
    );
    req.write(data);
    req.end();
  });
}

(async () => {
  for (const user of users) {
    await insertUser(user);
  }
})();
