// Get references to the DOM elements
let date = document.getElementById('date');
let day = document.getElementById('day');
let month = document.getElementById('month');
let year = document.getElementById('year');

// Create arrays for days of the week and months
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];

// Get current date
const today = new Date();

// Set the calendar values dynamically
date.innerHTML = today.getDate();                 // Day of the month (1-31)
day.innerHTML = days[today.getDay()];            // Day name (Sunday-Saturday)
month.innerHTML = months[today.getMonth()];      // Month name (January-December)
year.innerHTML = today.getFullYear();            // 4-digit year

