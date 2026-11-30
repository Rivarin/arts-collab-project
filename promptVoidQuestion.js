export class PromptVoidQuestion {
    constructor(textToAsk, textPlaceholder, type, listOptions = []) {
        this.textToAsk = textToAsk;
        this.type = type;
        this.listOptions = listOptions ?? [];
        this.textPlaceholder = textPlaceholder ?? "...";
    }

    render(textStage, interactablesStage, onComplete) {
        const shownText = document.createElement("p");
        shownText.textContent = this.textToAsk;
        textStage.appendChild(shownText);

        let inputField = null;
        let nextButton = null;
        const optionButtons = [];

        if (this.type === "field") {
            inputField = document.createElement("input");
            inputField.type = "text";
            inputField.placeholder = this.textPlaceholder;
            interactablesStage.appendChild(inputField);

            nextButton = document.createElement("button");
            nextButton.type = "button";
            nextButton.textContent = "next";
            nextButton.addEventListener("click", () => {
                const value = inputField.value.trim();
                if (!value) {
                    inputField.focus();
                    return;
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
                    onComplete();
                });

                optionButtons.push(listButton);
                interactablesStage.appendChild(listButton);
            }
        }
    }
}