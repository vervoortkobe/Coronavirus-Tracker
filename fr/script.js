// FETCH DATA
fetch('https://api.covid19api.com/summary')
.then(function (response) {
  return response.json();
})
.then(function (data) {
  if(!data.Countries) return alert("ERROR 409: Error while fetching coronavirus statistics with ${data.Countries[]}")
  
  // CONFIRMED
  console.log(data.Countries[90].Country);
  document.getElementById('confirmed').value = data.Countries[82].NewConfirmed;
  
  // DEATHS
  console.log(data.Countries[82].NewRecovered);
  document.getElementById('deaths').value = data.Countries[82].NewDeaths;
  
  // RECOVERED
  console.log(data.Countries[82].NewRecovered);
  document.getElementById('recovered').value = data.Countries[82].NewRecovered;
  
  // LAST UPDATED
  console.log(data.confirmed.last_updated);
  let last_updated = data.confirmed.last_updated.substr(0, 10);
  console.log(last_updated);
  document.getElementById('last_updated').value = last_updated;
  
})
.catch(function (err) {
  console.log(err);
});