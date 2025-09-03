import { Typography, Stack } from "@mui/material";
import Logo from "./tubitaklogo.png"

const DefaultPage = () => {
    return (
        <Stack
            sx={{
                direction: "column",
                display: "flex",
                justifyContent: "center", // horizontal center
                alignItems: "center",     // vertical center
                height: "50vh",          // full viewport height
                textAlign: "center",
            }}
        >
            <img src={Logo} alt="Logo" style={{ height: 100, width: 100 , mt:4}} />
            <Typography variant="h4" gutterBottom sx={{mt:5} }>
                EHBB Management System
            </Typography>
        </Stack>
    );
};
export default DefaultPage;