const daysUntilNewYear = document.querySelector('.days');
const hoursUntilNewYear = document.querySelector('.hours');
const mimutesUntilNewYear = document.querySelector('.minutes');
const secondsUntilNewYear = document.querySelector('.seconds');

const currentYear = new Date().getFullYear();
const nextYear = new Date(`January 01 ${currentYear + 1} 00:00:00`);
setInterval(() => {
  countdownToNewYear();
}, 1000);

function countdownToNewYear() {
  const currentTime = new Date();
  const leftTime = nextYear - currentTime;

  const leftDays = Math.floor(leftTime / 1000 / 60 / 60 / 24);
  const leftHours = Math.floor(leftTime / 1000 / 60 / 60) % 24;
  const leftMinutes = Math.floor(leftTime / 1000 / 60) % 60;
  const leftSeconds = Math.floor(leftTime / 1000) % 60;
  
  daysUntilNewYear.innerHTML = leftDays;
  hoursUntilNewYear.innerHTML = leftHours + 3;
  mimutesUntilNewYear.innerHTML = leftMinutes;
  secondsUntilNewYear.innerHTML = leftSeconds; 
}
countdownToNewYear();