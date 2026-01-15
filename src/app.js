// this file is all about setting up an express server middleware

import express, { application } from 'express';

const app = express();


app.get('/', (req, res) => {
  res.status(200).send('Hello from Adilhan!');
});


export default app;