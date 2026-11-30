function toBool(val) {
    if (typeof val === "boolean") return val;
    if (typeof val === "string") {
        const normalized = val.trim().toLowerCase();
        if (normalized === "true" || normalized === "yes" || normalized === "1" || normalized === "accept all") return true;
        if (normalized === "false" || normalized === "no" || normalized === "0" || normalized === "" || normalized === "reject all") return false;
    }
    return Boolean(val);
}

export class ComputeLogic {
    constructor(variableKey, variableKey2, operationType, resultName) {
        this.variableKey = variableKey;
        this.variableKey2 = variableKey2;
        this.operationType = operationType;
        this.resultName = resultName;
        this.isInstant = true;
    }

    render(_textStage, _interactablesStage, onComplete, state = null) {
        if (state && this.resultName) {
            const a = toBool(state[this.variableKey]);
            const b = toBool(state[this.variableKey2]);

            if (this.operationType === "xor") {
                state[this.resultName] = a !== b;

            }

            else if (this.operationType === "and") {
                state[this.resultName] = a && b;
            }

            else if (this.operationType === "xnor") {
                state[this.resultName] = a === b;
            }

            else
            {
                throw new Error(`Unsupported logic operation: ${this.operationType}`);
            }
        }

        onComplete();
    }
}