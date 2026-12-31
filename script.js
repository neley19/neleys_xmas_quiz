const supabaseUrl = "https://zkrvjzijsdlzlkoxtowy.supabase.co";
const supabaseKey = "sb_publishable_C3xXM5NaYdERmQ24tw8ZXw_lldo7gKF";


const db = window.supabase.createClient(
    supabaseUrl,
    supabaseKey
);


const questions = [
    {
        question: "yeni yurdumda en çok hangi çayı tükettim?",
        options: ["skinni vanilli", "sleepy tea"],
        correct: 0
    },
    {
        question: "ilkokul/ ortaokul zorbamın adı?",
        options: ["rabia&nehir", "hümeyra&nazlı"],
        correct: 0
    },
    {
        question: "hangisiyle 21 yaşıma kadar en çok zaman geçirmişimdir?",
        options: ["slime", "squishy"],
        correct: 0
    },
    {
        question: "hangi saç kesimim beni öldürmeye çalıştı?",
        options: ["2020 emo wolfcut", "babaanne bobu"],
        correct: 1
    },        {
        question: "neroda bedava kahvemi ne alıyodum?",
        options: ["laktozsuz iced latte ama buzsuz", "kremalı iced white chocolate mocha"],
        correct: 1
    },
    {
        question: "lisede nicknameim?",
        options: ["neley", "niloya"],
        correct: 0
    }, 
    {
        question: "hangisini daha çok bağımlılık?",
        options: ["shin ramyun", "buldak"],
        correct: 1
    }, 
    {
        question: "incasta görevim ne?",
        options: ["pr ve çay", "iwe ve çay"],
        correct: 0
    },  
     {
        question: "hangi sınavın son sayfasını görmedim?",
        options: ["theoinfo1", "systheo1"],
        correct: 0
    },   {
        question: "hangisi daha keyifli?",
        options: ["domates turşusu", "lahana turşusu"],
        correct: 0
    },
    {
        question: "hangisinde daha çok thrivelıyorum?",
        options: ["ilkbahar", "sonbahar"],
        correct: 0
    },

    {
        question: "mahlede frequent orderım?",
        options: ["gin fizz", "efes malt"],
        correct: 1
    },
    {
        question: "go to mcdonalds sosum?",
        options: ["pommes sauce", "bbq"],
        correct: 0
    },

    {
        question: "abimle 8. sınıfta nereye gittim?",
        options: ["roma", "madrid"],
        correct: 0
    },
    {
        question: "ikeada hangisini alıyorum?",
        options: ["pattis püresi", "pattis kızartması"],
        correct: 1
    },
    {
        question: "hangisinde uyuyakalıp kilitlenip terk edildim?",
        options: ["servis", "metrobüs"],
        correct: 0
    }
];

let currentQuestion = 0;
let score = 0;
let playerName = "";
let leaderboard = [];
const playerAnswers = [];

function viewTree() {
    document.getElementById("startScreen").style.display = "none";
    document.getElementById("quizScreen").style.display = "none";
    document.getElementById("resultScreen").style.display = "block";

    document.getElementById("finalScore").textContent = "";

    loadLeaderboard();
}

async function saveResult() {
    const { error } = await db
        .from("leaderboard")
        .insert({
            name: playerName,
            score: score,
            answers: playerAnswers
        });

    if (error) {
        console.error(error);
        alert("Could not save your score!");
        return;
    }

    await loadLeaderboard();
}

async function loadLeaderboard() {
    const { data, error } = await db
        .from("leaderboard")
        .select("name, score")
        .order("score", { ascending: false });

    if (error) {
        console.error(error);
        alert("Could not load the leaderboard!");
        return;
    }

    leaderboard = data;

    showLeaderboard();
}

function startQuiz(){
    playerName = document.getElementById("playerName").value.trim();
    if(playerName===""){
        alert("Please enter your name ho!");
        return;
    }
    document.getElementById("startScreen").style.display= "none";
    document.getElementById("quizScreen").style.display= "block";

}


function checkAnswer(answer) {
    document.getElementById("option0").disabled = true;
    document.getElementById("option1").disabled = true;
    if (answer=== questions[currentQuestion].correct) {
        document.getElementById("feedback").textContent = "Yay!";
        score ++;
    }else{
        document.getElementById("feedback").textContent = "Bruh!";        
    }
    setTimeout(function() {
        currentQuestion++;

        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            showResult();
        }
    }, 800);
    const q = questions[currentQuestion];

    playerAnswers.push({
        question: q.question,
        selected: q.options[answer],
        correct: answer === q.correct
    });
}

function showQuestion() {
    document.getElementById("option0").disabled = false;
    document.getElementById("option1").disabled = false;
    document.getElementById("feedback").textContent = "";
    const q = questions[currentQuestion];

    document.getElementById("counter").textContent = (currentQuestion +1) + "/" + questions.length;
    document.getElementById("progressBar").style.width = ((currentQuestion)/questions.length)*100 + "%";

    document.getElementById("question").textContent = q.question;
    document.getElementById("option0").textContent = q.options[0];
    document.getElementById("option1").textContent = q.options[1];
}

/*function showLeaderboard() {
    const container = document.getElementById("leaderboard");
    container.textContent= "";

    for (const player of leaderboard) {
    const entry = document.createElement("p");
    entry.textContent = player.name + ": " + player.score;    
    container.appendChild(entry);
    }
}*/

function showLeaderboard() {
    const container = document.getElementById("leaderboard");
    container.textContent = "";

    const positions = [
        {x: 50, y: 22},

        {x: 38, y: 38},
        {x: 62, y: 38},

        {x: 30, y: 53},
        {x: 50, y: 53},
        {x: 70, y: 53},

        {x: 21, y: 69},
        {x: 40, y: 69},
        {x: 60, y: 69},
        {x: 79, y: 69},

        {x: 14, y: 85},
        {x: 32, y: 85},
        {x: 50, y: 85},
        {x: 68, y: 85},
        {x: 86, y: 85}
    ];

    leaderboard.forEach((player, index) => {
        if (index >= positions.length) return;

        const entry = document.createElement("div");
        entry.className = "ornament";

        entry.textContent = player.name + " " 
            + player.score + "/" + questions.length;

        entry.style.left = positions[index].x + "%";
        entry.style.top = positions[index].y + "%";

        container.appendChild(entry);
    });
}

function showResult() {
    document.getElementById("quizScreen").style.display= "none";
    document.getElementById("resultScreen").style.display = "block";

    document.getElementById("finalScore").textContent =
        "You scored " + score + "/" + questions.length;

    if(score === questions.length){
        document.getElementById("resultMessage").textContent = "You know me so well the fuck!";
    }

    /*leaderboard.push({
    name: playerName,
    score: score
    });

    leaderboard.sort((a, b) => b.score - a.score);
    console.log(leaderboard);
    showLeaderboard();*/
    saveResult();
}



showQuestion();