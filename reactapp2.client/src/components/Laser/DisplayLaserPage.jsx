import React, { useEffect } from "react";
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
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate, useParams } from "react-router-dom";
import { LaserHandler } from "./LaserHandler";

export default function DisplayLaserPage() {

    const {
        formData,
        setFormData,
    } = LaserHandler();

    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        fetch(`https://localhost:7073/api/Laser/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setFormData({
                    ...data
                });
            })
            .catch((err) => {
                console.error("Error fetching radar:", err);
            });
    }, [id]);




    return (
        <>
            <Stack direction="row" sx={{ p: 2 }}>
                <Button variant="outlined" startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)}  >
                    Back
                </Button>
            </Stack>
            <Box component="form"  sx={{ maxWidth: 1000, mx: "auto", p: 3 }}>
                <Typography variant="h6" sx={{ mb: 2 }}>
                    Laser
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
                        ].map(({ label, name }) => (
                            <Grid item xs={12} sm={6} key={name}>
                                <TextField
                                    label={label}
                                    name={name}
                                    value={formData[name]}
                                    fullWidth
                                    InputProps={{
                                        readOnly: true,
                                    }}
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
                                { label: "Mode Info", name: "modeInfo", type: "number" },
                                { label: "Mode PRI", name: "modePRI", type: "number" },
                                { label: "Mode Pulse Duration ", name: "modePulseDuration", type: "number" },
                                { label: "Scan Period", name: "scanPeriod", type: "number" },
                            ].map(({ label, name }) => (
                                <Grid item xs={12} sm={6} key={name}>
                                    <TextField
                                        label={label}
                                        value={mode[name]}
                                        fullWidth
                                        InputProps={{
                                            readOnly: true,
                                        }}
                                    />
                                </Grid>
                            ))}
                        </Grid>
                    </Box>
                ))}
            </Box >
        </>

    );
}