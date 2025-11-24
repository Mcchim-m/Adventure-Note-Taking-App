/* --- 1. QUILL TRACKING LOGIC --- */
const input = document.getElementById('spell-input');
const measure = document.getElementById('measure-text');
const quillContainer = document.getElementById('quill-container'); // Move the container, not the image

const updateQuillPosition = () => {
    // 1. Put text into hidden span
    measure.textContent = input.value;
    
    // 2. Measure the width
    // Limit width to prevent it flying off screen (max 430px)
    const width = Math.min(measure.offsetWidth, 430);
    
    // 3. Move the Container (X-axis only)
    quillContainer.style.transform = `translateX(${width}px)`;
};

input.addEventListener('input', () => {
    updateQuillPosition();
    
    // Add 'writing' class to trigger CSS animation on the INNER element
    quillContainer.classList.add('writing');
    
    // Remove animation shortly after typing stops
    clearTimeout(window.writingTimer);
    window.writingTimer = setTimeout(() => {
        quillContainer.classList.remove('writing');
    }, 200);
});

/* --- 2. TASK CREATION & DELETION --- */
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && input.value.trim() !== "") {
        createTask(input.value);
        input.value = "";
        updateQuillPosition(); // Reset quill to start
    }
});

function createTask(text) {
    const card = document.createElement('div');
    card.classList.add('card');
    card.draggable = true;
    card.id = 'task-' + Date.now(); // Unique ID

    // Create Text Node
    const textNode = document.createTextNode(text);
    card.appendChild(textNode);

    // Create Delete Button (The Banish Spell)
    const deleteBtn = document.createElement('span');
    deleteBtn.innerHTML = '&times;'; // The 'X' symbol
    deleteBtn.className = 'delete-btn';
    deleteBtn.title = "Banish this spell";
    
    // Delete Logic
    deleteBtn.addEventListener('click', () => {
        // Simple fade out effect
        card.style.opacity = '0';
        card.style.transform = 'scale(0.8)';
        setTimeout(() => {
            card.remove();
        }, 300); // Wait for animation
    });

    card.appendChild(deleteBtn);

    // Add Drag Events
    card.addEventListener('dragstart', dragStart);
    card.addEventListener('dragend', dragEnd);

    // Add to first column
    document.getElementById('todo').appendChild(card);
}

/* --- 3. DRAG AND DROP LOGIC --- */
let draggedItem = null;

function dragStart(e) {
    // If the user clicked the delete button, do not start drag
    if(e.target.className === 'delete-btn') {
        e.preventDefault();
        return;
    }
    draggedItem = this;
    setTimeout(() => this.classList.add('dragging'), 0);
}

function dragEnd() {
    this.classList.remove('dragging');
    draggedItem = null;
}

const columns = document.querySelectorAll('.column');

columns.forEach(column => {
    column.addEventListener('dragover', (e) => {
        e.preventDefault();
        column.classList.add('drag-over');
    });

    column.addEventListener('dragleave', () => {
        column.classList.remove('drag-over');
    });

    column.addEventListener('drop', (e) => {
        e.preventDefault();
        column.classList.remove('drag-over');
        if (draggedItem) {
            column.appendChild(draggedItem);
        }
    });
});

// Initial demo tasks
createTask("Gather moonstones");
createTask("Transfigure the tea cups");