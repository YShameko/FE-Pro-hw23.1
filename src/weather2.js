// -----------------------------------------------------------------------------------------------------------------
//
// url - URL to api.openweathermap.org with necessary paramaters, such as city name, language, measurement units, etc.
// Full info about params for 'url': https://openweathermap.org/current
// 
// mode	(optional) - Response format. Possible values are 'xml' and 'html'. 
//                   If you don't use the mode parameter format is JSON by default.
async function getWeatherData(url, mode = '') {
    let response;

    try {
        if (mode) {
            response = await fetch(url + `&mode=${mode}`);
        } else {
            response = await fetch(url);
        }

        if (!response.ok) {
            console.error(`HTTP error! status: ${response.status}`);
            return null; 
        }

        if (mode === 'xml' || mode === 'html') {
            const weatherData = await response.text();
            return weatherData;
        } else { // JSON
            const weatherData = await response.json();
            return weatherData;
        }
    } catch (error) {
        console.error('Не вдалося отримати дані про погоду:', error);
        return null;
    }
}

export default getWeatherData;