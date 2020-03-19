// FETCH DATA
fetch('https://coronavirus-tracker-api.herokuapp.com/all')
.then(function (response) {
  return response.json();
})
.then(function (data) {
  if(!data.latest) return alert("ERROR 409: Error while fetching coronavirus statistics with ${data.latest}")
  
  // CONFIRMED
  console.log(data.latest.confirmed);
  document.getElementById('confirmed').value = data.latest.confirmed;
  
  // DEATHS
  console.log(data.latest.deaths);
  document.getElementById('deaths').value = data.latest.deaths;
  
  // RECOVERED
  console.log(data.latest.recovered);
  document.getElementById('recovered').value = data.latest.recovered;
  
  // LAST UPDATED
  console.log(data.confirmed.last_updated);
  let last_updated = data.confirmed.last_updated.substr(0, 10);
  console.log(data.confirmed.last_updated);
  document.getElementById('last_updated').value = last_updated;
  
  // WORLD_POP
  let world_pop = "7.53 billion";
  console.log(world_pop);
  document.getElementById('world_pop').value = world_pop;
  
})
.catch(function (err) {
  console.log(err);
});