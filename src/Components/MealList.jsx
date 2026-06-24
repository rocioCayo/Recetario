import {
    Container,
    Grid,
    Card,
    CardMedia,
    CardContent,
    Typography,
} from "@mui/material";

export const MealList = ({
    meals,
    onSelectMeal,
}) => {
    if (!meals) return null;

    return (
        <Container sx={{ mt: 5 }}>
            <Typography variant="h4" mb={3}>
                Recetas
            </Typography>

            <Grid container spacing={3}>
                {meals.map((meal) => (
                    <Grid
                        xs={12}
                        sm={6}
                        md={4}
                        key={meal.idMeal}
                    >
                        <Card
                            sx={{
                                cursor: "pointer",
                                transition: ".2s",
                                "&:hover": {
                                    transform: "scale(1.03)",

                                },
                            }
                            }

                            onClick={() =>
                                onSelectMeal(meal.idMeal)

                            }
                        >
                            <CardMedia
                                component="img"
                                height="220"
                                image={meal.strMealThumb}
                            />
                            <CardContent>
                                <Typography fontWeight="bold">
                                    {meal.strMeal}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Container >
    );
};