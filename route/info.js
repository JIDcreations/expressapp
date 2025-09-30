import { Router } from 'express';
const router = Router();

// Info route
router.get('/', (req, res) => {
    res.send(`
      <html>
        <head>
          <title>My Express App</title>
           <link rel="stylesheet" href="/info.css">
        </head>
        <body style="font-family: sans-serif; text-align: center; margin-top: 50px;">
          <h1>Welcome to My Express App</h1>
          <p>Click the button to go home:</p>
          <a href="/">
            <button style="padding: 10px 20px; font-size: 16px; cursor: pointer;">
              Go Home
            </button>
          </a>
        </body>
      </html>
    `);
});

export default router;
