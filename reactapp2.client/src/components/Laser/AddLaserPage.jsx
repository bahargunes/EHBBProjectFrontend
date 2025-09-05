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
import { LaserHandler } from "./LaserHandler";




export default function AddLaserPage() {

    const {
        formData,
        errors,
        handleChange,
        handleModeChange,
        addLaserMode,
        removeLaserMode,
        hasErrors,
        setErrors,
        setFormData,
    } = LaserHandler();



    useEffect(() => {
        setFormData({
            laserName: "",
            spotNumber: "",
            weight: "",
            operatingTemperature: "",
            storageTemperature: "",
            power: "",
            laserModes: [
                { modeInfo: "", modePRI: "", modePulseDuration: "", scanPeriod: "" }
            ]
        });
    }, [setFormData]);


    const navigate = useNavigate();



    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = {
            ...formData,
            weight: formData.weight ? Number(formData.weight) : null,
            operatingTemperature: formData.operatingTemperature ? Number(formData.operatingTemperature) : null,
            storageTemperature: formData.storageTemperature ? Number(formData.storageTemperature) : null,
            power: formData.power ? Number(formData.power) : null,
            laserModes: formData.laserModes.map(m => ({
                ...m,
                modePRI: m.modePRI ? Number(m.modePRI) : null,
                modePulseDuration: m.modePulseDuration ? Number(m.modePulseDuration) : null,
                scanPeriod: m.scanPeriod ? Number(m.scanPeriod) : null
            }))
        };

        try {
            const response = await fetch("https://localhost:7073/api/Laser", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                console.log("sending data:", payload);
                console.log("Laser saved!");
                
                navigate("/showlaser");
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
            <Stack direction="row" sx={{p :2} } >
                <Button variant="outlined" startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)}>
                Back
                </Button>
            </Stack>
            <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 1000, mx: "auto", p: 3 }}>
                <Typography variant="h5" sx={{ mb: 3, ml: 2 } }>
                Add Laser
                </Typography>
                <Grid container spacing={5}>
                    {
                        [
                            { label: "Laser Name", name: "laserName", required: true, type: "text" },
                            { label: "Spot No", name: "spotNumber", type: "text" },
                            { label: "Weight", name: "weight", type: "number" },
                            { label: "Operating Temperature", name: "operatingTemperature", type: "number" },
                            { label: "Storage Temperature", name: "storageTemperature", type: "number" },
                            { label: "Power", name: "power", type: "number" },
                        ].map(({ label, name, required, type }) => (
                            <Grid item xs={12} sm={6} key={name}>
                                <TextField
                                    label={label}
                                    name={name}
                                    value={formData[name]}
                                    type={type}
                                    onChange={handleChange}
                                    fullWidth
                                    required={required || false}
                                    error={!!errors[name]}
                                    helperText={errors[name] || ""}
                                />
                            </Grid>
                        )
                        )
                        
                    }
                </Grid>
                <Typography variant="h6" sx={{ mt: 3 }}>
                    Laser Modes
                </Typography >
                <Divider sx={{ mb: 2 }} />
                {formData.laserModes.map((mode, index) => ( 
                    <Box key={index} sx={{ border: "1px solid #ccc", borderRadius: 2, p: 2, mb: 2 }}>
                        <Typography variant="subtitle1" sx={{ mb: 2 }}>
                            Mode {index + 1}
                        </Typography>

                        <Grid container spacing={5}>
                            {[
                                { label: "Mode Info", name: "modeInfo", type: "text" },
                                { label: "Mode PRI", name: "modePRI", type: "number" },
                                { label: "Mode Pulse Duration ", name: "modePulseDuration", type: "number" },
                                { label: "Scan Period", name: "scanPeriod", type: "number" },
                            ].map(({ label, name, type }) => (
                                <Grid item xs={12} sm={6} key={name}>
                                    <TextField
                                        label={label}
                                        value={mode[name]}
                                        type={type}
                                        onChange={(e) => handleModeChange(index, name, e.target.value)}
                                        fullWidth
                                        error={!!(errors.laserModes?.[index]?.[name])}
                                        helperText={errors.laserModes?.[index]?.[name] || ""}
                                    />
                                </Grid>
                            ))}
                        </Grid>

                        <Box display="flex" justifyContent="flex-end">
                            <IconButton
                                color="error"
                                onClick={() => removeLaserMode(index)}
                                disabled={formData.laserModes.length === 1}
                            >
                                <Delete />
                            </IconButton>
                        </Box>
                    </Box>
                ))}
                <Stack direction="row" spacing={8} sx={{ justifyContent: "space-between", alignItems: "center" }}>
                    <Button disabled={formData.laserModes.length === 5} startIcon={<Add />} onClick={addLaserMode} sx={{ color: "#2e8bc0" }} >
                        Add Laser Mode
                    </Button>

                    <Button disabled={hasErrors()} type="submit" variant="contained" color="primary"  sx={{
                        backgroundColor: "#145da0", color: "white", "&:hover": { backgroundColor: "#2e8bc0" }
                    }}>
                        Save Laser
                    </Button>
                </Stack>
            </Box>
        </>
    )
    
}