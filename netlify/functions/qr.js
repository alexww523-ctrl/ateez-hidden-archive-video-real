const QRCode = require('qrcode');

exports.handler = async (event) => {
  try {
    const url = event.queryStringParameters && event.queryStringParameters.url;
    if (!url || !/^https?:\/\//i.test(url)) {
      return {
        statusCode: 400,
        headers: { 'content-type': 'text/plain; charset=utf-8' },
        body: 'Missing or invalid url parameter'
      };
    }

    const svg = await QRCode.toString(url, {
      type: 'svg',
      margin: 1,
      width: 680,
      errorCorrectionLevel: 'M',
      color: { dark: '#050505', light: '#ffffff' }
    });

    return {
      statusCode: 200,
      headers: {
        'content-type': 'image/svg+xml; charset=utf-8',
        'cache-control': 'no-store'
      },
      body: svg
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: { 'content-type': 'text/plain; charset=utf-8' },
      body: `QR generation failed: ${error.message}`
    };
  }
};
