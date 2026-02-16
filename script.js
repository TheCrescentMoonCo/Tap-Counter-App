document.addEventListener("DOMContentLoaded", () => {

    const screen = document.getElementById('screen');
    const plusButton = document.getElementById('plus-button');
    const minusButton = document.getElementById('minus-button');
    const resetButton = document.getElementById('reset-button');

    let initialCountValue = 0;

    function updateScreen() {
        screen.textContent = initialCountValue;
    }

    updateScreen();

    plusButton.addEventListener('click', () => {
        initialCountValue++;
        updateScreen();
    });

    minusButton.addEventListener('click', () => {
        initialCountValue = Math.max(0, initialCountValue - 1);
        updateScreen();
    });

    resetButton.addEventListener('click', () => {
        initialCountValue = 0;
        updateScreen();
    });

});
