// FETCH DATA
fetch('https://api.covid19api.com/summary')
.then(function (response) {
  return response.json();
})
.then(function (data) {
  if(!data.Countries[59]) return alert("ERROR 409: Error while fetching coronavirus statistics with ${data.Countries[59]}")
  
  // CONFIRMED
  console.log(data.Countries[59].NewConfirmed);
  document.getElementById('confirmed').value = data.Countries[59].NewConfirmed;
  
  // DEATHS
  console.log(data.Countries[59].NewRecovered);
  document.getElementById('deaths').value = data.Countries[59].NewDeaths;
  
  // RECOVERED
  console.log(data.Countries[59].NewRecovered);
  document.getElementById('recovered').value = data.Countries[59].NewRecovered;
  
  // LAST UPDATED
  console.log(data.Countries[59].Date);
  let last_updated = data.Countries[59].Date.substr(0, 10);
  console.log(last_updated);
  document.getElementById('last_updated').value = last_updated;
  
})
.catch(function (err) {
  console.log(err);
});