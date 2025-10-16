import { AppBar, Toolbar, Typography } from '@mui/material';

function Header() {
    return(
        <AppBar position='static'>
            <Toolbar sx={{ display: "flex", justifyContent: "center" }}>
                <Typography variant='h6'>Libreria Proyecto Final | Modulo 4</Typography>
            </Toolbar>
        </AppBar>
    )
};

export default Header;