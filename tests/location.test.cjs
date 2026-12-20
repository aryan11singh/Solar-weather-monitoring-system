const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

test('IP location accepts zero latitude or longitude', async () => {
  const source = fs.readFileSync(path.join(__dirname, '..', 'api.js'), 'utf8');
  for (const [latitude, longitude] of [[0, 37], [51, 0], [0, 0]]) {
    const context = vm.createContext({
      fetch: async () => ({json: async () => ({latitude, longitude, city: 'Test'})})
    });
    vm.runInContext(source, context);
    const location = await vm.runInContext('detectLocationByIP()', context);
    assert.equal(location.lat, latitude);
    assert.equal(location.lon, longitude);
  }
});
