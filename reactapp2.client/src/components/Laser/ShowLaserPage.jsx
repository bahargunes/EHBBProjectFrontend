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


export default function ShowRadarPage() {
    const navigate = useNavigate();
    const columns = [
        { field: "laserId", headerName: "ID", width: 60 },
        { field: "laserName", headerName: "Laser Name",  flex: 1, minWidth: 100 },
        { field: "spotNumber", headerName: "Spot No", flex: 1, minWidth: 100 },
        { field: "weight", headerName: "Weight", flex: 1, minWidth: 100 },
        { field: "operatingTemperature", headerName: "Operating Temperature", flex: 1, minWidth: 100 },
        { field: "storageTemperature", headerName: "Storage Temperature", flex: 1, minWidth: 100 },
        { field: "power", headerName: "Power", flex: 1, minWidth: 100 },
        {
            field: "laserModes",
            headerName: "Mode IDs", flex: 1,
            valueGetter: (_, row) =>
                row?.laserModes?.length
                    ? row.laserModes.map((m) => m.laserModeId).join(", ")
                    : "-"
        },
        {
            field: "actions",
            headerName: "Actions",
            flex: 1, minWidth: 100,
            renderCell: (params) => (
                <>
                    <IconButton
                        onClick={() => handleDeleteRow(params.row.laserId)}
                    >
                        <DeleteIcon />
                    </IconButton>
                    <IconButton
                        onClick={() => navigate(`/editlaser/${params.row.laserId}`)}
                    >
                        <EditIcon />
                    </IconButton>
                </>


            ),
        },
    ];
    const [rows, setRows] = useState([]);


    useEffect(() => {
        axios.get("https://localhost:7073/api/Laser")
            .then((response) => {
                console.log("API response: ", response.data);
                setRows(response.data);
                //console.log("rows:" , rows);
            })
            .catch((error) => {
                console.error("Error fetching lasers: ", error);
            })
    }, []);


    const handleDeleteRow = (id) => {
        axios.delete(`https://localhost:7073/api/Laser/${id}`)
            .then(() => {
                setRows((prev) => prev.filter((row) => row.laserId !== id));
            })
            .catch((error) => {
                console.error("Error deleting laser:", error);
            });
    };

    return (
        <Box sx={{ height: 500, width: "100%" }} >
            <Typography variant="h5" sx={{p:1 }}>
                Lasers
            </Typography>
            <Divider></Divider>
            <Stack direction="row" spacing={2}
                sx={{ mb: 2, p: 1, justifyContent: "flex-end", aligmItems: "center", marginRight: "30px", marginTop: "10px" }}
            >
                <Button variant="contained" component={Link} to="/addlaser"
                    sx={{ backgroundColor: "#145da0", color: "white", "&:hover": { backgroundColor: "#2e8bc0" } }}>
                    +  Add  
                </Button>
            </Stack>
            <DataGrid
                rows={rows}
                columns={columns}
                getRowId={(row) => row.laserId}
                initialState={{
                    pagination: { paginationModel: { pageSize: 8, page: 0 } },
                }}
                pageSizeOptions={[8, 10]}
                onRowDoubleClick={(params) => {
                    navigate(`/displaylaser/${params.row.laserId}`)
                }}
            />
        </Box>
    );
    
}
