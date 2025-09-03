import { useState } from "react";
import { validate } from "./ValidateLaser";


const initialFormData = {
    laserName: "",
    spotNumber: "",
    weight: "",
    operatingTemperature: "",
    storageTemperature: "",
    power: "",
    laserModes: [
        {
            modeInfo: "", modePRI: "", modePulseDuration: "", scanPeriod: ""
        },
    ]

};
export function LaserHandler(initialData = initialFormData) {

    const [formData, setFormData] = useState(initialData);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;

        const updatedFormData = { ...formData, [name]: value };
        setFormData(updatedFormData);

        const validationErrors = validate(updatedFormData);
        setErrors(validationErrors);
    }

    const handleModeChange = (index, field, value) => {
        const newModes = [...formData.laserModes];
        newModes[index][field] = value;

        const updatedFormData = { ...formData, laserModes: newModes };
        setFormData(updatedFormData);

        const validationErrors = validate(updatedFormData);
        setErrors(validationErrors);
    };

    const addLaserMode = () => {
        setFormData({
            ...formData,
            laserModes: [...formData.laserModes, { modeInfo: "", modePRI: "", modePulseDuration: "", scanPeriod: "", }]
        });
    };

    const removeLaserMode = (index) => {
        const newModes = formData.laserModes.filter((_, i) => { i !== index });
        setFormData({ ...formData, laserModes: newModes });

    }

    const hasErrors = () => {
        if (errors.laserName || errors.spotNumber || errors.weight ||
            errors.operatingTemperature || errors.storageTemperature || errors.power) {
            return true;
        }
        if (errors.laserModes && errors.laserModes.some(m => Object.keys(m).length > 0)) {
            return true;
        }
        return false;
    };


    return {
        formData,
        errors,
        handleChange,
        handleModeChange,
        addLaserMode,
        removeLaserMode,
        hasErrors,
        setFormData,
        setErrors,
    };
}