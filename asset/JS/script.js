// Attendre que la page soit chargée
document.addEventListener('DOMContentLoaded', function(){

    // Récupération des éléments du DOM
    const villeInput = document.getElementById('ville');
    const rechercherButton = document.getElementById('rechercher');
    const chargementDiv = document.getElementById('chargement');
    const erreurDiv = document.getElementById('erreur');
    const meteoDiv = document.getElementById('meteo');
    const nomVilleElement = document.getElementById('nomVille');
    const temperatureElement = document.getElementById('temperature');
    const descriptionElement = document.getElementById('description');
    const ressentiElement = document.getElementById('ressenti');
    const humiditeElement = document.getElementById('humidite');
    const ventElement = document.getElementById('vent');
    const iconElement = document.getElementById('icon');
    const footerElement = document.getElementById('footer');


// Clé API
    const API_KEY = "a38e145c239907492f0227dd61569b4b";

    async function recupererMeteo(ville){

        // Réinitialiser l'affichage
        erreurDiv.style.display = 'none';
        meteoDiv.style.display = 'none';
        chargementDiv.style.display = 'block';

        try {
            //Construire l'URL de l'API et la clé
            const url = 'https://api.openweathermap.org/data/2.5/weather?q=${ville}&appid=${API_KEY}&units=metric&lang=fr';

            console.log(`Récupération de la météo pour la ville : ${ville}`);
       
            //Faire la requete 

            const response =await fetch(url);

            // Verifier si la requete à reussi
            if (!response.ok){
                if(response.status === 404){
                    throw new Error (`La ville "${ville}" n'a pas été trouvée.`);
                }else{
                    throw new Error (`Erreur ${response.status}: ${response.statusText}`);
                }
            }

        // Convertir les données
            const donnees = await response.json();
            console.log("Données météo reçu", donnees);

        // Mettre à jour l'interface avec les données reçues
            nomVilleElement.textContent = donnees.name;
            temperatureElement.textContent = `${Math.round(donnees.main.temp)}°C`;

        //Premiere lettre en majuscule pour la description
            const description = donnees.weather[0].description;
            descriptionElement.textContent = description.charAt(0).toUpperCase() + description.slice(1);

            ressentiElement.textContent =  `${Math.round(donnees.main.feels_like)}°C`;
            humiditeElement.textContent =  `${donnees.main.humidity}%`;
            ventElement.textContent = `${Math.round(donnees.main.speed *3.6)}km/h`;

        //Ajouter l'icone météo 
            const weatherIcon = donnees.weather[0].icon;
            iconElement.innerHTML = `<img src="https://openweathermap.org/img/wn/${weatherIcon}@2x.png" alt="${description}">`

        //Définir l'arriere plan en fonction de la météo
        //Obtenir l'heure locale de l'utilisateur pour determiner jour/nuit

            const heurLocal = new Date().getHours();

         //Afficher le bloc météo

            meteoDiv.style.display = 'block';
            chargementDiv.style.display = 'none';
        }catch{
            console.error("Erreur lors e la récupération des données météo :", erreur);
        }
    }
})

