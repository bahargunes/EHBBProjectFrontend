import React, { useEffect } from 'react';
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
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { PlatformCategoryMap, PlatformTypeMap } from './PlatformEnums';
import { useNavigate, useParams } from "react-router-dom";
import { PlatformHandlers } from "./PlatformHandlers"

const DisplayPlatformPage = () => {

    const {
        formData,
        setFormData,
    } = PlatformHandlers();

    const navigate = useNavigate();
    const { id } = useParams();
    //const [errors, setErrors] = useState({});

    const categoryToTypes = {
        1: Array.from({ length: 16 }, (_, i) => i + 1),
        2: Array.from({ length: 4 }, (_, i) => i + 17),
        3: Array.from({ length: 8 }, (_, i) => i + 21),
        4: Array.from({ length: 8 }, (_, i) => i + 21),
        7: [29, 30, 31],
        8: [29, 30, 31],
        9: [29, 30, 31],
        10: ["Uzay"]
    };

    useEffect(() => {
        fetch(`https://localhost:7073/api/Platforms/${id}`)
            .then((response) => response.json())
            .then((data) => {
                setFormData({
                    ...data
                });
            })
            .catch((err) => {
                console.log("Error in fetching data:", err);
            })


    }, [id])

    

    return (
        <>
            <Stack direction="row" sx={{ p: 2 }}>
                <Button variant="outlined" startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)} >
                    Back
                </Button>
            </Stack>
            <Box component="form" sx={{ maxWidth: 1000, mx: "auto", p: 3 }}>
                <Grid container spacing={5} xs={12} sm={6} sx={{
                    justifyContent: "center",
                    alignItems: "center",
                }}>
                    <Grid item size={6} maxWidth={300} key={"platformName"}>
                        <TextField
                            label={"Platform Name"}
                            name={"platformName"}
                            value={formData.platformName}
                            fullWidth
                            InputProps={{
                                readOnly: true,
                            }}
                        />
                    </Grid>
                    <Grid item size={6} maxWidth={300}>
                        <TextField
                            select
                            label="Platform Category"
                            name="platformCategory"
                            value={formData.platformCategory || ""}
                            fullWidth
                            InputProps={{
                                readOnly: true,
                            }}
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
                            fullWidth
                            InputProps={{
                                readOnly: true,
                            }}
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
                        { label: "Longitude", name: "longitude", dto: "Longitude", type: "number" },
                    ].map(({ label, name }) => (
                        <Grid item size={6} maxWidth={300} key={name}>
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

            </Box>
        </>
    );
}

export default DisplayPlatformPage;