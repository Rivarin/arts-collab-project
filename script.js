import { PromptText } from "./promptText.js";
import { PromptVoidQuestion } from "./promptVoidQuestion.js";
import { PromptBooleanQuestion } from "./promptBooleanQuestion.js";

const state = {}
const textStage = document.getElementById("text-stage");
const interactablesStage = document.getElementById("interactables-stage");
let index = 0;

const flow = [
    new PromptVoidQuestion("Before entering the site, what is your name?", null, "field"),
    new PromptVoidQuestion("what is your age range?", null, "list", ["17 and below", "18-29", "30 - 49", "50 and above"]),
    new PromptVoidQuestion("what is your mother's maiden name?", null, "field"),
    new PromptBooleanQuestion("Did you lie?"),
    new PromptText(state, "Good, you're smart, although some people would give away their information", "really? why did you give your information to some random website?"),
    new PromptText(null, "data privacy issues bla bla bla, this topic isn't new to you."),
    new PromptText(null, "or it might."),
    new PromptBooleanQuestion("either way, if you have nothing to hide there shouldn't be any problem right?"),
    new PromptText(state, "NO! privacy. is. privacy.", "thats right! of course there is, after all"),
    new PromptText(null, "you wouldn't want a stranger reading all your text messages right?")
];

let isTransitioning = false;
function runStep() {
    const step = flow[index];
    if (!step) {
        return;
    }

    isTransitioning = false;
    textStage.innerHTML = "";
    interactablesStage.innerHTML = "";

    [textStage, interactablesStage].forEach((el) => {
        el.classList.remove("is-leaving", "is-entering");
        void el.offsetWidth;
        el.classList.add("is-entering");
    });

    step.render(textStage, interactablesStage, () => {
        if (isTransitioning) return;
        isTransitioning = true;

        [textStage, interactablesStage].forEach((el) => {
            el.classList.remove("is-entering");
            void el.offsetWidth;
            el.classList.add("is-leaving");
        });

        setTimeout(() => {
            index += 1;
            runStep();
        }, 300);
    }, state);
}

runStep();