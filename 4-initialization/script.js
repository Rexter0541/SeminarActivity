const list = document.getElementById('guest-list');

// Load data on startup
window.onload = function() {
    console.log("Application initialized");
    loadEntries();
};

function loadEntries() {
    const savedData = localStorage.getItem('guestbook_entries');
    if (savedData) {
        const entries = JSON.parse(savedData);
        entries.forEach(entry => renderEntry(entry.name, entry.learn));
        console.log("Loaded " + entries.length + " entries from storage");
    } else {
        console.log("No saved entries found");
    }
}

function renderEntry(name, learn) {
    const li = document.createElement('li');
    li.className = 'guest-entry';
    li.innerHTML = `<div class="guest-info"><strong>${name}</strong><span>Learned: ${learn}</span></div>`;
    list.appendChild(li);
}
