const workoutToggle = document.getElementById('open-workouts');
const nutritionToggle = document.getElementById('open-nutrition');
const workoutDetails = document.getElementById('workout-details');
const nutritionDetails = document.getElementById('nutrition-details');
const extraButtons = document.querySelectorAll('.secondary-button');

function togglePanel(panel) {
    if (!panel) return;
    panel.classList.toggle('hidden');
}

function handleExtraOptionsClick(event) {
    const targetId = event.currentTarget.dataset.target;
    const panel = document.getElementById(targetId);
    if (!panel) return;
    panel.classList.toggle('hidden');
    event.currentTarget.textContent = panel.classList.contains('hidden') ? 'Mais opções' : 'Fechar opções';
}

if (workoutToggle && workoutDetails) {
    workoutToggle.addEventListener('click', () => togglePanel(workoutDetails));
}

if (nutritionToggle && nutritionDetails) {
    nutritionToggle.addEventListener('click', () => togglePanel(nutritionDetails));
}

extraButtons.forEach(button => {
    button.addEventListener('click', handleExtraOptionsClick);
});
