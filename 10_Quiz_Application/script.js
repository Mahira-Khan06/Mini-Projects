const categories = {
    "Indian History": [
        {
            question: "Who founded the Maurya Empire?",
            options: ["Ashoka", "Chandragupta Maurya", "Bindusara", "Harshavardhana"],
            answer: 1,
            explanation: "Chandragupta Maurya founded the Maurya Empire around 322 BCE."
        },
        {
            question: "Who was the first Mughal emperor in India?",
            options: ["Akbar", "Humayun", "Babur", "Shah Jahan"],
            answer: 2,
            explanation: "Babur established Mughal rule in India after the First Battle of Panipat in 1526."
        },
        {
            question: "In which year did the Revolt of 1857 begin?",
            options: ["1757", "1857", "1885", "1942"],
            answer: 1,
            explanation: "The Revolt of 1857 began at Meerut on 10 May 1857."
        },
        {
            question: "Who gave the slogan 'Do or Die' during the Quit India Movement?",
            options: ["Subhas Chandra Bose", "Jawaharlal Nehru", "Mahatma Gandhi", "Sardar Patel"],
            answer: 2,
            explanation: "Mahatma Gandhi gave the 'Do or Die' call during the Quit India Movement in 1942."
        },
        {
            question: "Who was the first Governor-General of independent India?",
            options: ["Lord Mountbatten", "C. Rajagopalachari", "Rajendra Prasad", "Jawaharlal Nehru"],
            answer: 0,
            explanation: "Lord Mountbatten became the first Governor-General of independent India in 1947."
        }
    ],

    "Indian Geography": [
        {
            question: "Which is the longest river that flows entirely within India?",
            options: ["Ganga", "Godavari", "Yamuna", "Narmada"],
            answer: 1,
            explanation: "The Godavari is the longest river flowing entirely within India."
        },
        {
            question: "Which Indian state has the longest coastline?",
            options: ["Tamil Nadu", "Andhra Pradesh", "Gujarat", "Kerala"],
            answer: 2,
            explanation: "Gujarat has the longest coastline among Indian states."
        },
        {
            question: "Which is the highest mountain peak located entirely within India?",
            options: ["Nanda Devi", "Kanchenjunga", "Anamudi", "Kamet"],
            answer: 0,
            explanation: "Nanda Devi, at 7,816 metres, is the highest peak located entirely within India."
        },
        {
            question: "The Sundarbans are primarily located in which Indian state?",
            options: ["Assam", "Odisha", "West Bengal", "Bihar"],
            answer: 2,
            explanation: "The Indian part of the Sundarbans lies in West Bengal."
        },
        {
            question: "Which desert is mainly located in Rajasthan?",
            options: ["Sahara", "Thar", "Gobi", "Kalahari"],
            answer: 1,
            explanation: "The Thar Desert, also called the Great Indian Desert, lies mainly in Rajasthan."
        }
    ],

    "Indian Polity": [
        {
            question: "When did the Constitution of India come into effect?",
            options: ["15 August 1947", "26 November 1949", "26 January 1950", "2 October 1950"],
            answer: 2,
            explanation: "The Constitution came into effect on 26 January 1950, celebrated as Republic Day."
        },
        {
            question: "Who is known as the chief architect of the Indian Constitution?",
            options: ["Jawaharlal Nehru", "B. R. Ambedkar", "Rajendra Prasad", "Sardar Patel"],
            answer: 1,
            explanation: "Dr. B. R. Ambedkar chaired the Drafting Committee of the Constitution."
        },
        {
            question: "What is the minimum voting age in India?",
            options: ["16 years", "18 years", "21 years", "25 years"],
            answer: 1,
            explanation: "The voting age was reduced from 21 to 18 by the 61st Constitutional Amendment."
        },
        {
            question: "Which house of Parliament is known as the Council of States?",
            options: ["Lok Sabha", "Rajya Sabha", "Vidhan Sabha", "Gram Sabha"],
            answer: 1,
            explanation: "Rajya Sabha is the Council of States and represents India's states and union territories."
        },
        {
            question: "Who appoints the Prime Minister of India?",
            options: ["Chief Justice", "Lok Sabha Speaker", "President", "Vice President"],
            answer: 2,
            explanation: "The President appoints the Prime Minister under Article 75 of the Constitution."
        }
    ],

    "Indian Culture": [
        {
            question: "Bharatanatyam originated in which Indian state?",
            options: ["Kerala", "Tamil Nadu", "Odisha", "Assam"],
            answer: 1,
            explanation: "Bharatanatyam is a classical dance form associated with Tamil Nadu."
        },
        {
            question: "Which festival is popularly known as the Festival of Lights?",
            options: ["Holi", "Pongal", "Diwali", "Baisakhi"],
            answer: 2,
            explanation: "Diwali is widely known as the Festival of Lights."
        },
        {
            question: "Who composed India's national anthem?",
            options: ["Bankim Chandra Chatterjee", "Rabindranath Tagore", "Sarojini Naidu", "Muhammad Iqbal"],
            answer: 1,
            explanation: "Rabindranath Tagore wrote and composed 'Jana Gana Mana'."
        },
        {
            question: "Which Indian state is famous for the classical dance form Kathakali?",
            options: ["Kerala", "Punjab", "Gujarat", "Manipur"],
            answer: 0,
            explanation: "Kathakali is a classical dance-drama tradition from Kerala."
        },
        {
            question: "Which language is associated with the ancient text Thirukkural?",
            options: ["Sanskrit", "Tamil", "Pali", "Telugu"],
            answer: 1,
            explanation: "Thirukkural is a classical Tamil text written by Thiruvalluvar."
        }
    ],

    "Indian Sports": [
        {
            question: "Who was the first Indian to win an individual Olympic gold medal?",
            options: ["Neeraj Chopra", "Abhinav Bindra", "Rajyavardhan Singh Rathore", "Leander Paes"],
            answer: 1,
            explanation: "Abhinav Bindra won India's first individual Olympic gold in shooting at Beijing 2008."
        },
        {
            question: "Which sport is Major Dhyan Chand associated with?",
            options: ["Cricket", "Football", "Hockey", "Badminton"],
            answer: 2,
            explanation: "Major Dhyan Chand was a legendary Indian field hockey player."
        },
        {
            question: "Who won India's first Olympic gold medal in athletics?",
            options: ["Milkha Singh", "P. T. Usha", "Neeraj Chopra", "Anju Bobby George"],
            answer: 2,
            explanation: "Neeraj Chopra won Olympic gold in men's javelin at Tokyo 2020."
        },
        {
            question: "The Ranji Trophy is associated with which sport?",
            options: ["Football", "Cricket", "Hockey", "Tennis"],
            answer: 1,
            explanation: "The Ranji Trophy is India's domestic first-class cricket championship."
        },
        {
            question: "P. V. Sindhu is associated with which sport?",
            options: ["Tennis", "Badminton", "Table Tennis", "Squash"],
            answer: 1,
            explanation: "P. V. Sindhu is an Indian badminton player and Olympic medallist."
        }
    ],

    "Indian Science": [
        {
            question: "What was India's first satellite?",
            options: ["Rohini", "INSAT-1A", "Aryabhata", "Chandrayaan-1"],
            answer: 2,
            explanation: "Aryabhata was India's first satellite, launched in 1975."
        },
        {
            question: "What is the name of India's first mission to Mars?",
            options: ["Chandrayaan-1", "Mangalyaan", "Aditya-L1", "Gaganyaan"],
            answer: 1,
            explanation: "Mangalyaan, officially the Mars Orbiter Mission, was launched in 2013."
        },
        {
            question: "Who is known as the Missile Man of India?",
            options: ["Vikram Sarabhai", "Homi Bhabha", "A. P. J. Abdul Kalam", "C. V. Raman"],
            answer: 2,
            explanation: "Dr. A. P. J. Abdul Kalam is popularly known as the Missile Man of India."
        },
        {
            question: "Which organisation is responsible for India's space programme?",
            options: ["DRDO", "ISRO", "BARC", "CSIR"],
            answer: 1,
            explanation: "ISRO, the Indian Space Research Organisation, leads India's space programme."
        },
        {
            question: "Who discovered the Raman Effect?",
            options: ["Satyendra Nath Bose", "C. V. Raman", "Meghnad Saha", "Jagadish Chandra Bose"],
            answer: 1,
            explanation: "C. V. Raman discovered the Raman Effect and received the Nobel Prize in Physics in 1930."
        }
    ]
};

