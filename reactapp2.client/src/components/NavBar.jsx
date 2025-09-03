import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { Link } from "react-router-dom";



function Navbar() {
    return (
        <AppBar
            position="fixed"
            sx={{
                bgcolor: '#0C2D48', width: '100%', boxShadow: 'none'         
            }}        >
            <Toolbar sx={{ justifyContent : "space-between"} }>
                <Typography variant="h6" noWrap>
                    <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
                        EHBB Project
                    </Link>
                </Typography>
                <Stack direction="row" spacing={2}>
                    <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
                        Home
                    </Link>
                </Stack>
            </Toolbar>
        </AppBar>
    );
}

export default Navbar;
