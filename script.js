import { PromptText } from "./promptText.js";
import { PromptVoidQuestion } from "./promptVoidQuestion.js";
import { PromptBooleanQuestion } from "./promptBooleanQuestion.js";
import { PromptReturnQuestion } from "./promptReturnQuestion.js";
import { ComputeLogic } from "./computeLogic.js";

const state = {}
const textStage = document.getElementById("text-stage");
const interactablesStage = document.getElementById("interactables-stage");
let index = 0;

const flow = [
    new PromptVoidQuestion("Are you a robot?", null, "list", ["no", "skip"]),
    new PromptReturnQuestion("We use cookies to improve your browsing experience, analyze site traffic, and personalize content. \n\n Accept all cookies?", "hasCookies", null, "list", ["accept all", "reject all"], true),
    new PromptVoidQuestion("Before entering the site, what is your name?", null, "field"),
    new PromptVoidQuestion("What is your age range?", null, "list", ["17 and below", "18-29", "30 - 49", "50 and above"]),
    new PromptVoidQuestion("What country are you from??", null, "field"),
    new PromptVoidQuestion("What is your current relationship status?", null, "list", ["single", "taken", "it's complicated"]),
    new PromptReturnQuestion("Do you live alone", "isAlone", null, "list", ["yes", "no"]),
    new PromptVoidQuestion("Are you employed?", null, "list", ["yes", "no"]),
    new PromptVoidQuestion("Do you consider yourself an honest person?", null, "list", ["yes", "mostly", "no"]),
    new PromptReturnQuestion("Answer this honestly, did you lie?", "didLie", null, "list", ["yes", "no"]),
    new PromptText(state, "Good, you're smart, although some people would give away their information", "really? why did you give your information to some random website?", "didLie"),
    new PromptText(null, "..."),
    new ComputeLogic("isAlone", "didLie", "xor", "actuallyAlone"),
    new PromptText(null, "Now all you have to do is read the terms and conditions before continuing "),
    new PromptBooleanQuestion(`Terms and Conditions of Use — standardprocedure.co
Effective Date: Immediately Upon Page Load | Last Revised: Moments Ago

1. Acceptance of Terms. By accessing, browsing, or using standardprocedure.co ("the Service"), you agree to be bound by these Terms and Conditions of Use, all applicable laws and regulations, and any operational guidelines referenced herein.
2. Permitted Use. You are granted a limited, non-exclusive, non-transferable, revocable license to access and view the Service solely for personal, non-commercial purposes in accordance with these Terms.
3. User Conduct. You agree not to use the Service in any manner that could disable, overburden, damage, or impair the site, or interfere with any other party's use and enjoyment of the Service.
4. Standard Information Processing. In the course of operating the Service, certain technical, session, and interaction data may be collected and processed to maintain functionality, improve performance, and support routine service operations.
5. Cookies and Session State. The Service may utilize browser storage, session states, and similar technologies to preserve continuity across steps, remember preferences, and ensure consistent presentation.
6. Intellectual Property. All layout structures, text elements, scripts, and visual components presented through the Service are owned by or licensed to standardprocedure.co and are protected by applicable intellectual property rights.
7. Data Collection & Transfer. You agree to having all your personal details, browser fingerprints, local storage artifacts, private messages, unsent drafts, and future regrets obtained, indexed, archived, and sold by standardprocedure.co and its unnamed third-party affiliates, data brokers, and algorithmic partners.
8. Third-Party Syndication. Once transferred, your data ceases to be yours in any meaningful legal or philosophical sense. standardprocedure.co bears no responsibility for how enthusiastically external entities monetize your predictability.
9. Retroactive Consent. This agreement applies not only to your current session, but retroactively to every search query, late-night impulse click, and deleted tab you have generated since 2016.
10. Illusion of Choice. Any "no," "decline," or "manage preferences" interface elements presented by the Service exist purely for aesthetic balance and emotional comfort, and do not constitute an actionable opt-out mechanism.
11. Modifications to Terms. standardprocedure.co reserves the right to revise or update these Terms from time to time at its sole discretion. Continued use of the Service following any changes constitutes acceptance of the revised Terms.
12. Third-Party Links. The Service may contain references or links to external resources not operated by standardprocedure.co, and we assume no responsibility for the content, policies, or practices of any third-party sites.
13. Governing Law. These Terms shall be governed by and construed in accordance with standard applicable regulatory frameworks, without regard to conflict of law provisions.
14. Limitation of Liability. The Service is provided "as is" and "as available" without warranties of any kind, either express or implied. In no event shall standardprocedure.co be liable for any indirect, incidental, or consequential damages arising out of your use of the Service.

Do you agree?`, true),
    new PromptText(state, "Good.", "oh..."),
    new PromptText(null, "..."),
    new PromptText(state, "Did you read it?", "Guess you read it huh?", "value", "...", true),
    new PromptText(null, "7. Data Collection & Transfer. You agree to having all your personal details, browser fingerprints, local storage artifacts, private messages, unsent drafts, and future regrets obtained, indexed, archived, and sold by standardprocedure.co and its unnamed third-party affiliates, data brokers, and algorithmic partners.", null, null, "next", true),
    new PromptText(null, "8. Third-Party Syndication. Once transferred, your data ceases to be yours in any meaningful legal or philosophical sense. standardprocedure.co bears no responsibility for how enthusiastically external entities monetize your predictability.", null, null, "next", true),
    new PromptText(null, "That's not even all of it", null, null, "..."),
    new PromptText(null, "When was the last time you read a terms and conditions?", null, null, "..."),
    new PromptText(null, "What are you really saying yes to?"),
    new PromptText(null, "..."),
    new PromptText(state, "Well at least NOW you're aware", "Well at least you're aware"),
    new PromptText(null, "..."),
    new PromptText(null, "What about those cookies?", null, null, "what?", true),
    new PromptBooleanQuestion("Did you accept them?"),
    new ComputeLogic("hasCookies", "value", "xnor", "liedAboutCookies"),
    new PromptText(null, "Really? let me check", null, null, "what?"),
    new PromptText(null, "..."),
    new PromptText(state, "Yep that checks out", "you lied", "liedAboutCookies", "how did you know?"),
    new PromptVoidQuestion("How did I know?", null, "list", ["yeah"]),
    new PromptText(null, "..."),
    new PromptText(state, "The same way I know you actually live alone", "the same way I know you actually don't live alone", "actuallyAlone", "...", true),
    new PromptText(null, "😊", null, null, "..."),
    new PromptText(null, "...")
    new PromptText(null, "We think")
];

let isTransitioning = false;
function runStep() {
    const step = flow[index];
    if (!step) {
        return;
    }

    document.body.classList.toggle("is-inverted", Boolean(step.inverted));

    if (step.isInstant) {
        step.render(textStage, interactablesStage, () => {
            index += 1;
            runStep();
        }, state);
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