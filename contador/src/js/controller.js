export class Controller {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        // Inicializa a visão
        this.updateView();

        // Liga eventos
        this.view.bindClick(() => this.handleIncrement());
        this.view.bindReset(() => this.handleReset());
    }

    updateView() {
        const count = this.model.count;
        const mood = this.model.getMood();
        this.view.updateCount(count, mood);
        console.log("Atualizando:", count, mood);
    }

    handleIncrement() {
        this.model.increment();
        this.updateView();
    }

    handleReset() {
        this.model.reset();
        this.updateView();
    }
}
