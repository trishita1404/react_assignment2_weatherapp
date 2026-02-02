import { useState } from "react";
import {
  Box,
  Stack,
  TextField,
  Button,
  Typography,
  Paper,
  CircularProgress,
} from "@mui/material";
import dummyWeatherData from "./dummyWeather";
import type { WeatherType } from "./dummyWeather";

const WeatherApp = () => {
  const [city, setCity] = useState<string>("");
  const [cityError, setCityError] = useState<string>("");
  const [weather, setWeather] = useState<WeatherType | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string>("");

  const handleSearch = () => {
    if (!city.trim()) {
      setCityError("Please enter a city name");
      return;
    }

    setCityError("");
    setLoading(true);
    setApiError("");
    setWeather(null);

    // Simulate API delay
    setTimeout(() => {
      const result = dummyWeatherData[city.toLowerCase()];

      if (result) {
        setWeather(result);
      } else {
        setApiError("City not found");
      }

      setLoading(false);
    }, 1000);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #e0f7fa, #e1bee7)",
        px: 2,
      }}
    >
      <Paper elevation={6} sx={{ p: 5, borderRadius: 3, width: "100%", maxWidth: 450 }}>
        <Typography variant="h4" textAlign="center" gutterBottom fontWeight={600}>
          Weather App
        </Typography>

        <Typography variant="subtitle1" textAlign="center" color="text.secondary">
          Enter a city to get current weather
        </Typography>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mt={3}>
          <Box sx={{ flex: 1 }}>
            <TextField
              fullWidth
              label="Enter city"
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                if (cityError) setCityError("");
              }}
              error={Boolean(cityError)}
              helperText={cityError}
            />
          </Box>

          <Button
            variant="contained"
            size="large"
            sx={{ minWidth: { xs: "100%", sm: 120 }, height: "56px" }}
            onClick={handleSearch}
          >
            Search
          </Button>
        </Stack>

        {/* Loading */}
        {loading && (
          <Box display="flex" justifyContent="center" mt={4}>
            <CircularProgress />
          </Box>
        )}

        {/* API Error */}
        {apiError && (
          <Typography color="error" textAlign="center" mt={4}>
            {apiError}
          </Typography>
        )}

        {/* Weather Info */}
        {weather && (
          <Paper elevation={3} sx={{ mt: 4, p: 3, borderRadius: 2, textAlign: "center" }}>
            <Typography variant="h5" fontWeight={600}>
              {weather.name}
            </Typography>

            <Typography variant="h4">{Math.round(weather.main.temp)}°C</Typography>

            <Typography variant="subtitle1">{weather.weather[0].main}</Typography>

            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt={weather.weather[0].main}
            />

            <Typography variant="body2" color="text.secondary">
              Humidity: {weather.main.humidity}% | Wind: {weather.wind.speed} m/s
            </Typography>
          </Paper>
        )}
      </Paper>
    </Box>
  );
};

export default WeatherApp;
