export class Model {
    constructor() {
        this._count = 0;
    }

    get count() {
        return this._count;
    }

    increment() {
        this._count++;
    }

    reset() {
        this._count = 0;
    }

    /**
     * Retorna o humor com base na contagem atual
     */
    getMood() {
        if (this._count <= 15) {
            return "Tranquilo 😌";
        } else if (this._count <= 50) {
            return "Animado 😃";
        } else {
            return "Eufórico 🤪";
        }
    }
}
