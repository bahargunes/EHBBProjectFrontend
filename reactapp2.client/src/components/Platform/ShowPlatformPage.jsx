import React, { useState, useEffect } from "react";
import { DataGrid } from "@mui/x-data-grid";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from '@mui/icons-material/Edit';
import { IconButton, Typography, Divider } from "@mui/material";
import { PlatformCategoryMap, PlatformTypeMap } from './PlatformEnums';



const ShowPlatformPage = () => {
    const navigate = useNavigate();
    const [rows, setRows] = useState([]);

    const columns = [
        { field: "platformId", headerName: "ID", width: 60 },
        { field: "platformName", headerName: "Platform Name", flex: 1, minWidth: 120 },
        {
            field: "platformCategory",
            headerName: "Category",
            flex: 1,
            minWidth: 150,
            valueGetter: (_,row) => PlatformCategoryMap[row.platformCategory] || "-",
        },
        {
            field: "platformType",
            headerName: "Type",
            flex: 1,
            minWidth: 150,
            valueGetter: (_,row) => PlatformTypeMap[row.platformType] || "-",
        },
        { field: "lenght", headerName: "Length", flex: 1, minWidth: 50 },
        { field: "width", headerName: "Width", flex: 1, minWidth: 50 },
        { field: "height", headerName: "Height", flex: 1, minWidth: 50 },
        { field: "weight", headerName: "Weight", flex: 1, minWidth: 50 },
        {
            field: "actions",
            headerName: "Actions",
            flex: 1,
            minWidth: 100,
            renderCell: (params) => (
                <>
                    <IconButton
                        onClick={() => handleDeleteRow(params.row.platformId)}
                    >
                        <DeleteIcon />
                    </IconButton>
                    <IconButton
                        onClick={() => navigate(`/editplatform/${params.row.platformId}`)}
                    >
                        <EditIcon />
                    </IconButton>
                </>
            ),
        },
    ];

    const handleDeleteRow = (id) => {
        axios.delete(`https://localhost:7073/api/Platforms/${id}`)
            .then(() => {
                setRows((prev) => prev.filter((row) => row.platformId !== id));
            })
            .catch((error) => {
                console.error("Error deleting platform:", error);
            });
    }

    useEffect(() => {
        axios.get(`https://localhost:7073/api/Platforms`)
            .then((response) => {
                setRows(response.data )
            })
            .catch((error) => {
                console.error("Error fetching lasers: ", error);
            })
    }, []);


    return (
        <>
            <Box sx={{ height: "500", width: "100%" }}>
                <Typography variant="h5" sx={{ p: 1 }}>
                    Platforms
                </Typography>
                <Divider></Divider>
                <Stack direction="row" spacing={2}
                    sx={{ mb: 2, p: 1, justifyContent: "flex-end", aligmItems: "center", marginRight: "30px", marginTop: "10px" }} >
                    <Button variant="contained" onClick={() => { navigate("/addplatform") } }>
                        + Add
                    </Button>
                </Stack>
                <DataGrid
                    rows={rows}
                    columns={columns}
                    getRowId={(row) => row.platformId}
                    initialState={{
                        pagination: { paginationModel: { pageSize: 8, page: 0 } },
                    }}
                    pageSizeOptions={[8, 10]}
                    onRowDoubleClick={(params) => {
                        navigate(`/displayplatform/${params.row.platformId}`)
                    } }
               />
                    
                
            </Box>

        </>
    );
};

export default ShowPlatformPage;