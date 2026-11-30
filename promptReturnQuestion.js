export class PromptReturnQuestion {
    constructor(textToAsk, stateKey, textPlaceholder, type, listOptions = [], isLegal = false) {
        this.textToAsk = textToAsk;
        this.stateKey = stateKey;
        this.type = type;
        this.listOptions = listOptions ?? [];
        this.textPlaceholder = textPlaceholder ?? "...";
        this.isLegal = isLegal;
    }

    render(textStage, interactablesStage, onComplete, state = null) {
        const shownText = document.createElement("p");
        shownText.textContent = this.textToAsk;

        if (this.isLegal || this.textToAsk.includes("\n")) {
            shownText.classList.add("legal-text");
        }

        textStage.appendChild(shownText);

        if (this.type === "field") {
            const inputField = document.createElement("input");
            inputField.type = "text";
            inputField.placeholder = this.textPlaceholder;
            interactablesStage.appendChild(inputField);

            const nextButton = document.createElement("button");
            nextButton.type = "button";
            nextButton.textContent = "next";
            nextButton.addEventListener("click", () => {
                if (state && this.stateKey) {
                    state[this.stateKey] = inputField.value.trim();
                }
                onComplete();
            });
            interactablesStage.appendChild(nextButton);
        } else if (this.type === "list") {
            for (let i = 0; i < this.listOptions.length; i++) {
                const listButton = document.createElement("button");
                listButton.type = "button";
                listButton.textContent = this.listOptions[i];
                listButton.addEventListener("click", () => {
                    if (state && this.stateKey) {
                        state[this.stateKey] = this.listOptions[i];
                    }
                    onComplete();
                });
                interactablesStage.appendChild(listButton);
            }
        }
    }
}