let currentCategory = "";
let currentQuestions = [];
let currentQuestion = 0;
let score = 0;
let answered = false;

let stats = JSON.parse(localStorage.getItem("quizStats")) || {
    quizzes: 0,
    correct: 0,
    total: 0
};

const homePage = document.querySelector("#homePage");
const quizPage = document.querySelector("#quizPage");
const resultPage = document.querySelector("#resultPage");
const statsPage = document.querySelector("#statsPage");

const categoryGrid = document.querySelector("#categoryGrid");
const questionText = document.querySelector("#questionText");
const optionsContainer = document.querySelector("#optionsContainer");
const feedback = document.querySelector("#feedback");
const nextButton = document.querySelector("#nextButton");

function renderCategories() {

    categoryGrid.innerHTML = "";

    Object.entries(categories).forEach(([name, questions]) => {

        const card = document.createElement("article");

        card.className = "category-card";

        card.innerHTML = `
            <h3>${name}</h3>
            <p>${questions.length} questions</p>
            <button aria-label="Start ${name} quiz">→</button>
        `;

        card.addEventListener("click", () => {
            startQuiz(name);
        });

        categoryGrid.appendChild(card);

    });

}

function showPage(page) {

    homePage.classList.add("hidden");
    quizPage.classList.add("hidden");
    resultPage.classList.add("hidden");
    statsPage.classList.add("hidden");

    page.classList.remove("hidden");

}

