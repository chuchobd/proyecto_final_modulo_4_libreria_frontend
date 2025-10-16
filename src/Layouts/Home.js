import { Box, Stack } from "@mui/material";
import BookList from "../Components/BookList";
import BookTest from "../Components/BookTest";

function Home() {
    return(
        <div>
            <main className="home">
            <Stack 
            direction={{ xs: 'column', md: 'row' }}
            spacing={2}
            alignItems="flex-start">
                <Box sx={{ width: { xs: '100%', md: 380 }, flexShrink: 0 }}>
                    <BookTest />
                </Box>
                <Box>
                    <BookList />
                </Box>
            </Stack>
            </main>
        </div>
    )
};

export default Home;