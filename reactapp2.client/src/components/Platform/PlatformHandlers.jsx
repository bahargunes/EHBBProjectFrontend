import { useState } from "react";
import { validate } from "./ValidatePlatform";



const initialFormData = {
    platformName: "",
    platformType: null,
    platformCategory: null,
    remarks: "",
    dateCreated: new Date().toISOString(),
    dateLastUpdated: new Date().toISOString(),
    lenght: "",
    width: "",
    height: "",
    weight: "",
    maxSpeed: "",
    minSpeed: "",
    latitude: "",
    longitude: "",
};

export function PlatformHandlers(initialData = initialFormData) {

    const [formData, setFormData] = useState(initialData);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        let value = e.target.value;

        if (["platformType", "platformCategory"].includes(e.target.name)) {
            value = Number(value); // cast to number immediately
        }

        const updatedFormData = { ...formData, [e.target.name]: value };
        setFormData(updatedFormData);

        const validationErrors = validate(updatedFormData);
        setErrors(validationErrors);
    };


    const hasErrors = () => {
        return Object.values(errors).some(err => err && err.toString().trim() !== "");
    };
    const categoryToTypes = {
        1: Array.from({ length: 16 }, (_, i) => i + 1),
        2: Array.from({ length: 4 }, (_, i) => i + 17),
        3: Array.from({ length: 8 }, (_, i) => i + 21),
        4: Array.from({ length: 8 }, (_, i) => i + 21),
        7: [29, 30, 31],
        8: [29, 30, 31],
        9: [29, 30, 31],
        10: []
    };
    

    return {
        formData,
        errors,
        handleChange,
        hasErrors,
        setFormData,
        categoryToTypes,
        setErrors,
    };
}