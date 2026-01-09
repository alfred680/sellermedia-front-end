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
      <AppBar 
        position="static" 
        sx={{ 
          background: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
          color: 'white',
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
        }}
      >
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

          <Typography 
            variant="h6" 
            component="div" 
            sx={{ 
              flexGrow: 1, 
              fontWeight: 'bold', 
              letterSpacing: 1 
            }}
          >
            SELLMEDIA
          </Typography>

          <div>
            <Button sx={{ color: "white", fontWeight: "bold" }}>
              Home
            </Button>
            <Button sx={{ ml: 2, color: "white", fontWeight: "bold" }}>
              About
            </Button>
            <Button sx={{ ml: 2, color: "white", fontWeight: "bold" }}>
              Contact
            </Button>
          </div>
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default Header;
