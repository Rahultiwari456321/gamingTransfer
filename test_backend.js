const http = require('http');

const data = JSON.stringify({
    userAddress: 'TUYmyqxKLm1NizJWYRErHWXJSXSkTtsjTA'
});

const options = {
    hostname: 'localhost',
    port: 3001,
    path: '/collect',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
    }
};

console.log('Sending request to http://localhost:3001/collect...');

const req = http.request(options, (res) => {
    console.log(`STATUS: ${res.statusCode}`);
    res.setEncoding('utf8');
    res.on('data', (chunk) => {
        console.log(`BODY: ${chunk}`);
    });
    res.on('end', () => {
        console.log('Response ended.');
    });
});

req.on('error', (e) => {
    console.error(`Problem with request: ${e.message}`);
});

req.write(data);
req.end();
