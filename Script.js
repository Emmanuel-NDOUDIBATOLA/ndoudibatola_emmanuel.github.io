fetch('data.json')
    .then(reponse => reponse.json())
    .then(donnees => {
        // Générer le parcours
        const conteneurParcours = document.getElementById('liste-parcours');
        donnees.parcours.forEach(etape => {
            conteneurParcours.innerHTML += `
                <div class="carte">
                    <span class="date">${etape.annee}</span>
                    <h3>${etape.diplome}</h3>
                    <p><strong>${etape.ecole}</strong></p>
                    <p>${etape.description}</p>
                </div>
            `;
        });

        // Générer les projets
        const conteneurProjets = document.getElementById('liste-projets');
        donnees.projets.forEach(projet => {
            const tagsHTML = projet.competences.map(tag => `<span class="tag">${tag}</span>`).join('');
            conteneurProjets.innerHTML += `
                <div class="carte">
                    <h3>${projet.titre}</h3>
                    <p>${projet.description}</p>
                    <div class="tags">${tagsHTML}</div>
                    ${projet.lien ? `<a href="${projet.lien}" target="_blank">Voir le projet →</a>` : ''}
                </div>
            `;
        });
        // Généré les jobs
        const conteneurJobs = document.getElementById('liste-jobs');
        donnees.Jobs.forEach(job => {
            conteneurJobs.innerHTML += `
                <div class="carte">
                    <span class="date">${job.annee}</span>
                    <h3>${job.titre}</h3>
                    <p>${job.description}</p>
                </div>
            `;
        });
    });
