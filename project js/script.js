// 1. Définition des questions
const questions = [
    {
        question: "Que signifie HTML ?",
        Option: [
            { text: "Hyper Text Markup Language", correct: true },
            { text: "High Text Markup Language", correct: false },
            { text: "Home Tool Markup Language", correct: false },
            { text: "Help Text Markup Language", correct: false }
        ]
    },
    {
        question: "Quel est la propriété qui change la couleur de l'arrière-plan ?",
        Option: [
            { text: "color", correct: false },
            { text: "background-color", correct: true },
            { text: "font-color", correct: false },
            { text: "text-color", correct: false }
        ]
    },
    {
        question: "Quel est la propriété qui change la couleur du texte ?",
        Option: [
            { text: "color", correct: true },
            { text: "background-color", correct: false },
            { text: "font-color", correct: false },
            { text: "text-color", correct: false }
        ]
    },
    {
        question: "Quelle  langage de programmation permet de dynamiser des pages web ?",
        Option: [
            { text: "JavaScript", correct: true },
            { text: "Python", correct: false },
            { text: "Java", correct: false },
            { text: "C++", correct: false }
        ]
    }, 
];

// 2. Sélection des éléments HTML
const questionElement = document.getElementById("question"); //
const optionButtons = [
    document.getElementById("btn1"),
    document.getElementById("btn2"),
    document.getElementById("btn3"),
    document.getElementById("btn4")
];
const nextButton = document.getElementById("next-btn"); 
const resultElement = document.getElementById("resultat");

let Questionactuelle; //
let score ;
const soncorrect = new Audio("Glass Shard.mp3.mpeg"); // Son pour réponse correcte
const sonincorrect = new Audio("Wrong Buzzer.mp3.mpeg"); // Son pour réponse incorrecte

// 3. Fonction pour démarrer le quiz
function startQuiz() {
    Questionactuelle = 0;
    score = 0;
    nextButton.innerHTML = "Question suivante";
    resultElement.innerHTML = "";
    showQuestion(); // Affiche la première question     
}

// 4. Fonction pour afficher une question
function showQuestion() {
    reinitialiser(); 
    let currentQuestion = questions[Questionactuelle]; 
    let questionNo = Questionactuelle + 1; 
    questionElement.innerHTML = questionNo + "." + currentQuestion.question;  

    // Assigne les réponses aux boutons
    currentQuestion.Option.forEach((option, index) => { 
        const button = optionButtons[index]; 
        button.innerHTML = option.text; 
        button.dataset.correct = option.correct; // Stocke la validité de la réponse dans un attribut de données
        button.addEventListener("click", selectAnswer); // Ajoute un écouteur d'événement pour chaque bouton
    });
}

// 5. Nettoyage avant la nouvelle question
function reinitialiser() { // Réinitialise l'état pour la nouvelle question
    nextButton.style.display = "none";  
    resultElement.innerHTML = ""; // Efface le résultat précédent
    optionButtons.forEach(button => { // Réactive les boutons et réinitialise leur style
        button.disabled = false; // Réactive le bouton
        button.style.backgroundColor = ""; // Reset couleur (CSS d'origine)
    });
}

// 6. Gestion du clic sur une réponse
function selectAnswer(e) { // Gère la sélection d'une réponse
    const selectedBtn = e.target; // Récupère le bouton cliqué
    const estCorrect = selectedBtn.dataset.correct === "true";
    
    if (estCorrect) {
        selectedBtn.style.backgroundColor = "green"; // Vert si juste
        score++;
        resultElement.innerHTML = "Bonne réponse !";
        soncorrect.play(); // Joue le son de réponse correcte
    } else {
        selectedBtn.style.backgroundColor = "red"; // Rouge si faux
        resultElement.innerHTML = "Mauvaise réponse...";
        sonincorrect.play(); // Joue le son de réponse incorrecte
    }

    // Désactiver tous les boutons après le choix
    optionButtons.forEach(button => {
        button.disabled = true; // Désactive le bouton
    });

    nextButton.style.display = "block"; // Affiche le bouton "Suivant"
}

// 7. Gestion du bouton "Suivant"
nextButton.addEventListener("click", () => { 
    Questionactuelle++;
    if (Questionactuelle < questions.length) { // Affiche la question suivante  
        showQuestion();
    } else {
        // Fin du quiz
        questionElement.innerHTML = `Quiz terminé ! Votre score : ${score}/${questions.length}`;
        optionButtons.forEach(btn => btn.style.display = "none");
        nextButton.innerHTML = "Recommencer";
        nextButton.addEventListener("click", () => location.reload());
    }
});

// Lancer le quiz au chargement
startQuiz();