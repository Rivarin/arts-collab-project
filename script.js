import { PromptText } from "./promptText.js";

const stage = document.getElementById("stage");
const state = {};
let index = 0;

const flow = [
    new PromptText("welcome."),
];

function runStep() {
    const step = flow[index];
    if (!step) {
        return;
    }

    step.render(stage, state, () => {
        index += 1;
        runStep();
    });
}

runStep();