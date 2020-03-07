fetch('https://kruisen-en-mollen.glitch.me/api/mollen')
.then(function (response) {
  return response.json();
})
.then(function (data) {
  alert(`${data.mollen}`);
})
.catch(function (err) {
  console.log(err);
  
  if(!data.mollen) return alert("ERROR 409: Error while fetching a letter with ${data.letter}")
});