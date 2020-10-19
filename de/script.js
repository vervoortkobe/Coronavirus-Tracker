// FETCH DATA
fetch('https://api.covid19api.com/summary')
.then(function (response) {
  return response.json();
})
.then(function (data) {
  if(!data.Countries[63]) return alert("ERROR 409: Error while fetching coronavirus statistics with ${data.Countries[63]}")
  
  // CONFIRMED
  console.log(data.Countries[63].NewConfirmed);
  document.getElementById('confirmed').value = data.Countries[63].NewConfirmed;
  
  // DEATHS
  console.log(data.Countries[63].NewDeaths);
  document.getElementById('deaths').value = data.Countries[63].NewDeaths;
  
  // RECOVERED
  console.log(data.Countries[63].NewRecovered);
  document.getElementById('recovered').value = data.Countries[63].NewRecovered;
  
  // LAST UPDATED
  console.log(data.Countries[63].Date);
  let last_updated = data.Countries[63].Date.substr(0, 10);
  console.log(last_updated);
  document.getElementById('last_updated').value = last_updated;
  
})
.catch(function (err) {
  console.log(err);
});