function startQuiz(category) {

    currentCategory = category;
    currentQuestions = [...categories[category]];

    // Shuffle questions
    currentQuestions.sort(() => Math.random() - 0.5);

    currentQuestion = 0;
    score = 0;

    document.querySelector("#quizCategory").textContent = category;

    showPage(quizPage);

    displayQuestion();

}

function displayQuestion() {

    answered = false;

    const question = currentQuestions[currentQuestion];

    questionText.textContent = question.question;

    document.querySelector("#questionNumber").textContent =
        `Question ${currentQuestion + 1} / ${currentQuestions.length}`;

    document.querySelector("#questionScore").textContent =
        `${score} points`;

    document.querySelector("#progressBar").style.width =
        `${((currentQuestion + 1) / currentQuestions.length) * 100}%`;

    optionsContainer.innerHTML = "";

    feedback.textContent = "";

    nextButton.disabled = true;

    nextButton.textContent =
        currentQuestion === currentQuestions.length - 1
            ? "See Results →"
            : "Next Question →";


    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "option";

        button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;

        button.addEventListener("click", () => {
            selectAnswer(index, button);
        });

        optionsContainer.appendChild(button);

    });

}

function selectAnswer(selectedIndex, selectedButton) {

    if (answered) return;

    answered = true;

    const question = currentQuestions[currentQuestion];

    const optionButtons = optionsContainer.querySelectorAll(".option");

    optionButtons.forEach((button, index) => {

        button.disabled = true;

        if (index === question.answer) {
            button.classList.add("correct");
        }

    });


    if (selectedIndex === question.answer) {

        score++;

        selectedButton.classList.add("correct");

        feedback.textContent = "Correct! " + question.explanation;

    } else {

        selectedButton.classList.add("wrong");

        feedback.textContent = "Not quite. " + question.explanation;

    }

    document.querySelector("#questionScore").textContent =
        `${score} points`;

    nextButton.disabled = false;

}
nextButton.addEventListener("click", () => {

    if (currentQuestion < currentQuestions.length - 1) {

        currentQuestion++;

        displayQuestion();

    } else {

        finishQuiz();

    }

});

function finishQuiz() {

    const total = currentQuestions.length;
    const wrong = total - score;
    const accuracy = Math.round((score / total) * 100);

    stats.quizzes++;
    stats.correct += score;
    stats.total += total;

    localStorage.setItem("quizStats", JSON.stringify(stats));

    document.querySelector("#finalScore").textContent =
        `${score}/${total}`;

    document.querySelector("#correctCount").textContent = score;
    document.querySelector("#wrongCount").textContent = wrong;

    document.querySelector("#finalAccuracy").textContent =
        `${accuracy}%`;

    document.querySelector("#resultHeading").textContent =
        accuracy >= 80 ? "Excellent work!" :
        accuracy >= 50 ? "Good effort!" :
        "Keep practising!";

    document.querySelector("#resultMessage").textContent =
        `You scored ${score} out of ${total} in ${currentCategory}.`;

    showPage(resultPage);

    updateStats();

}

function updateStats() {

    const accuracy = stats.total
        ? Math.round((stats.correct / stats.total) * 100)
        : 0;

    document.querySelector("#totalQuizzes").textContent =
        stats.quizzes;

    document.querySelector("#totalCorrect").textContent =
        stats.correct;

    document.querySelector("#accuracy").textContent =
        `${accuracy}%`;

    document.querySelector("#statsQuizzes").textContent =
        stats.quizzes;

    document.querySelector("#statsCorrect").textContent =
        stats.correct;

    document.querySelector("#statsAccuracy").textContent =
        `${accuracy}%`;

}

document.querySelectorAll(".nav").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".nav").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        const page = button.dataset.page;

        if (page === "home" || page === "categories") {

            showPage(homePage);

        } else {

            updateStats();
            showPage(statsPage);

        }

    });

});


document.querySelector("#backButton").addEventListener("click", () => {
    showPage(homePage);
});

document.querySelector("#retryButton").addEventListener("click", () => {
    startQuiz(currentCategory);
});


document.querySelector("#homeButton").addEventListener("click", () => {
    showPage(homePage);
});

document.querySelector("#resetStats").addEventListener("click", () => {

    const confirmReset = confirm(
        "Are you sure you want to reset your quiz statistics?"
    );

    if (!confirmReset) return;

    stats = {
        quizzes: 0,
        correct: 0,
        total: 0
    };

    localStorage.setItem("quizStats", JSON.stringify(stats));

    updateStats();

});

renderCategories();
updateStats();
showPage(homePage);
