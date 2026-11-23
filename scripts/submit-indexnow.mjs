import fs from 'fs';

const API_KEY = '1a6206bd7b8c425396b67ca0151033e2';
const HOST = 'www.flamecalculator.in';
const KEY_LOCATION = `https://${HOST}/${API_KEY}.txt`;

// 1. Verify key file exists in public/
const keyFilePath = `public/${API_KEY}.txt`;
if (!fs.existsSync(keyFilePath)) {
    console.error(`❌ Error: Key file not found at ${keyFilePath}`);
    process.exit(1);
}

const keyFileContent = fs.readFileSync(keyFilePath, 'utf8').trim();
if (keyFileContent !== API_KEY) {
    console.error(`❌ Error: Key file content (${keyFileContent}) does not match expected key (${API_KEY})`);
    process.exit(1);
}

console.log(`✅ Verified key file: ${keyFilePath} -> contains ${API_KEY}`);

// 2. Extract URLs from app/sitemap.ts
const sitemapContent = fs.readFileSync('app/sitemap.ts', 'utf8');
const urls = [];
const lines = sitemapContent.split('\n');

for (const line of lines) {
    const match = line.match(/url:\s*[`"']([^`"']+)['"`]/);
    if (match) {
        let u = match[1].replace('${BASE_URL}', `https://${HOST}`);
        if (!urls.includes(u)) {
            urls.push(u);
        }
    }
}

if (urls.length === 0) {
    console.error('❌ Error: No URLs found in app/sitemap.ts');
    process.exit(1);
}

console.log(`📋 Found ${urls.length} URLs to submit from sitemap.`);

// 3. Prepare IndexNow payload
const payload = {
    host: HOST,
    key: API_KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
};

const endpoints = [
    'https://api.indexnow.org/IndexNow',
    'https://www.bing.com/IndexNow',
    'https://yandex.com/indexnow',
];

async function submitIndexNow() {
    console.log(`\n🚀 Submitting ${urls.length} URLs to IndexNow...`);
    console.log(`Host: ${HOST}`);
    console.log(`Key Location: ${KEY_LOCATION}\n`);

    for (const endpoint of endpoints) {
        try {
            console.log(`Sending to ${endpoint}...`);
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json; charset=utf-8',
                    'User-Agent': 'FlameCalculator-IndexNow-Client/1.0',
                },
                body: JSON.stringify(payload),
            });

            const status = response.status;
            let statusText = '';

            switch (status) {
                case 200:
                    statusText = '200 OK (URLs submitted successfully)';
                    break;
                case 202:
                    statusText = '202 Accepted (URLs received, IndexNow key pending validation)';
                    break;
                case 400:
                    statusText = '400 Bad Request (Invalid format)';
                    break;
                case 403:
                    statusText = '403 Forbidden (Key invalid or key file not yet reachable on live site)';
                    break;
                case 422:
                    statusText = '422 Unprocessable Entity (URLs do not belong to host or schema mismatch)';
                    break;
                case 429:
                    statusText = '429 Too Many Requests (Rate limit reached)';
                    break;
                default:
                    statusText = `${status} ${response.statusText}`;
            }

            console.log(`➡️  Result for ${endpoint}: ${statusText}`);

            if (status !== 200 && status !== 202) {
                const responseText = await response.text();
                if (responseText) {
                    console.log(`   Response details: ${responseText}`);
                }
            }
        } catch (err) {
            console.error(`❌ Network error submitting to ${endpoint}:`, err.message);
        }
    }
}

submitIndexNow().then(() => {
    console.log('\n✨ IndexNow submission run completed.');
});
