import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';

function Header() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{ backgroundColor: 'white', color: 'black'}}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
           <b> SELLMEDIA</b>
          </Typography>
          <div>
            <Button color="inherit"><b>Home</b></Button>
            <Button sx={{ ml: 2 }} color="inherit"><b>About</b></Button>
            <Button sx={{ ml: 2 }} color="inherit"><b>Contact</b></Button>
          </div>
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default Header;