function addEntry() {
    const name = document.getElementById('nameInput').value;
    const learn = document.getElementById('learnInput').value;

    if (name === '' || learn === '') {
        alert("Please fill in both fields!");
        return;
    }

    // 1. Validate inputs
    console.log("Entry added:", { name, learn });

    // 2. Clear inputs
    document.getElementById('nameInput').value = '';
    document.getElementById('learnInput').value = '';

    alert("Entry added successfully!");
}
