import { Router } from 'express';
const router = Router();

// Home route
router.get('/', (req, res) => {
    res.send(`
      <html>
        <head>
          <title>My Express App</title>
          <link rel="stylesheet" href="/styles.css">
        </head>
        <body style="font-family: sans-serif; text-align: center; margin-top: 50px;">
          <h1>Welcome to My Express App</h1>
          <p>Click the button to view JSON data:</p>
          <a href="/api/info">
            <button style="padding: 10px 20px; font-size: 16px; cursor: pointer;">
              Show JSON
            </button>
          </a>
        </body>
      </html>
    `);
});

export default router;
