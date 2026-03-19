const axios = require('axios');

async function check() {
    try {
        console.log('Sending request...');
        const res = await axios.post('http://localhost:3001/admin/check-balance', {
            userAddress: 'TQjFXxxBq2THr96TixKFHEoT1v8ZjdsK4R'
        });
        console.log('Response:', JSON.stringify(res.data, null, 2));
    } catch (error) {
        if (error.response) {
            console.log('Error Status:', error.response.status);
            console.log('Error Data:', error.response.data);
        } else {
            console.log('Error:', error.message);
        }
    }
}

check();
