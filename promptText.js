export class PromptText {
    constructor(state, trueText, falseText = null, stateKey = "value", buttonText = "next", inverted = false) {
        this.state = state;
        this.trueText = trueText;
        this.falseText = falseText;
        this.stateKey = stateKey;
        this.buttonText = buttonText;
        this.inverted = inverted;
    }

    render(textStage, interactablesStage, onComplete) {
        const shownText = document.createElement("p");

        if (this.state && this.falseText !== null) {
            const val = this.state[this.stateKey];
            const isTruthy = val === true || val === "true" || val === "yes";
            shownText.textContent = isTruthy ? this.trueText : this.falseText;
        } else {
            shownText.textContent = this.trueText;
        }

        textStage.appendChild(shownText);

        const nextButton = document.createElement("button");
        nextButton.type = "button";
        nextButton.textContent = this.buttonText;
        nextButton.addEventListener("click", () => {
            onComplete();
        });
        interactablesStage.appendChild(nextButton);
    }
}