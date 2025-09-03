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
import { RadarHandlers } from "./RadarHandlers";


export default function DisplayRadarPage() {
    const {
        formData,
        setFormData,
    } = RadarHandlers();

    const navigate = useNavigate();
    const { id } = useParams();


    useEffect(() => {
        fetch(`https://localhost:7073/api/Emitter/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setFormData({
                    ...data,
                    numOfModes: data.modes?.length || 0,
                });
            })
            .catch((err) => {
                console.error("Error fetching radar:", err);
            });
    }, [id]);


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

            <Box component="form"  sx={{ maxWidth: 1000, mx: "auto", p: 3 }}>
                <Typography variant="h5" gutterBottom>
                    Radar
                </Typography>

                <Grid container spacing={5}>
                    {[
                        { label: "Notation", name: "notation", required: true },
                        { label: "Emitter Name", name: "emitterName" },
                        { label: "Spot No", name: "spotNo" },
                        { label: "Function", name: "function" },
                        { label: "Description", name: "description" },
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
                    ))}
                </Grid>

                <Typography variant="h6" sx={{ mt: 3 }}>
                    Radar Modes
                </Typography>
                <Divider sx={{ mb: 2 }} />

                {formData.modes.map((mode, index) => (
                    <Box key={index} sx={{ border: "1px solid #ccc", borderRadius: 2, p: 2, mb: 2 }}>
                        <Typography variant="subtitle1" gutterBottom>
                            Mode {index + 1}
                        </Typography>

                        <Grid container spacing={5}>
                            {[
                                { label: "Mode Name", name: "modeName", num: false },
                                { label: "RF Limits", name: "rfLimits", num: true },
                                { label: "PRI Limits", name: "priLimits", num: true },
                                { label: "PD Limits", name: "pdLimits", num: true },
                                { label: "Scan Limits", name: "scanLimits", num: true },
                            ].map(({ label, name}) => (
                                <Grid item xs={12} sm={6} key={name}>
                                    <TextField
                                        label={label}
                                        name={name}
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
            </Box>
        </>
    );
}
