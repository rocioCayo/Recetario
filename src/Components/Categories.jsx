import {
    Container,
    Typography,
    Box,
    Button,
} from "@mui/material";

export const Categories = ({
    categories,
    onSelectCategory,
}) => {
    return (
        <Container sx={{ mt: 5 }}>
            <Typography variant="h4" mb={2}>
                Categorías
            </Typography>

            <Box
                sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 1,
                }}
>

            {categories?.map((category) => (
                <Button
                    key={category.idCategory}
                    variant="contained"
                    color="secondary"
                    onClick={() =>
                        onSelectCategory(category.strCategory)

                    }
                >
                    {category.strCategory}
                </Button>
            ))}
        </Box >
</Container >
);
};
