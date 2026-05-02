const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DIST_DIR = path.join(__dirname, 'dist');

app.use(cors());
app.use(bodyParser.json());
app.use('/designs', express.static(path.join(__dirname, 'designs')));

const DATA_DIR = path.join(__dirname, 'data', 'sessions');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Endpoint to save game state
app.post('/api/save', (req, res) => {
    const { knightCode, state } = req.body;
    if (!knightCode) return res.status(400).send('Missing knightCode');

    const filePath = path.join(DATA_DIR, `${knightCode.toUpperCase()}.json`);
    fs.writeFileSync(filePath, JSON.stringify(state, null, 2));
    res.send({ status: 'success' });
});

// Endpoint to load game state
app.get('/api/load/:knightCode', (req, res) => {
    const knightCode = req.params.knightCode.toUpperCase();
    const filePath = path.join(DATA_DIR, `${knightCode}.json`);

    if (fs.existsSync(filePath)) {
        const data = fs.readFileSync(filePath);
        res.send(JSON.parse(data));
    } else {
        res.status(404).send('No session found');
    }
});

if (fs.existsSync(DIST_DIR)) {
    app.use(express.static(DIST_DIR));

    app.get(/^(?!\/api|\/designs).*/, (req, res) => {
        res.sendFile(path.join(DIST_DIR, 'index.html'));
    });
} else {
    app.get('/', (req, res) => {
        res.status(503).send('Frontend build not found. Run "npm run build" for production or "npm run dev" for local development.');
    });
}

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
