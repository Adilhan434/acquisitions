// this file is all about running that server, implementing logging, and everything to make sure thata server is running smoothly
import app from './app.js'

const port = 3000;

app.get('/', (req, res) => {
    res.send('Hello World!');
    });

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});

