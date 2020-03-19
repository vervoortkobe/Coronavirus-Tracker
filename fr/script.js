// FETCH DATA
fetch('https://coronavirus-tracker-api.herokuapp.com/all')
.then(function (response) {
  return response.json();
})
.then(function (data) {
  if(!data.latest) return alert("ERROR 409: Error while fetching coronavirus statistics with ${data.latest}")
  
  // CONFIRMED
  console.log(data.confirmed.locations[20].latest);
  document.getElementById('confirmed').value = data.confirmed.locations[20].latest;
  
  // DEATHS
  console.log(data.deaths.locations[20].latest);
  document.getElementById('deaths').value = data.deaths.locations[20].latest;
  
  // RECOVERED
  console.log(data.recovered.locations[20].latest);
  document.getElementById('recovered').value = data.recovered.locations[20].latest;
  
  // LAST UPDATED
  console.log(data.confirmed.last_updated);
  let last_updated = data.confirmed.last_updated.substr(0, 10);
  console.log(last_updated);
  document.getElementById('last_updated').value = last_updated;
  
  // FR_POP
  let fr_pop = "82.79 million";
  console.log(fr_pop);
  document.getElementById('fr_pop').value = fr_pop;
  
})
.catch(function (err) {
  console.log(err);
});