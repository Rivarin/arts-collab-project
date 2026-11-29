export class PromptText {
    constructor(prompt) {
        this.prompt = prompt;
    }

    render(stage, state, onComplete) {
        const text = document.createElement("p")
        text.textContent = "hello world!"
        stage.appendChild(text);
    }
}