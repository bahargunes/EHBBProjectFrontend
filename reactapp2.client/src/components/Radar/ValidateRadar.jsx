export const validate = (data) => {
    let newErrors = { modes: [] }

    if (data.notation.length > 5) {
        newErrors.notation = "Notatiton should not exceed 5 characters."
    }
    if (data.emitterName.length == 0) {
        newErrors.emitterName = "Emitter name can't be empty."
    }
    if (data.emitterName.length > 100) {
        newErrors.emitterName = "Emitter name should not exceed 100 characters."
    }
    if (data.function.length == 0) {
        newErrors.function = "Function can't be empty."
    }
    if (data.function.length > 100) {
        newErrors.function = "Function should not exceed 100 characters."
    }
    if (data.description.length > 50) {
        newErrors.description = "Description should not exceed 100 characters."
    }
    if (data.spotNo.length == 0) {
        newErrors.spotNo = "Spot Nummber can't be empty."
    }
    if (data.spotNo.length > 25) {
        newErrors.spotNo = "Spot no should not exceed 25 characters."
    }

    data.modes.forEach((mode, index) => {
        newErrors.modes[index] = {};
        if (mode.modeName.length == 0 ) {
            newErrors.modes[index].modeName = "Mode name cannot be empty"
        }
        if (mode.modeName.length > 50) {
            newErrors.modes[index].modeName = "Mode name should not exceed 50 characters."
        }

        if (mode.rfLimits == null || mode.rfLimits == "") {
            newErrors.modes[index].rfLimits = "RF Limits cannot be empty."
        }
        if (mode.rfLimits < 0 || mode.rfLimits > 100000) {
            newErrors.modes[index].rfLimits = "RF Limits should be between [0, 100000]."
        }

        if (mode.priLimits == null || mode.priLimits == "") {
            newErrors.modes[index].priLimits = "PRI Limits cannot be empty."
        }
        if (mode.priLimits < 0 || mode.priLimits > 100000) {
            newErrors.modes[index].priLimits = "PRI Limits should be between [0, 100000]."
        }

        if (mode.pdLimits == null ||mode.pdLimits == "") {
            newErrors.modes[index].pdLimits = "PD Limits cannot be empty."
        }
        if (mode.pdLimits < 0 || mode.pdLimits > 100000) {
            newErrors.modes[index].pdLimits = "PD Limits should be between [0, 100000]."
        }

        if (mode.scanLimits == null ||mode.scanLimits == "") {
            newErrors.modes[index].scanLimits = "RF Limits cannot be empty."
        }
        if (mode.scanLimits < 0 || mode.scanLimits > 10000) {
            newErrors.modes[index].scanLimits = "Scan Limits should be between [0, 10000]."
        }
    })
    return newErrors;
}
