const express = require('express')
const bodyParser = require('body-parser')
const app = express()
app.use(bodyParser.raw({type: '*/*', limit: '10mb'}))
app.all('/*', (req, res) => {
  const out = {
    service: process.env.SERVICE_NAME || 'unknown-service',
    method: req.method,
    path: req.path,
    headers: req.headers,
    query: req.query,
  }
  try {
    if (req.body && req.body.length) {
      out.body = req.body.toString()
    }
  } catch(e){}
  res.json(out)
})
const port = process.env.PORT || 3000
app.listen(port, () => {
  console.log(`Service ${process.env.SERVICE_NAME || 'unknown-service'} listening on port ${port}`);
});
