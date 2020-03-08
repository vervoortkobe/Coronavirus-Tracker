      fetch('https://kruisen-en-mollen-api.glitch.me/api/kruisenenmollen')
      .then(function (response) {
        return response.json();
      })
      .then(function (data) {
        if(!data.kruisenenmollen) return alert("ERROR 409: Error while fetching a kruis/mol with ${data.kruisenenmollen}");
        
        let toonaard = data.toonaard;
        let kruisenenmollen = data.kruisenenmollen;
        
        console.log(data.toonaard);
        document.getElementById('toonaard').value = data.toonaard;
    
      function answerCheck() {

        let checkAnswer = document.getElementById('answer');
        if(checkAnswer = data.kruisenenmollen) {
      
            alert(`✔️ | Juist! ${toonaard} heeft inderdaad ${kruisenenmollen} kruisen/mollen.`)
        
          } else {
        
            alert(`❌ | Fout! ${toonaard} heeft niet ${checkAnswer}, maar ${kruisenenmollen} kruisen/mollen.`)
        }
      }
    });