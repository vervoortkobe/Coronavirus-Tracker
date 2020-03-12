fetch('https://kruisen-en-mollen.glitch.me/api/kruisen')
.then(function (response) {
  return response.json();
})
.then(function (data) {
  alert(`${data.kruisen}`);
})
.catch(function (err) {
  console.log(err);
  
if(!data.kruisen) return alert("ERROR 409: Error while fetching a mol with ${data.kruisen}")
});