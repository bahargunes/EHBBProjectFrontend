import Navbar from './components/Navbar';
import DrawerLeft from './components/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ShowPlatformPage from './components/Platform/ShowPlatformPage';
import ShowRadarPage from './components/Radar/ShowRadarPage';
import ShowLaserPage from './components/Laser/ShowLaserPage';
import DefaultPage from './components/DefaultPage';
import AddRadarPage from './components/Radar/AddRadarPage';
import EditRadarPage from './components/Radar/EditRadarPage';
import AddLaserPage from './components/Laser/AddLaserPage';
import EditLaserPage from './components/Laser/EditLaserPage';
import AddPlatformPage from './components/Platform/AddPlatformPage';
import EditdPlatformPage from './components/Platform/EditPlatformPage';
import DisplayRadarPage from './components/Radar/DisplayRadarPage';
import DisplayLaserPage from './components/Laser/DisplayLaserPage';
import DisplayPlatformPage from './components/Platform/DisplayPlatformPage';

function App() {
    return (
        <BrowserRouter>
            <Box sx={{ display: "flex" }}>
                <CssBaseline />
                <Navbar />
                <DrawerLeft />
                <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
                    <Toolbar />
                    <Routes>
                        <Route path="/" element={<DefaultPage />} />
                        <Route path="/showplatform" element={<ShowPlatformPage />} />
                        <Route path="/showradar" element={<ShowRadarPage />} />
                        <Route path="/showlaser" element={<ShowLaserPage />} />
                        <Route path="/addradar" element={< AddRadarPage />} />
                        <Route path="/editradar/:id" element={< EditRadarPage />} />
                        <Route path='/addlaser' element={<AddLaserPage />} />
                        <Route path='/editlaser/:id' element={<EditLaserPage />} />
                        <Route path='/addplatform' element={<AddPlatformPage />} />
                        <Route path='/editplatform/:id' element={<EditdPlatformPage />} />
                        <Route path='/displayradar/:id' element={<DisplayRadarPage />} />
                        <Route path='displaylaser/:id' element={<DisplayLaserPage />} />
                        <Route path='displayplatform/:id' element={<DisplayPlatformPage />} />
                    </Routes>
                </Box>
            </Box>
        </BrowserRouter>
    );
}

export default App;