const assert = require('node:assert/strict');
const test = require('node:test');
const { version } = require('../package.json');
const { HydraDbApi } = require('../dist/credentials/HydraDbApi.credentials.js');

// n8n adds the credential's authenticate headers to every request the node makes.
test('every request names the node package and its version in X-HydraDB-Client', () => {
	const { headers } = new HydraDbApi().authenticate.properties;
	assert.equal(headers['X-HydraDB-Client'], `hydradb-n8n-plugin/${version}`);
});
