import axios from "axios";

export const validateName = async (value, emitterId ) => {
    try {
        console.log("exclude id:", emitterId);
        const res = await axios.get("https://localhost:7073/api/Emitter/check-name-unique", {
            params: { name: value, excludeId: emitterId },
        });
        console.log("name unique?:", res.data.isUnique);
        return res.data.isUnique;
    } catch (err) {
        console.error("Error checking name uniqueness:", err);
        return false;
    }
};

export const validateSpotNo = async (value, emitterId) => {
    try {
        const res = await axios.get("https://localhost:7073/api/Emitter/check-spotno-unique", {
            params: { spotNo: value, excludeId: emitterId },
        });
        console.log("spotno unique?:", res.data.isUnique);
        return res.data.isUnique;
    } catch (err) {
        console.error("Error checking Spot No uniqueness:", err);
        return false;
    }
};

