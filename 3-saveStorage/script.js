function saveToStorage(name, learn) {
    let entries = [];
    const savedData = localStorage.getItem('guestbook_entries');
    if (savedData) {
        entries = JSON.parse(savedData);
    }
    entries.push({ name: name, learn: learn });
    localStorage.setItem('guestbook_entries', JSON.stringify(entries));
    console.log("Data saved to storage:", { name, learn });
}

function saveEntry() {
    const name = prompt("Enter name:");
    const learn = prompt("What did you learn?");
    
    if (name && learn) {
        saveToStorage(name, learn);
        alert("Entry saved to storage!");
    }
}

function viewStoredData() {
    const savedData = localStorage.getItem('guestbook_entries');
    const displayDiv = document.getElementById('storage-display');
    
    if (savedData) {
        const entries = JSON.parse(savedData);
        displayDiv.innerHTML = '<h2>Stored Entries:</h2><pre>' + JSON.stringify(entries, null, 2) + '</pre>';
    } else {
        displayDiv.innerHTML = '<p>No data stored yet.</p>';
    }
}

function clearStorage() {
    if (confirm("Are you sure you want to clear all storage?")) {
        localStorage.removeItem('guestbook_entries');
        document.getElementById('storage-display').innerHTML = '<p>Storage cleared!</p>';
    }
}
