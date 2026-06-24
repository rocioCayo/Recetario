import {
    Container,
    Card,
    CardMedia,
    CardContent,
    Typography,
} from "@mui/material";

export const MealDetail = ({ meal }) => {
    if (!meal) return null;

    return (
        <Container sx={{ mt: 5, mb: 5 }}>
            <Typography variant="h4" mb={2}>
                Detalle
            </Typography>

            <Card>
                <CardMedia
                    component="img"
                    height="400"
                    image={meal.strMealThumb}
                />
                <CardContent>
                    <Typography
                        variant="h5"
                        fontWeight="bold"
                        mb={2}
                    >

                        {meal.strMeal}
                    </Typography>

                    <Typography>
                        {meal.strInstructions}
                    </Typography>
                </CardContent>
            </Card>
        </Container >
    );
};