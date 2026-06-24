import {
    AppBar,
    Toolbar,
    Typography,
    Box,
    Button,
} from "@mui/material";

export const NavBarr = ({ onLetter }) => {
    const alfabeto =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

    return (
        <AppBar position="static">
            <Toolbar
                sx={{
                    flexDirection: "column",
                    gap: 2,
                    py: 2,
                }}
>

                    <Typography
                        variant="h4"
                        fontWeight="bold"
                    >
                        Recetario
                    </Typography>

                <Typography variant="body1">
                    Explora recetas deliciosas
                </Typography>

                <Box
                    sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 1,
                        justifyContent: "center",
                    }}
                >

                    {alfabeto.map((letra) => (
                        <Button
                            key={letra}
                            variant="outlined"
                            sx={{
                                color: "white",
                                borderColor: "white",
                                minWidth: 30,
                            }}
                            onClick={() => onLetter(letra)}
                        >
                            {letra}
                        </Button>
                    ))}
                </Box>
            </Toolbar>
        </AppBar>
    );
};