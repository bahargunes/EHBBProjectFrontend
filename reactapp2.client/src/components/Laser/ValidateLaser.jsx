export const validate = (data) => {
    let newErrors = { laserModes: [] };
    if (data.laserName.length == 0) {
        newErrors.laserName = "Laser Name can't be empty."
    }
    if (data.laserName.length > 400) {
        newErrors.laserName = "Laser Name should not exceed 400 characters."
    }
    if (data.spotNumber.length > 5) {
        newErrors.spotNumber = "Spot Number should not exceed 5 digits."
    }
    if (data.weight < 0 || data.weight > 1000) {
        newErrors.weight = "Weight should be between [0,1000]."
    }
    if (data.operatingTemperature < -100 || data.operatingTemperature > 100) {
        newErrors.operatingTemperature = "Operating temperature should be between [-100, 100]."
    }
    if (data.storageTemperature < -100 || data.storageTemperature > 100) {
        newErrors.storageTemperature = "Storage temperature should be between [-100, 100]."
    }
    if (data.power < 0 || data.power > 100000) {
        newErrors.power = "Power should be between [0, 100000]."
    }
    data.laserModes.forEach((lasermode, index) => {
        newErrors.laserModes[index] = {};
        if (lasermode.modeInfo.length > 5000) {
            newErrors.laserModes[index].modeInfo = "Mode information should not exceed 5000 characters."
        }
        if (lasermode.modePRI < 0 || lasermode.modePRI > 1000000) {
            newErrors.laserModes[index].modePRI = "Mode PRI should be between [0, 1000000]."
        }
        if (lasermode.modePulseDuration < 0 || lasermode.modePulseDuration > 1000000) {
            newErrors.laserModes[index].modePulseDuration = "Mode Pulse Duration should be between [0, 1000000]."
        }
        if (lasermode.scanPeriod < 0 || lasermode.scanPeriod > 1000) {
            newErrors.laserModes[index].scanPeriod = "Scan Period should be between [0, 1000]."

        }
    }
    )
    return newErrors;
}