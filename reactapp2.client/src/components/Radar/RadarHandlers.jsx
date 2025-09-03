import { useState } from "react";
import { validate } from "./ValidateRadar";
import { validateName, validateSpotNo } from "./UniqueValidation";


const initialFormData = {
    notation: "",
    emitterName: "",
    spotNo: "",
    function: "",
    description: "",
    numOfModes: 0,
    modes: [
        { modeName: "", rfLimits: "", priLimits: "", pdLimits: "", scanLimits: "" },
    ],
}; 
export function RadarHandlers(initialData = initialFormData) {
    const [formData, setFormData] = useState(initialData);
    const [errors, setErrors] = useState({});
    const [uniqueErrors, setUniqueErrors] = useState({});

    const handleChange = (e) => {
        const updatedFormData = { ...formData, [e.target.name]: e.target.value };
        setFormData(updatedFormData);

        const validationErrors = validate(updatedFormData);
        //console.log("errors before:", errors);
        setErrors(validationErrors);
        console.log("errors after:", errors);
    }
    const handleModeChange = (index, field, value) => {
        const newModes = [...formData.modes];
        newModes[index][field] = value;

        const updatedFormData = { ...formData, modes: newModes };
        setFormData(updatedFormData);

        const validationErrors = validate(updatedFormData);
        setErrors(validationErrors);
    };

    const addRadarMode = () => {
        const newModes = [
            ...formData.modes,
            { modeName: "", rfLimits: "", priLimits: "", pdLimits: "", scanLimits: "" },
        ];
        setFormData({ ...formData, modes: newModes, numOfModes: newModes.length });
    };

    const removeRadarMode = (index) => {
        const newModes = formData.modes.filter((_, i) => i !== index);
        setFormData({ ...formData, modes: newModes, numOfModes: newModes.length });
    };

    const hasErrors = () => {
        if (errors.emitterName || errors.notation || errors.spotNo ||
            errors.function || errors.description || uniqueErrors?.spotNo ||uniqueErrors?.emitterName) {
            return true;
        }
        if (errors.modes && errors.modes.some(m => Object.keys(m).length > 0)) {
            return true;
        }
    };

    const handleNameBlur = async (name, emitterId) => {
        const isUnique = await validateName(name, emitterId);
        console.log("->>>>", isUnique ? "" : "Name already exists")
        setUniqueErrors((prev) => ({
            ...prev,
            emitterName: isUnique ? "" : "Emitter name already exists",
        }));
    };

    const handleSpotNoBlur = async (spotNo, emitterId) => {
        const isUnique = await validateSpotNo(spotNo, emitterId);

        setUniqueErrors((prev) => ({
            ...prev,
            spotNo: isUnique ? "" : "Spot No already exists",
        }));
    };

    return {
        formData,
        errors,
        handleChange,
        handleModeChange,
        addRadarMode,
        removeRadarMode,
        hasErrors,
        setFormData,
        setErrors,
        uniqueErrors,
        setUniqueErrors,
        handleNameBlur,
        handleSpotNoBlur
    };
}