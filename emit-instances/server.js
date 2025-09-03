const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 1025;

// Directory containing individual log files
const LOG_DIR = './node_logs';

// Route to fetch logs by port number
app.get('/logs/:port', (req, res) => {
	const { port } = req.params;
	const logFilePath = path.join(LOG_DIR, `${port}.log`);

	// Check if the log file exists
	if (!fs.existsSync(logFilePath)) {
		return res.status(404).json({ error: `No logs found for port ${port}` });
	}

	// Read the log file and send its contents
	fs.readFile(logFilePath, 'utf8', (err, data) => {
		if (err) {
			console.error(`Error reading log file for port ${port}:`, err);
			return res.status(500).json({ error: 'Failed to read log file' });
		}
		res.set('Content-Type', 'text/plain');
		res.send(data);
	});
});

// Start the server
app.listen(PORT, () => {
	console.log(`Express server is running at http://localhost:${PORT}`);
});
