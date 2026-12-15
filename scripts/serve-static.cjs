'use strict';
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const types = {'.html':'text/html; charset=utf-8','.txt':'text/plain; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.woff2':'font/woff2','.png':'image/png','.ico':'image/x-icon'};
function createServer(directory, prefix = '') {
  const root = path.resolve(directory);
  return http.createServer(async (req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    if (!['GET','HEAD'].includes(req.method)) {res.writeHead(405, {Allow:'GET, HEAD'}).end();return;}
    try {
      const url = new URL(req.url, 'http://localhost');
      const pathname = decodeURIComponent(url.pathname);
      if (prefix && pathname === prefix) {res.writeHead(308,{Location:prefix+'/'}).end();return;}
      if (!pathname.startsWith(prefix + '/')) {res.writeHead(404).end();return;}
      let file = path.resolve(root, '.' + pathname.slice(prefix.length));
      if (file !== root && !file.startsWith(root + path.sep)) {res.writeHead(403).end();return;}
      const stat = await fs.stat(file);
      if (stat.isDirectory()) {
        if (!pathname.endsWith('/')) {res.writeHead(308,{Location:pathname+'/'+url.search}).end();return;}
        file = path.join(file,'index.html');
      }
      const bytes=await fs.readFile(file);
      res.writeHead(200,{'Content-Type':types[path.extname(file)] || 'application/octet-stream','Content-Length':bytes.length});
      res.end(req.method === 'HEAD' ? undefined : bytes);
    } catch {res.writeHead(404).end('Page introuvable');}
  });
}
module.exports={createServer};
if (require.main === module) {
  const portArg = process.argv.indexOf('--port');
  const port = Number(portArg >= 0 ? process.argv[portArg+1] : process.env.PORT || 3000);
  const root=path.resolve(__dirname,'../out');
  fs.access(path.join(root,'index.html')).then(()=>{
    const prefix=process.env.NEXT_PUBLIC_BASE_PATH || '';
    createServer(root,prefix).listen(port,'127.0.0.1',()=>console.log('Artisans Comores — http://127.0.0.1:'+port+prefix+'/'));
  }).catch(()=>{console.error('Export absent. Exécutez npm run build avant npm start.');process.exitCode=1;});
}
