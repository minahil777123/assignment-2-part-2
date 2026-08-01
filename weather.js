async function getWeather(city) {
  try {
    if (!city) {
      throw new Error("City name is required.");
    }

    const response = await fetch(`https://wttr.in/${city}?format=j1`);

    if (!response.ok) {
      throw new Error("Failed to fetch weather data.");
    }

    const data = await response.json();

    console.log(`Current temperature in ${city}: ${data.current_condition[0].temp_C}°C`);
  } catch (error) {
    console.log("Sorry! Unable to fetch weather data. Please try again.");
  } finally {
    console.log("Weather check complete.");
  }
}

(async () => {
  await getWeather("Islamabad");
  await getWeather("");
})();