// FETCH DATA
fetch('https://api.covid19api.com/summary')
.then(function (response) {
  return response.json();
})
.then(function (data) {
  if(!data.Countries[16]) return alert("ERROR 409: Error while fetching coronavirus statistics with ${data.Countries[16]}")
  
  // CONFIRMED
  console.log(data.Countries[16].Country);
  document.getElementById('confirmed').value = data.Countries[16].NewConfirmed;
  
  // DEATHS
  console.log(data.Countries[16].NewDeaths);
  document.getElementById('deaths').value = data.Countries[16].NewDeaths;
  
  // RECOVERED
  console.log(data.Countries[16].NewRecovered);
  document.getElementById('recovered').value = data.Countries[16].NewRecovered;
  
  // LAST UPDATED
  console.log(data.Countries[16].Date);
  let last_updated = data.Countries[16].Date.substr(0, 10);
  console.log(last_updated);
  document.getElementById('last_updated').value = last_updated;
  
})
.catch(function (err) {
  console.log(err);
});