const list = document.getElementById('guest-list');

function renderEntry(name, learn) {
    const li = document.createElement('li');
    li.className = 'guest-entry';
    li.innerHTML = `<div class="guest-info"><strong>${name}</strong><span>Learned: ${learn}</span></div>`;
    list.appendChild(li);
}

// Example usage - Call renderEntry with sample data
document.addEventListener('DOMContentLoaded', function() {
    renderEntry('John Doe', 'JavaScript best practices');
    renderEntry('Jane Smith', 'Web performance optimization');
    renderEntry('Bob Johnson', 'Responsive design techniques');
});
