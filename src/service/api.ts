import axios from 'axios';

const API_KEY = 'a26cf2d736296323e5d35addfe460cc4';

const client = axios.create({
    baseURL: '//https://api.openweathermap.org/data/2.5',
})