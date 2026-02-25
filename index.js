// JavaScript to manage packet capture and analysis

// Example function to start packet capture (could be connected to Flask or Django)
function startPacketCapture() {
    const statusText = document.getElementById('status-text');
    statusText.textContent = 'Capturing...';

    // Call to backend to start packet capture (this is just a placeholder)
    fetch('/start_capture', {
        method: 'POST',
    })
    .then(response => response.json())
    .then(data => {
        console.log(data);
        statusText.textContent = 'Capture Started';
    })
    .catch(error => {
        console.error('Error:', error);
        statusText.textContent = 'Error starting capture';
    });
}

// Example function to analyze packets
function analyzePackets() {
    const resultsDiv = document.getElementById('analysis-results');
    resultsDiv.textContent = 'Analyzing packets...';

    // Call to backend to analyze packets (this is just a placeholder)
    fetch('/analyze_packets', {
        method: 'POST',
    })
    .then(response => response.json())
    .then(data => {
        console.log(data);
        resultsDiv.textContent = 'Analysis completed. Results: ' + JSON.stringify(data);
    })
    .catch(error => {
        console.error('Error:', error);
        resultsDiv.textContent = 'Error analyzing packets';
    });
}

// Function to update the blacklist table (this would be called after fetching data from backend)
function updateBlacklistTable(blacklistData) {
    const tbody = document.getElementById('blacklist-table').getElementsByTagName('tbody')[0];
    blacklistData.forEach(ipData => {
        const row = tbody.insertRow();
        row.insertCell(0).textContent = ipData.ip;
        row.insertCell(1).textContent = ipData.timestamp;
    });
}

// Example function to fetch blacklist data from the backend (for dynamic updates)
function fetchBlacklistData() {
    fetch('/get_blacklist')
    .then(response => response.json())
    .then(data => {
        updateBlacklistTable(data.blacklist);
    })
    .catch(error => console.error('Error fetching blacklist:', error));
}

// Fetch blacklist data when the page loads
window.onload = function() {
    fetchBlacklistData();
};
