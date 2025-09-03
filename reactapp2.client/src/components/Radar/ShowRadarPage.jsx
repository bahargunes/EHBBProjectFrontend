import React, { useState, useEffect } from "react";
import { DataGrid } from "@mui/x-data-grid";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import { Link , useNavigate} from "react-router-dom";
import axios from "axios";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from '@mui/icons-material/Edit';
import { IconButton, Typography, Divider } from "@mui/material";

export default function ShowRadarPage() {
    const navigate = useNavigate();
    const columns = [
        { field: "emitterId", headerName: "ID", width: 60 },
        { field: "notation", headerName: "Notation", flex: 1, minWidth: 100 },
        { field: "emitterName", headerName: "Emitter Name", flex: 1, minWidth: 100 },
        { field: "spotNo", headerName: "Spot No", flex: 1, minWidth: 100 },
        { field: "function", headerName: "Function", flex: 1, minWidth: 100 },
        { field: "description", headerName: "Description", flex: 1, minWidth: 100 },
        {
            field: "numOfModes",
            headerName: "Number of Modes",
            flex: 1, minWidth: 100,
            valueGetter: (_, row) => row?.modes?.length || 0,
        },
        {
            field: "modesText",
            headerName: "Mode Names", width: 180,
            valueGetter: (_, row) =>
                row?.modes?.length
                    ? row.modes.map((m) => m.modeName).join(", ")
                    : "-"
        },
        {
            field: "actions",
            headerName: "Actions",
            flex: 1, minWidth: 100,
            renderCell: (params) => (
                <>
                    <IconButton
                    onClick={() => handleDeleteRow(params.row.emitterId)}
                >
                    <DeleteIcon />
                </IconButton>
                    <IconButton
                        onClick={() => navigate(`/editradar/${params.row.emitterId}`)}
                    >
                        <EditIcon />

                    </IconButton>
                </>
                
                
            ),
        },
    ];
    const [rows, setRows] = useState([]);

    useEffect(() => {
        axios
            .get("https://localhost:7073/api/Emitter")
            .then((response) => {
                console.log("API response:", response.data);
                setRows(response.data);
            })
            .catch((error) => {
                console.error("Error fetching radars:", error);
            });
    }, []);


    const handleDeleteRow = (id) => {
        axios
            .delete(`https://localhost:7073/api/Emitter/${id}`)
            .then(() => {
                setRows((prev) => prev.filter((row) => row.emitterId !== id));
            })
            .catch((error) => {
                console.error("Error deleting emitter:", error);
            });
    };

    return (
        <Box sx={{ height: 500, width: "100%" }}>
            <Typography variant="h5" sx={{ p: 1}}>
                Radars
            </Typography>
            <Divider></Divider>
            <Stack direction="row" spacing={2}
                sx={{
                    mb: 1, p: 1, justifyContent: "flex-end", alignItems: "flex-end", marginRight: "30px", marginTop: "10px"
                
            }}>
                <Button variant="contained"
                    sx={{ backgroundColor: "#145da0", color: "white", "&:hover": { backgroundColor: "#2e8bc0" } }}
                    onClick={() => {navigate("/addradar") } }>
                    + Add
                </Button>
            </Stack>
            <DataGrid
                rows={rows}
                columns={columns}
                getRowId={(row) => row.emitterId}
                initialState={{
                    pagination: { paginationModel: { pageSize: 8, page: 0 } },
                }}
                pageSizeOptions={[8, 10]}
                onRowDoubleClick={(params) => {
                    navigate(`/displayradar/${params.row.emitterId}`)
                }}
            />
        </Box>
    );
}
