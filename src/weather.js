import {API_KEY} from '../env-vars.js';
import getWeatherData from './weather2.js';
const API_URL = `https://api.openweathermap.org/data/2.5/weather?appid=${API_KEY}&lang=uk&units=metric`;
const WEATHER_WIDGET_CLASS = '.weather-widget';
const WEATHER_TEXT_INFO_CLASS = '.weather-text-info';

export default function updateWeather(cityName) {
    const weatherWidget = document.querySelector(WEATHER_WIDGET_CLASS);
    const weatherInfo = document.querySelector(WEATHER_TEXT_INFO_CLASS);
    const jsonWeatherPromise = getWeatherData(API_URL + `&q=${cityName}`);
    const htmlWeatherPromise = getWeatherData(API_URL + `&q=${cityName}`, 'html');

    jsonWeatherPromise.then(data => {
        if (data) {
        const { name, timezone, sys, main, wind, weather } = data;
        const { country, sunrise, sunset } = sys;
        const { temp, feels_like } = main;
        const { speed, gust } = wind;
        const { description } = weather[0];

        weatherInfo.innerHTML = `<p>Детальніше про погоду: <b>${name}, ${country}</b></p>`;
        weatherInfo.innerHTML += `<p>Поточна температура: ${temp}°C </p>`;
        weatherInfo.innerHTML += `<p>Відчувається як: ${feels_like}°C </p>`;
        weatherInfo.innerHTML += `<p>Хмарність: ${description}</p>`;
        weatherInfo.innerHTML += `<p>Швидкість вітру: ${speed} м/с, пориви до: ${gust} м/с</p>`;

        const sunriseDate = new Date((sunrise + timezone) * 1000);
        const sunsetDate = new Date((sunset + timezone) * 1000);
        weatherInfo.innerHTML += `<p>Схід сонця: ${sunriseDate.toUTCString().slice(-12, -7)} `
                             + `захід: ${sunsetDate.toUTCString().slice(-12, -7)}</p>`;
        
        const currentDate = new Date().toLocaleString();
        weatherInfo.innerHTML += `<p style="font-size: x-small;">Данні було оновлено: <b>`
                             + `${currentDate.slice(-8)}</b></p>`;
        }
    });

    htmlWeatherPromise.then(data => {
        if (data) {
            weatherWidget.innerHTML = data;
        }
    });
}
