const { TronWeb } = require('tronweb');
const tronWeb = new TronWeb({ fullHost: 'https://api.shasta.trongrid.io' });

const addresses = [
    'THARhcK3PtF6xcdSazg3apdU9ckuCviG4S', // USDT
    'TPPFSXF6vRJ31udNYzQYKUEGrH1pepcGw2', // Collector
    'TUYmyqxKLm1NizJWYRErHWXJSXSkTtsjTA'  // Target
];

addresses.forEach(addr => {
    try {
        const hex = tronWeb.address.toHex(addr);
        console.log(`${addr} -> ${hex}`);
    } catch (e) {
        console.error(`Failed to convert ${addr}:`, e.message);
    }
});
