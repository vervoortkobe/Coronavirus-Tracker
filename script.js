fetch('https://coronavirus-tracker-api.herokuapp.com/all')
.then(function (response) {
  return response.json();
})
.then(function (data) {
  if(!data.latest) return alert("ERROR 409: Error while fetching coronavirus statistics with ${data.latest}")
  
  console.log(data.latest.confirmed);
  document.getElementById("confirmed").value === data.latest.confirmed;
  
})
.catch(function (err) {
  console.log(err);
});