import React from 'react';
import {
    Box,
    TextField,
    Button,
    Typography,
    IconButton,
    Divider,
    Grid,
    Stack,
    Select,
    MenuItem,
    InputLabel,
    FormControl,
} from "@mui/material";
import { Add, Delete } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { PlatformCategoryMap, PlatformTypeMap } from './PlatformEnums';
import { PlatformHandlers } from "./PlatformHandlers";

const AddPlatformPage = () => {

    const navigate = useNavigate();

    const {
        formData,
        errors,
        handleChange,
        setErrors,
        categoryToTypes,
        hasErrors,
    } = PlatformHandlers();

    
    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = {
            platformName: formData.platformName,
            platformType: formData.platformType ? Number(formData.platformType) : null,
            platformCategory: formData.platformCategory ? Number(formData.platformCategory) : null,
            remarks: formData.remarks,
            dateCreated: formData.dateCreated,
            dateLastUpdated: formData.dateLastUpdated,
            lenght: Number(formData.lenght), 
            width: Number(formData.width),
            height: Number(formData.height),
            weight: Number(formData.weight),
            maxSpeed: Number(formData.maxSpeed),
            minSpeed: Number(formData.minSpeed),
            latitude: Number(formData.latitude),
            longitude: Number(formData.longitude)
        };

        console.log("added platform: ", payload)

        try {
            const response = await fetch("https://localhost:7073/api/Platforms", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                console.log("Platform saved!");
                navigate("/showplatform");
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
            <Stack  direction="row"  sx={{p:2} }>
                <Button variant="outlined" startIcon={<ArrowBackIcon />} onClick={() => navigate(-1) } >
                Back
                </Button>
            </Stack>
            <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 1000, mx: "auto", p: 3 }}>
                <Typography variant="h5" sx={{p:2  ,ml : 10, mb: 2}  }>
                Add Platform
                </Typography>
                <Grid container spacing={5} xs={12} sm={6} sx={{
                    justifyContent: "center",
                    alignItems: "center",
                }}>
                    <Grid item size={6} maxWidth={300 } key={"platformName"}>
                        <TextField
                            label={"Platform Name"}
                            name={"platformName"}
                            value={formData.platformName}
                            onChange={handleChange}
                            fullWidth
                            required={true}
                            error={!!errors.platformName}
                            helperText={errors.platformName || ""}
                        />
                    </Grid>
                    <Grid item size={6} maxWidth={300}>
                        <TextField
                            select
                            label="Platform Category"
                            name="platformCategory"
                            value={formData.platformCategory || ""}
                            onChange={handleChange}
                            fullWidth
                            InputLabelProps={{ shrink: true }} // label always floats
                            SelectProps={{ displayEmpty: true }}
                        >
                            <MenuItem value="">
                                <em>Select a category</em>
                            </MenuItem>
                            {Object.entries(PlatformCategoryMap).map(([key, value]) => (
                                <MenuItem key={key} value={Number(key)}>
                                    {value}
                                </MenuItem>
                            ))}
                        </TextField>

                    </Grid>

                    <Grid item size={6} maxWidth={300}>
                        <TextField
                            select
                            label="Platform Type"
                            name="platformType"
                            value={formData.platformType || ""}
                            onChange={handleChange}
                            fullWidth
                            InputLabelProps={{ shrink: true }}
                            SelectProps={{ displayEmpty: true }}
                            disabled={!formData.platformCategory}
                        >
                            <MenuItem value="">
                                <em>Select a type</em>
                            </MenuItem>
                            {(categoryToTypes[formData.platformCategory] || []).map((typeId) => (
                                <MenuItem key={typeId} value={typeId}>
                                    {PlatformTypeMap[typeId]}
                                </MenuItem>
                            ))}
                        </TextField>

                    </Grid>
                        {[
                            { label: "Remarks", name: "remarks", dto: "Remarks", type: "text" },
                            { label: "Length", name: "lenght", dto: "Lenght", type: "number" }, 
                            { label: "Width", name: "width", dto: "Width", type: "number" },
                            { label: "Height", name: "height", dto: "Height", type: "number" },
                            { label: "Weight", name: "weight", dto: "Weight", type: "number" },
                            { label: "Max Speed", name: "maxSpeed", dto: "MaxSpeed", type: "number" },
                            { label: "Min Speed", name: "minSpeed", dto: "MinSpeed", type: "number" },
                            { label: "Latitude", name: "latitude", dto: "Latitude", type: "number" },
                            { label: "Longitude", name: "longitude", dto: "Longitude" , type: "number" },
                        ].map(({ label, name, required,type }) => (
                            <Grid item size={6} maxWidth={300} key={name}>
                                <TextField
                                    label={label}
                                    name={name}
                                    value={formData[name]}
                                    onChange={handleChange}
                                    type={type}
                                    fullWidth
                                    required={required || false}
                                    error={!!errors[name]}
                                    helperText={errors[name] || ""}
                                />
                            </Grid>
                        ))}


                </Grid>
                <Button disabled={hasErrors()} type="submit" variant="contained" color="primary" sx={{
                    backgroundColor: "#145da0", color: "white", "&:hover": { backgroundColor: "#2e8bc0" },
                    ml:90, mt: 5
                }}>
                    Save Platform
                </Button>

            </Box>
        </>
    );
}

export default AddPlatformPage;