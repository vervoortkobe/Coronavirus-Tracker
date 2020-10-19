// FETCH DATA
fetch('https://api.covid19api.com/summary')
.then(function (response) {
  return response.json();
})
.then(function (data) {
  if(!data.Global) return alert("ERROR 409: Error while fetching coronavirus statistics with ${data.Global}")
  
  // CONFIRMED
  console.log(data.Global.NewConfirmed);
  document.getElementById('confirmed').value = data.Global.NewConfirmed;
  
  // DEATHS
  console.log(data.Global.NewDeaths);
  document.getElementById('deaths').value = data.Global.NewDeaths;
  
  // RECOVERED
  console.log(data.Global.NewRecovered);
  document.getElementById('recovered').value = data.Global.NewRecovered;
  
})
.catch(function (err) {
  console.log(err);
});