export class PromptText {
    constructor(state = null, textToWrite, otherTextToWrite) {
        this.state = state;
        this.textToWrite = textToWrite;
        this.otherTextToWrite = otherTextToWrite;
    }

    render(textStage, interactablesStage, onComplete) {
        const shownText = document.createElement("p");

        if (this.state === null) {
            shownText.textContent = this.textToWrite;
        } else if (this.state.value === "true") {
            this.state.value = null
            shownText.textContent = this.textToWrite;
        } else if (this.state.value === "false") {
            this.state.value = null
            shownText.textContent = this.otherTextToWrite;
        }

        textStage.appendChild(shownText);

        const nextButton = document.createElement("button");
        nextButton.type = "button";
        nextButton.textContent = "next";
        nextButton.addEventListener("click", () => {
            shownText.remove();
            nextButton.remove();
            onComplete();
        });

        interactablesStage.appendChild(nextButton);
    }
}