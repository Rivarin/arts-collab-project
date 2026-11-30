export class PromptBooleanQuestion {
    constructor(textToAsk, isLegal = false) {
        this.textToAsk = textToAsk;
        this.isLegal = isLegal;
    }

    render(textStage, interactablesStage, onComplete, state = null) {
        const shownText = document.createElement("p");
        shownText.textContent = this.textToAsk;

        if (this.isLegal || this.textToAsk.includes("\n")) {
            shownText.classList.add("legal-text");
        }

        textStage.appendChild(shownText);

        let yesButton = null;
        let noButton = null;

        const yesClicked = () => {
            if (state) state.value = "true";
        };

        const noClicked = () => {
            if (state) state.value = "false";
        };

        yesButton = document.createElement("button");
        yesButton.type = "button";
        yesButton.textContent = "yes";
        yesButton.addEventListener("click", () => {
            yesClicked();
            onComplete();
        });
        interactablesStage.appendChild(yesButton);

        noButton = document.createElement("button");
        noButton.type = "button";
        noButton.textContent = "no";
        noButton.addEventListener("click", () => {
            noClicked();
            onComplete();
        });
        interactablesStage.appendChild(noButton);
    }
}