const clock = document.getElementById('clock');

//setInterval sets the interval after which the function should run
setInterval(function () {
  let date = new Date();
  clock.innerHTML = date.toLocaleTimeString();
}, 1000);
