const http = require('http');

const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/health',
    method: 'GET',
};

const req = http.request(options, (res) => {
    let data = '';
    res.on('data', (chunk) => {
        data += chunk;
    });
    res.on('end', () => {
        console.log('Health Check Response:', data);
    });
});

req.on('error', (error) => {
    console.error('Error:', error);
});

req.end();

const testPost = (payload) => {
    const postData = JSON.stringify(payload);
    const postOptions = {
        hostname: 'localhost',
        port: 3000,
        path: '/bfhl',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(postData),
        },
    };

    const postReq = http.request(postOptions, (res) => {
        let data = '';
        res.on('data', (chunk) => {
            data += chunk;
        });
        res.on('end', () => {
            console.log(`Response for ${Object.keys(payload)[0]}:`, data);
        });
    });

    postReq.on('error', (e) => console.error(e));
    postReq.write(postData);
    postReq.end();
};

setTimeout(() => {
    testPost({ "fibonacci": 8 });
    testPost({ "prime": [1, 4, 7, 10, 11] });
    testPost({ "lcm": [4, 6] });
    testPost({ "hcf": [8, 12] });
    // AI test will likely fail without key, but let's see the error handling
    testPost({ "AI": "What is 2+2?" });
}, 1000);
