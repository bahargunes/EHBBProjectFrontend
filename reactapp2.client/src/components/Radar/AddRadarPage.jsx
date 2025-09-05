import { useEffect } from "react";
import {
    Box,
    TextField,
    Button,
    Typography,
    IconButton,
    Divider,
    Grid,
    Stack,
} from "@mui/material";
import { Add, Delete } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { RadarHandlers } from "./RadarHandlers";




export default function AddRadarPage() {
        const {
            formData,
            errors,
            handleChange,
            handleModeChange,
            addRadarMode,
            removeRadarMode,
            hasErrors,
            setErrors,
            uniqueErrors,
            setUniqueErrors,
            handleNameBlur,
            handleSpotNoBlur,
            setFormData,
    } = RadarHandlers();


    const navigate = useNavigate();

    useEffect(() => {
        setFormData({
            notation: "",
            emitterName: "",
            spotNo: "",
            function: "",
            description: "",
            numOfModes: 0,
            modes: [
                { modeName: "", rfLimits: "", priLimits: "", pdLimits: "", scanLimits: "" },
            ]
        });
    }, [setFormData]);
    

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("errors:", errors);
        setErrors({});
        setUniqueErrors({});


        const payload = {
            ...formData,
            numOfModes: formData.numOfModes ? Number(formData.numOfModes) : null,
            modes: formData.modes.map((m) => ({
                ...m,
                rfLimits: m.rfLimits ? Number(m.rfLimits) : null,
                priLimits: m.priLimits ? Number(m.priLimits) : null,
                pdLimits: m.pdLimits ? Number(m.pdLimits) : null,
                scanLimits: m.scanLimits ? Number(m.scanLimits) : null,
            })),
        };

        try {
            const response = await fetch("https://localhost:7073/api/Emitter", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });
            console.log("payload:", payload);
            if (response.ok) {
                
                console.log("Radar saved!");
                navigate("/showradar");
            } else {
                console.error("Unexpected error:", response.statusText);
            }
        } catch (err) {
            console.error("Submit failed:", err);
            setErrors({ general: ["Network error"] });
        }
    };

    return (
        <>
            <Stack direction="row" sx={{ p: 2 }}>
                <Button
                    variant="outlined"
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate(-1)}
                >
                    Back
                </Button>
            </Stack>

            <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 1000, mx: "auto", p: 3 }}>
                <Typography variant="h5" sx={{ mb:3 , ml:2} }>
                    Add Radar
                </Typography>

                <Grid container spacing={5}>
                    {[
                        { label: "Notation", name: "notation", required: true },
                        { label: "Emitter Name", name: "emitterName" },
                        { label: "Spot No", name: "spotNo" },
                        { label: "Function", name: "function" },
                        { label: "Description", name: "description" },
                    ].map(({ label, name,  required }) => (
                        <Grid item xs={12} sm={6} key={name}>
                            <TextField
                                label={label}
                                name={name}
                                value={formData[name]}
                                onBlur={() => {
                                    if (name === "emitterName") handleNameBlur(formData[name], null);
                                    if (name === "spotNo") handleSpotNoBlur(formData[name], null);
                                }}
                                onChange={handleChange}
                                fullWidth
                                required={required || false}
                                error={!!errors[name] || !!uniqueErrors[name]}
                                helperText={errors[name] || uniqueErrors[name] || ""}
                            />
                        </Grid>
                    ))}
                </Grid>

                <Typography variant="h6" sx={{ mt: 3 }}>
                    Radar Modes
                </Typography>
                <Divider sx={{ mb: 2 }} />

                {formData.modes.map((mode, index) => (
                    <Box key={index} sx={{ border: "1px solid #ccc", borderRadius: 2, p: 2, mb: 2 }}>
                        <Typography variant="subtitle1" sx={{mb: 2} }>
                            Mode {index + 1}
                        </Typography>

                        <Grid container spacing={5}>
                            {[
                                { label: "Mode Name", name: "modeName" , num: false},
                                { label: "RF Limits", name: "rfLimits", num: true},
                                { label: "PRI Limits", name: "priLimits", num: true },
                                { label: "PD Limits", name: "pdLimits",  num: true },
                                { label: "Scan Limits", name: "scanLimits", num: true },
                            ].map(({ label, name , num}) => (
                                <Grid item xs={12} sm={6} key={name}>
                                    <TextField
                                        label={label}
                                        value={mode[name]}
                                        onChange={(e) => handleModeChange(index, name, e.target.value)}
                                        type={num ? "number" : "text" } 
                                        fullWidth
                                        error={!!(errors.modes?.[index]?.[name])}
                                        helperText={errors.modes?.[index]?.[name] || ""}
                                    />
                                </Grid>
                            ))}
                        </Grid>

                        <Box display="flex" justifyContent="flex-end">
                            <IconButton
                                color="error"
                                onClick={() => removeRadarMode(index)}
                                disabled={formData.modes.length === 1}
                            >
                                <Delete />
                            </IconButton>
                        </Box>
                    </Box>
                ))}

                <Stack direction="row" spacing={8} sx={{ justifyContent: "space-between", alignItems: "center" }}>
                    <Button disabled={formData.modes.length === 5 } startIcon={<Add />} onClick={addRadarMode} sx={{ color:"#2e8bc0"} } >
                        Add Radar Mode
                    </Button>

                    <Button disabled={hasErrors()} type="submit" variant="contained" color="primary" sx={{
                        backgroundColor: "#145da0", color: "white", "&:hover": { backgroundColor: "#2e8bc0" }
                    }}>
                        Save Radar
                    </Button>
                </Stack>
            </Box>
        </>
    );
}