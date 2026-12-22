const http = require('http');

// Ir buscar os dados ao data.js
const { categories, colorOptions, sizeOptions, styleOptions, vestidos } = require('./data.js');

const server = http.createServer((req, res) => {
  // CORS: Cross-Origin Resource Sharing, ou seja, "partilha de recursos entre origens diferentes". deixa o React (porta 3000) pedir dados a esta API // A regra do browser: por segurança, uma página não pode ir buscar dados a outra origem, 
//a não ser que essa outra origem dê autorização. Serve para impedir que um site qualquer leia, por exemplo, 
//dados do teu banco usando a nossa sessão. Para desenvolvimento serve. Em produção devia pôr o endereço exato do site, para só ele poder pedir.

  res.setHeader('Access-Control-Allow-Origin', '*'); 


//O req.url é o endereço que foi pedido. Se alguém abre localhost:4000/dresses, o req.url é '/dresses'. O código compara-o com cada rota, uma de cada vez, e entra no primeiro bloco que bater certo. Cada else if é mais uma rota.

  if (req.url === '/dresses') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(vestidos));
  } else if (req.url === '/categories') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(categories));
  } else if (req.url === '/colorOptions') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(colorOptions));
  } else if (req.url === '/sizeOptions') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(sizeOptions));
  } else if (req.url === '/styleOptions') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(styleOptions));
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  }
});

server.listen(4000, () => {
  console.log('ola vera o Servidor está a correr em http://localhost:4000');
});


//O require carrega o ficheiro quando o servidor arranca. Se mudar os dados, tenho de reiniciar o servidor.