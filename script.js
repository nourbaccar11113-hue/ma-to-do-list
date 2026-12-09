/* 1. RÉCUPÉRER LES ÉLÉMENTS HTML */
        const formTache = document.getElementById("formTache");
        const tacheInput = document.getElementById("tacheInput");
        const dateTache = document.getElementById("dateTache");
        const heureTache = document.getElementById("heureTache");
        const message = document.getElementById("message");
        const listeTaches = document.getElementById("listeTaches");
        const messageVide = document.getElementById("messageVide");
        const stats = document.getElementById("stats");

        const btnTous = document.getElementById("btnTous");
        const btnActives = document.getElementById("btnActives");
        const btnTerminees = document.getElementById("btnTerminees");

        const moisAnnee = document.getElementById("moisAnnee");
        const joursCalendrier = document.getElementById("joursCalendrier");
        const moisPrecedent = document.getElementById("moisPrecedent");
        const moisSuivant = document.getElementById("moisSuivant");
        const btnToutesDates = document.getElementById("btnToutesDates");
        const dateSelectionnee = document.getElementById("dateSelectionnee");

        const horloge = document.getElementById("horloge");
        const dateAujourdhui = document.getElementById("dateAujourdhui");

        const affichageMinuteur = document.getElementById("affichageMinuteur");
        const modeMinuteur = document.getElementById("modeMinuteur");
        const btnDemarrer = document.getElementById("btnDemarrer");
        const btnPause = document.getElementById("btnPause");
        const btnReinitialiser = document.getElementById("btnReinitialiser");
        const messageMinuteur = document.getElementById("messageMinuteur");

        /* 2. VARIABLES PRINCIPALES */
        let taches = [];
        let filtreActuel = "toutes";
        let dateChoisie = "";
        let moisAffiche = new Date();

        /* 3. CHARGER ET SAUVEGARDER LES TÂCHES */
        function chargerDonnees() {
            const donnees = localStorage.getItem("mesTachesVertes");
            if (donnees !== null) {
                taches = JSON.parse(donnees);
            }
            afficherTaches();
            afficherCalendrier();
        }

        function sauvegarder() {
            localStorage.setItem("mesTachesVertes", JSON.stringify(taches));
        }

        /* 4. AJOUTER UNE TÂCHE */
        formTache.addEventListener("submit", function(event) {
            event.preventDefault();
            const texte = tacheInput.value.trim();

            if (texte === "") {
                message.textContent = "Écris le nom de ta tâche.";
                return;
            }

            if (texte.length < 3) {
                message.textContent = "Le nom doit contenir au moins 3 caractères.";
                return;
            }

            const nouvelleTache = {
                id: Date.now(),
                nom: texte,
                date: dateTache.value,
                heure: heureTache.value,
                terminee: false
            };

            taches.push(nouvelleTache);
            sauvegarder();
            afficherTaches();
            afficherCalendrier();

            formTache.reset();
            message.textContent = "Tâche ajoutée avec succès !";
            tacheInput.focus();
        });

        /* 5. AFFICHER LES TÂCHES */
        function afficherTaches() {
            listeTaches.innerHTML = "";
            let tachesAffichees = [];

            for (let i = 0; i < taches.length; i++) {
                let tache = taches[i];
                let afficher = false;

                if (filtreActuel === "toutes") {
                    afficher = true;
                } else if (filtreActuel === "actives" && tache.terminee === false) {
                    afficher = true;
                } else if (filtreActuel === "terminees" && tache.terminee === true) {
                    afficher = true;
                }

                if (dateChoisie !== "" && tache.date !== dateChoisie) {
                    afficher = false;
                }

                if (afficher === true) {
                    tachesAffichees.push(tache);
                }
            }

            for (let i = 0; i < tachesAffichees.length; i++) {
                const tache = tachesAffichees[i];
                const ligne = document.createElement("li");
                ligne.className = "task-item";

                if (tache.terminee === true) {
                    ligne.className = ligne.className + " completed";
                }

                const caseCoche = document.createElement("input");
                caseCoche.type = "checkbox";
                caseCoche.className = "task-checkbox";
                caseCoche.checked = tache.terminee;

                caseCoche.addEventListener("change", function() {
                    changerEtat(tache.id);
                });

                const details = document.createElement("div");
                details.className = "task-details";

                const nom = document.createElement("div");
                nom.className = "task-name";
                nom.textContent = tache.nom;

                const informations = document.createElement("div");
                informations.className = "task-date";

                let texteDate = "📅 Sans date";
                if (tache.date !== "") {
                    texteDate = "📅 " + tache.date;
                }
                if (tache.heure !== "") {
                    texteDate = texteDate + "  ·  ⏰ " + tache.heure;
                }

                informations.textContent = texteDate;
                details.appendChild(nom);
                details.appendChild(informations);

                const boutonSupprimer = document.createElement("button");
                boutonSupprimer.type = "button";
                boutonSupprimer.className = "delete-button";
                boutonSupprimer.textContent = "✕";
                boutonSupprimer.title = "Supprimer cette tâche";

                boutonSupprimer.addEventListener("click", function() {
                    supprimerTache(tache.id);
                });

                ligne.appendChild(caseCoche);
                ligne.appendChild(details);
                ligne.appendChild(boutonSupprimer);
                listeTaches.appendChild(ligne);
            }

            if (tachesAffichees.length === 0) {
                messageVide.style.display = "block";
            } else {
                messageVide.style.display = "none";
            }

            afficherStatistiques();
        }

        /* 6. TERMINER OU SUPPRIMER UNE TÂCHE */
        function changerEtat(id) {
            let position = -1;
            for (let i = 0; i < taches.length; i++) {
                if (taches[i].id === id) {
                    position = i;
                }
            }
            if (position !== -1) {
                taches[position].terminee = !taches[position].terminee;
                sauvegarder();
                afficherTaches();
                afficherCalendrier();
            }
        }

        function supprimerTache(id) {
            const confirmation = confirm("Voulez-vous vraiment supprimer cette tâche ?");
            if (confirmation === true) {
                let nouvellesTaches = [];
                for (let i = 0; i < taches.length; i++) {
                    if (taches[i].id !== id) {
                        nouvellesTaches.push(taches[i]);
                    }
                }
                taches = nouvellesTaches;
                sauvegarder();
                afficherTaches();
                afficherCalendrier();
            }
        }

        /* 7. FILTRES */
        function changerFiltre(nouveauFiltre) {
            filtreActuel = nouveauFiltre;
            btnTous.classList.remove("active");
            btnActives.classList.remove("active");
            btnTerminees.classList.remove("active");

            if (filtreActuel === "toutes") {
                btnTous.classList.add("active");
            } else if (filtreActuel === "actives") {
                btnActives.classList.add("active");
            } else {
                btnTerminees.classList.add("active");
            }
            afficherTaches();
        }

        btnTous.addEventListener("click", function() { changerFiltre("toutes"); });
        btnActives.addEventListener("click", function() { changerFiltre("actives"); });
        btnTerminees.addEventListener("click", function() { changerFiltre("terminees"); });

        /* 8. STATISTIQUES */
        function afficherStatistiques() {
            let total = taches.length;
            let terminees = 0;
            for (let i = 0; i < taches.length; i++) {
                if (taches[i].terminee === true) {
                    terminees = terminees + 1;
                }
            }
            let actives = total - terminees;
            stats.textContent = total + " tâche(s) · " + actives + " à faire · " + terminees + " terminée(s)";
        }

        /* 9. CALENDRIER */
        function obtenirDateTexte(date) {
            const annee = date.getFullYear();
            let mois = date.getMonth() + 1;
            let jour = date.getDate();
            if (mois < 10) mois = "0" + mois;
            if (jour < 10) jour = "0" + jour;
            return annee + "-" + mois + "-" + jour;
        }

        function afficherCalendrier() {
            joursCalendrier.innerHTML = "";
            const annee = moisAffiche.getFullYear();
            const mois = moisAffiche.getMonth();
            const nomsMois = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];
            moisAnnee.textContent = nomsMois[mois] + " " + annee;

            const premierJour = new Date(annee, mois, 1);
            const dernierJour = new Date(annee, mois + 1, 0);
            const nombreJours = dernierJour.getDate();

            let decalage = premierJour.getDay() - 1;
            if (decalage === -1) decalage = 6;

            for (let i = 0; i < decalage; i++) {
                const caseVide = document.createElement("span");
                caseVide.className = "calendar-empty";
                joursCalendrier.appendChild(caseVide);
            }

            const aujourdhui = obtenirDateTexte(new Date());

            for (let jour = 1; jour <= nombreJours; jour++) {
                const dateJour = new Date(annee, mois, jour);
                const dateTexte = obtenirDateTexte(dateJour);
                const boutonJour = document.createElement("button");
                boutonJour.type = "button";
                boutonJour.className = "calendar-day";
                boutonJour.textContent = jour;

                if (dateTexte === aujourdhui) {
                    boutonJour.className = boutonJour.className + " today";
                }
                if (dateTexte === dateChoisie) {
                    boutonJour.className = boutonJour.className + " selected";
                }

                let existeTache = false;
                for (let i = 0; i < taches.length; i++) {
                    if (taches[i].date === dateTexte) {
                        existeTache = true;
                    }
                }

                if (existeTache === true) {
                    boutonJour.className = boutonJour.className + " has-tasks";
                }

                boutonJour.addEventListener("click", function() {
                    dateChoisie = dateTexte;
                    dateSelectionnee.textContent = "Tâches du " + dateTexte;
                    dateTache.value = dateTexte;
                    afficherCalendrier();
                    afficherTaches();
                });

                joursCalendrier.appendChild(boutonJour);
            }

            if (dateChoisie === "") {
                dateSelectionnee.textContent = "Toutes les dates";
            } else {
                dateSelectionnee.textContent = "Tâches du " + dateChoisie;
            }
        }

        moisPrecedent.addEventListener("click", function() {
            moisAffiche.setDate(1);
            moisAffiche.setMonth(moisAffiche.getMonth() - 1);
            afficherCalendrier();
        });

        moisSuivant.addEventListener("click", function() {
            moisAffiche.setDate(1);
            moisAffiche.setMonth(moisAffiche.getMonth() + 1);
            afficherCalendrier();
        });

        btnToutesDates.addEventListener("click", function() {
            dateChoisie = "";
            dateTache.value = "";
            afficherCalendrier();
            afficherTaches();
        });

        /* 10. HORLOGE */
        function actualiserHorloge() {
            const maintenant = new Date();
            let heures = maintenant.getHours();
            let minutes = maintenant.getMinutes();
            let secondes = maintenant.getSeconds();

            if (heures < 10) heures = "0" + heures;
            if (minutes < 10) minutes = "0" + minutes;
            if (secondes < 10) secondes = "0" + secondes;
            horloge.textContent = heures + ":" + minutes + ":" + secondes;

            let jour = maintenant.getDate();
            let mois = maintenant.getMonth() + 1;
            let annee = maintenant.getFullYear();

            if (jour < 10) jour = "0" + jour;
            if (mois < 10) mois = "0" + mois;
            dateAujourdhui.textContent = jour + "/" + mois + "/" + annee;
        }

        actualiserHorloge();
        setInterval(actualiserHorloge, 1000);

        /* 11. MINUTEUR POMODORO */
        let tempsRestant = 25 * 60;
        let modeTravail = true;
        let minuteur = null;

        function afficherMinuteur() {
            const minutes = Math.floor(tempsRestant / 60);
            const secondes = tempsRestant % 60;
            let texteMinutes = minutes;
            let texteSecondes = secondes;

            if (minutes < 10) texteMinutes = "0" + minutes;
            if (secondes < 10) texteSecondes = "0" + secondes;
            affichageMinuteur.textContent = texteMinutes + ":" + texteSecondes;

            if (modeTravail === true) {
                modeMinuteur.textContent = "TEMPS DE TRAVAIL";
            } else {
                modeMinuteur.textContent = "TEMPS DE PAUSE";
            }
        }

        function compterMinuteur() {
            tempsRestant = tempsRestant - 1;
            afficherMinuteur();

            if (tempsRestant <= 0) {
                clearInterval(minuteur);
                minuteur = null;
                modeTravail = !modeTravail;

                if (modeTravail === true) {
                    tempsRestant = 25 * 60;
                    messageMinuteur.textContent = "Pause terminée ! Nouvelle session de travail.";
                } else {
                    tempsRestant = 5 * 60;
                    messageMinuteur.textContent = "Bravo ! C'est le moment de faire une pause.";
                }
                afficherMinuteur();
                demarrerMinuteur();
            }
        }

        function demarrerMinuteur() {
            if (minuteur === null) {
                minuteur = setInterval(compterMinuteur, 1000);
                messageMinuteur.textContent = "Minuteur en cours...";
            }
        }

        function mettreEnPause() {
            clearInterval(minuteur);
            minuteur = null;
            messageMinuteur.textContent = "Minuteur en pause.";
        }

        function reinitialiserMinuteur() {
            clearInterval(minuteur);
            minuteur = null;
            modeTravail = true;
            tempsRestant = 25 * 60;
            afficherMinuteur();
            messageMinuteur.textContent = "Prêt à commencer ?";
        }

        btnDemarrer.addEventListener("click", demarrerMinuteur);
        btnPause.addEventListener("click", mettreEnPause);
        btnReinitialiser.addEventListener("click", reinitialiserMinuteur);

        /* 12. DÉMARRAGE */
        dateTache.value = obtenirDateTexte(new Date());
        afficherMinuteur();
        chargerDonnees();
