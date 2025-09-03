import { Drawer, Toolbar, Box, List, ListItem, ListItemText, Divider } from "@mui/material";
import { Link } from "react-router-dom";

const drawerWidth = 200;

function DrawerLeft() {
    return (
        <Drawer
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                "& .MuiDrawer-paper": {
                    width: drawerWidth,
                    boxSizing: "border-box",
                    top: '64px'
                }
            }}
            variant="permanent"
            anchor="left"
        >
            <Toolbar />
            <Box sx={{ overflow: "auto" }}>
                <List>
                    <ListItem button component={Link} to="/showplatform" sx={{ textDecoration: "none", color: "#0C2D48" }}>
                        <ListItemText primary="Platform Record" primaryTypographyProps={{ sx: { color: "black" } }} />
                    </ListItem>
                    <Divider />
                    <ListItem button component={Link} to="/showradar" sx={{ textDecoration: "none", color: "#0C2D48" }}>
                        <ListItemText primary="Radar Record" primaryTypographyProps={{ sx: { color: "black" } }} />
                    </ListItem>
                    <Divider />
                    <ListItem button component={Link} to="/showlaser" sx={{ textDecoration: "none", color: "#0C2D48" }}>
                        <ListItemText primary="Laser Record" primaryTypographyProps={{ sx: { color: "black" } }} />
                    </ListItem>
                    <Divider />
                </List>
            </Box>
        </Drawer>
    );
}

export default DrawerLeft;
