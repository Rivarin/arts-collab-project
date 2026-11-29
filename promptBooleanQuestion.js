export class PromptBooleanQuestion {
    constructor(textToAsk) {
        this.textToAsk = textToAsk;
    }

    render(textStage, interactablesStage, onComplete, state = null) {
        const shownText = document.createElement("p");
        shownText.textContent = this.textToAsk;
        textStage.appendChild(shownText);

        let yesButton = null;
        let noButton = null;

        const cleanup = () => {
            shownText.remove();
            if (yesButton) yesButton.remove();
            if (noButton) noButton.remove();
        };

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
            cleanup();
            yesClicked();
            onComplete();
        });
        interactablesStage.appendChild(yesButton);

        noButton = document.createElement("button");
        noButton.type = "button";
        noButton.textContent = "no";
        noButton.addEventListener("click", () => {
            cleanup();
            noClicked();
            onComplete();
        });
        interactablesStage.appendChild(noButton);
    }
}