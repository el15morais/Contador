export class View {
    constructor() {
        this.counterDisplay = document.getElementById('counter-display');
        this.clickButton = document.getElementById('click-button');
        this.resetButton = document.getElementById('reset-button');
    }

    updateCount(count, mood) {
        this.counterDisplay.textContent = `${count} — ${mood}`;
    }

    bindClick(handler) {
        this.clickButton.addEventListener('click', handler);
    }

    bindReset(handler) {
        this.resetButton.addEventListener('click', handler);
    }
}
