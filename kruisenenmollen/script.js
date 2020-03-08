// THIS FILE ISN'T NEEDED, ALL JAVASCRIPT CODES ARE IN THE index.html

      fetch('https://kruisen-en-mollen-api.glitch.me/api/kruisenenmollen')
      .then(function (response) {
        return response.json();
      })
      .then(function (data) {
        if(!data.kruisenenmollen) return alert("ERROR 409: Error while fetching a kruis/mol with ${data.kruisenenmollen}");
        
        console.log(data.toonaard);
        document.getElementById('toonaard').value = data.toonaard;
    
      function check () {

        let checkAnswer = document.getElementById('answer');
        if(checkAnswer = data.kruisenenmollen) {
      
            alert(`✔️ | Juist! ${data.toonaard} heeft inderdaad ${data.kruisenenmollen} kruisen/mollen.`)
            .then(window.location.href="https://kruisen-en-mollen-oefenen.glitch.me/kruisenenmollen")
            .then(document.getElementById('answer').value === "")
          } else {
        
            alert(`❌ | Fout! ${data.toonaard} heeft ${data.kruisenenmollen} kruisen/mollen.`)
            return;
        }
      }
    });