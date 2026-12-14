function toggleGoal() {
    const goal = document.getElementById('goal');
    const button = document.querySelector('button');

    goal.hidden = !goal.hidden;
    button.textContent = goal.hidden ? 'Показати мету роботи' : 'Сховати мету роботи';
    button.setAttribute('aria-expanded', String(!goal.hidden));
}
