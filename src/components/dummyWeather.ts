export interface WeatherType {
  name: string;
  main: {
    temp: number;
    humidity: number;
  };
  weather: {
    main: string;
    icon: string;
  }[];
  wind: {
    speed: number;
  };
}

const dummyWeatherData: Record<string, WeatherType> = {
  delhi: {
    name: "Delhi",
    main: { temp: 32, humidity: 55 },
    weather: [{ main: "Sunny", icon: "01d" }],
    wind: { speed: 3.5 }
  },
  london: {
    name: "London",
    main: { temp: 18, humidity: 70 },
    weather: [{ main: "Cloudy", icon: "03d" }],
    wind: { speed: 5.2 }
  },
  tokyo: {
    name: "Tokyo",
    main: { temp: 28, humidity: 65 },
    weather: [{ main: "Clear", icon: "01d" }],
    wind: { speed: 3.8 }
  },
  "new york": {
    name: "New York",
    main: { temp: 22, humidity: 60 },
    weather: [{ main: "Rainy", icon: "09d" }],
    wind: { speed: 4.1 }
  },
  paris: {
    name: "Paris",
    main: { temp: 20, humidity: 65 },
    weather: [{ main: "Cloudy", icon: "03d" }],
    wind: { speed: 4.0 }
  },
  sydney: {
    name: "Sydney",
    main: { temp: 25, humidity: 50 },
    weather: [{ main: "Sunny", icon: "01d" }],
    wind: { speed: 6.0 }
  }
};

export default dummyWeatherData;
