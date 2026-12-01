import { PromptText } from "./promptText.js";
import { PromptVoidQuestion } from "./promptVoidQuestion.js";
import { PromptBooleanQuestion } from "./promptBooleanQuestion.js";
import { PromptReturnQuestion } from "./promptReturnQuestion.js";
import { ComputeLogic } from "./computeLogic.js";

const state = {};
const textStage = document.getElementById("text-stage");
const interactablesStage = document.getElementById("interactables-stage");
let index = 0;
let cookieStartTime = 0;

const flow = [
    new PromptVoidQuestion("Are you a robot?", null, "list", ["no", "skip"]),
    new PromptReturnQuestion("We use cookies to improve your browsing experience, analyze site traffic, gather your data, and personalize content. \n\n Accept all cookies?", "hasCookies", null, "list", ["accept all"], true),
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
    new PromptText(null, "Before entering the site, please answer our survey", null, null, "okay"),
    new PromptVoidQuestion("What is your name?", null, "field"),
    new PromptVoidQuestion("What is your age range?", null, "list", ["17 and below", "18-29", "30 - 49", "50 and above"]),
    new PromptVoidQuestion("What country are you from?", null, "field"),
    new PromptVoidQuestion("What is your current relationship status?", null, "list", ["single", "taken", "it's complicated"]),
    new PromptReturnQuestion("Do you live alone?", "isAlone", null, "list", ["yes", "no"]),
    new PromptVoidQuestion("Are you employed?", null, "list", ["yes", "no"]),
    new PromptVoidQuestion("Do you consider yourself an honest person?", null, "list", ["yes", "mostly", "no"]),
    new PromptReturnQuestion("Answer this honestly, did you lie?", "didLie", null, "list", ["yes", "no"]),
    new PromptText(state, "Good, you're smart, although some people would give away their information", "really? why did you give your information to some random website?", "didLie"),
    new PromptText(null, "..."),
    new ComputeLogic("isAlone", "didLie", "xor", "actuallyAlone"),
    new PromptText(null, "Let's check if you accepted or rejected the terms and conditions"),
    new PromptText(null, "..."),
    new PromptText(state, "You did", "You didn't"),
    new PromptText(null, "..."),
    new PromptText(state, "Did you read it?", "Guess you read it huh?", "value", "...", true),
    new PromptText(null, "7. Data Collection & Transfer. You agree to having all your personal details, browser fingerprints, local storage artifacts, private messages, unsent drafts, and future regrets obtained, indexed, archived, and sold by standardprocedure.co and its unnamed third-party affiliates, data brokers, and algorithmic partners.", null, null, "next", true),
    new PromptText(null, "8. Third-Party Syndication. Once transferred, your data ceases to be yours in any meaningful legal or philosophical sense. standardprocedure.co bears no responsibility for how enthusiastically external entities monetize your predictability.", null, null, "next", true),
    new PromptText(null, "9. Retroactive Consent. This agreement applies not only to your current session, but retroactively to every search query, late-night impulse click, and deleted tab you have generated since 2016.", null, null, "next", true),
    new PromptText(null, '10. Illusion of Choice. Any "no, " "decline, " or "manage preferences" interface elements presented by the Service exist purely for aesthetic balance and emotional comfort, and do not constitute an actionable opt-out mechanism.', null, null, "next", true),
    new PromptText(null, "When was the last time you read a terms and conditions?", null, null, "...", true),
    new PromptText(null, "What are you really saying yes to?", null, null, "...", true),
    new PromptText(null, "..."),
    new PromptText(state, "Well at least NOW you're aware", "Well at least you're aware"),
    new PromptText(null, "..."),
    new PromptText(null, "What about those cookies?", null, null, "what about them?", true),
    new PromptBooleanQuestion("Did you think before accepting them?"),
    new PromptText(null, "Really? Let me check...", null, null, "what?"),
    new PromptText(null, "..."),
    new PromptText(
        state,
        "You clicked in under 2.5 seconds. You barely looked at them",
        "Okay, fair—you actually paused for a second",
        "rushedCookies",
        "how did you know?"
    ),
    new PromptVoidQuestion("How did I know?", null, "list", ["yeah"]),
    new PromptText(null, "..."),
    new PromptText(state, "The same way I know you actually live alone", "the same way I know you actually don't live alone", "actuallyAlone", "...", true),
    new PromptText(null, "😊", null, null, "..."),
    new PromptText(null, "..."),
    new PromptText(null, "We think"),
    new PromptText(null, "We don't actually know those things"),
    new PromptText(null, "But what about other websites..."),
    new PromptText(null, "...", null, null, "next", true),
    new PromptText(null, "Let's be serious for a second", null, null, "next", true),
    new PromptText(null, "Your data is public, whether you like it or not", null, null, "next", true),
    new PromptText(null, "Just because you're a nobody, doesn't mean that you're safe", null, null, "next", true),
    new PromptText(null, "No human is watching you", null, null, "next", true),
    new PromptText(null, "...", null, null, "next", true),
    new PromptText(null, "They don't have to", null, null, "...", true),
    new PromptText(null, "Algorithms and AI are advanced enough to do it themselves", null, null, "...", true),
    new PromptText(null, "You are a statistic in their trove of data", null, null, "next", true),
    new PromptText(null, "...", null, null, "next", true),
    new PromptText(null, "You can't erase what's already collected", null, null, "...", true),
    new PromptText(null, "Even on this website alone we've tracked many things", null, null, "what?", true),
    new PromptText(null, "Amount of times you've lied", null, null, "...", true),
    new PromptText(null, "Time it took for you to move on to the next question", null, null, "...", true),
    new PromptText(null, "What browser you're using", null, null, "...", true),
    new PromptText(null, "All the times you've refreshed the page to retype something", null, null, "...", true),
    new PromptText(null, "...", null, null, "next", true),
    new PromptText(null, "YouTube has edited their links to track who opened them and who shared them", null, null, "what?", true),
    new PromptText(null, "Some newsletters may contain hidden 1x1 spy pixels that track all the times you opened their email and read them", null, null, "...", true),
    new PromptText(null, "These are only the tip of the iceberg", null, null, "next", true),
    new PromptText(null, "...", null, null, "next", true),
    new PromptText(null, "So then... what?", null, null, "next", true),
    new PromptText(null, "Is your data public forever now?", null, null, "next", true),
    new PromptText(null, "Are your curtains always open for people to just peek inside your house?", null, null, "next", true),
    new PromptText(null, "Maybe", null, null, "oh...", true),
    new PromptText(null, "But you can always make it harder for them", null, null, "next", true),
    new PromptText(null, "Stop giving your personal information up", null, null, "next", true),
    new PromptText(null, "Question why do they actually need the information", null, null, "next", true),
    new PromptText(null, "Be skeptical", null, null, "next", true),
    new PromptText(null, "...", null, null, "next", true),
    new PromptText(null, "Or don't", null, null, "next", true),
    new PromptText(null, "after all...", null, null, "next", true),
    new PromptText(null, "You'd let a stranger look through your phone right?"),
    new PromptText(null, "😊"),
    new PromptText(null, "..."),
    new PromptText(null, "Oh and don't worry, we didn't actually take any data from you"),
    new PromptText(null, "I was too lazy to program them in"),
    new PromptText(null, "..."),
    new PromptText(null, "You trust me..."),
    new PromptVoidQuestion("right?", null, "list", ["yes", "..."]),
    new PromptText(null, "😊", null, null, null)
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

    if (index === 1) {
        cookieStartTime = performance.now();
    }

    step.render(textStage, interactablesStage, () => {
        if (isTransitioning) return;
        isTransitioning = true;

        if (index === 1) {
            const elapsedMs = performance.now() - cookieStartTime;
            state.cookieSeconds = (elapsedMs / 1000).toFixed(1);
            state.rushedCookies = elapsedMs < 2500;
        }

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