
const http = require('http');
const url  = require('url');

const PORT = 3000;

// route handler

function handleEcho(req, res) {
  const responseData = {
    message : 'All headers!',
    method  : req.method,
    url     : req.url,
    headers : req.headers,   
    timestamp: new Date().toISOString()
  };

  res.writeHead(200, {
    'Content-Type' : 'application/json',
    'X-Custom-Header': 'echo-endpoint', 
  });
  res.end(JSON.stringify(responseData, null, 2));
}


function handleSlow(req, res) {
  const parsedUrl = url.parse(req.url, true);  
  const delay = parseInt(parsedUrl.query.ms) || 1000;  

  const safeDelay = Math.min(delay, 10000);

  console.log(` /slow called — waiting ${safeDelay}ms...`);

  setTimeout(() => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      message  : `Response delayed by ${safeDelay}ms`,
      requested: delay,
      actual   : safeDelay,
      timestamp: new Date().toISOString()
    }, null, 2));
    console.log(`/slow responded after ${safeDelay}ms`);
  }, safeDelay);
}


function handleCache(req, res) {
  const etag = `"v1-products-${Date.now()}"`;

  const clientEtag = req.headers['if-none-match'];


  if (clientEtag) {
    console.log(` Cache HIT — sending 304`);
    res.writeHead(304, {
      'ETag'         : clientEtag,  
      'Cache-Control': 'max-age=300, must-revalidate',
    });
    res.end();  
    return;
  }

  console.log(` Cache MISS — sending full response`);
  const data = {
    products : [
      { id: 1, name: 'iPhone 14', price: 999  },
      { id: 2, name: 'MacBook Pro', price: 1999 },
    ],
    cached: false,
    etag  : etag,
  };

  res.writeHead(300, {
    'Content-Type' : 'application/json',
    'ETag'         : etag,
    'Cache-Control': 'max-age=300, must-revalidate',
    'Last-Modified': new Date().toUTCString(),
    'Vary'         : 'Accept-Encoding',
  });
  res.end(JSON.stringify(data, null, 2));
}

// main server

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');

  const pathname = url.parse(req.url).pathname;

  console.log(` ${req.method} ${req.url}`);

  if (pathname === '/echo') {
    handleEcho(req, res);
  } else if (pathname === '/slow') {
    handleSlow(req, res);
  } else if (pathname === '/cache') {
    handleCache(req, res);
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      error    : 'Route not found',
      available: ['/echo', '/slow?ms=3000', '/cache'],
    }));
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Try: curl http://localhost:${PORT}/echo`);
  console.log(`Try: curl "http://localhost:${PORT}/slow?ms=3000"`);
  console.log(`Try: curl http://localhost:${PORT}/cache`);
});