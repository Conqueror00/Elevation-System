const chest = [
    {
        name: "Barbell Bench Press",
        type: "strength",
        xp: 95,
        sets: "4 sets",
        reps: "6 to 10"
    },
    {
        name: "Incline Dumbbell Press",
        type: "hypertrophy",
        xp: 85,
        sets: "4 sets",
        reps: "8 to 12"
    },
    {
        name: "Cable Chest Fly",
        type: "hypertrophy",
        xp: 70,
        sets: "3 sets",
        reps: "10 to 15"
    },
    {
        name: "Dips",
        type: "strength",
        xp: 88,
        sets: "3 sets",
        reps: "8 to 12"
    }
];

const back = [
    {
        name: "Pull Ups",
        type: "strength",
        xp: 92,
        sets: "4 sets",
        reps: "6 to 10"
    },
    {
        name: "Barbell Rows",
        type: "strength",
        xp: 90,
        sets: "4 sets",
        reps: "8 to 12"
    },
    {
        name: "Lat Pulldown",
        type: "hypertrophy",
        xp: 75,
        sets: "3 sets",
        reps: "10 to 12"
    },
    {
        name: "Seated Cable Rows",
        type: "hypertrophy",
        xp: 72,
        sets: "3 sets",
        reps: "10 to 12"
    }
];

const shoulders = [
    {
        name: "Overhead Press",
        type: "strength",
        xp: 91,
        sets: "4 sets",
        reps: "6 to 10"
    },
    {
        name: "Lateral Raises",
        type: "hypertrophy",
        xp: 68,
        sets: "3 sets",
        reps: "12 to 15"
    },
    {
        name: "Front Raises",
        type: "hypertrophy",
        xp: 65,
        sets: "3 sets",
        reps: "10 to 12"
    },
    {
        name: "Rear Delt Fly",
        type: "hypertrophy",
        xp: 67,
        sets: "3 sets",
        reps: "12 to 15"
    }
];

const biceps = [
    {
        name: "Barbell Curl",
        type: "strength",
        xp: 82,
        sets: "4 sets",
        reps: "8 to 12"
    },
    {
        name: "Hammer Curl",
        type: "strength",
        xp: 80,
        sets: "3 sets",
        reps: "10 to 12"
    },
    {
        name: "Preacher Curl",
        type: "hypertrophy",
        xp: 72,
        sets: "3 sets",
        reps: "10 to 12"
    },
    {
        name: "Concentration Curl",
        type: "hypertrophy",
        xp: 66,
        sets: "3 sets",
        reps: "12 to 15"
    }
];

const triceps = [
    {
        name: "Tricep Pushdown",
        type: "hypertrophy",
        xp: 74,
        sets: "4 sets",
        reps: "10 to 12"
    },
    {
        name: "Skull Crushers",
        type: "strength",
        xp: 84,
        sets: "3 sets",
        reps: "8 to 10"
    },
    {
        name: "Overhead Tricep Extension",
        type: "hypertrophy",
        xp: 71,
        sets: "3 sets",
        reps: "10 to 12"
    },
    {
        name: "Close Grip Bench Press",
        type: "strength",
        xp: 89,
        sets: "4 sets",
        reps: "6 to 10"
    }
];

const legs = [
    {
        name: "Barbell Squats",
        type: "strength",
        xp: 99,
        sets: "4 sets",
        reps: "6 to 10"
    },
    {
        name: "Leg Press",
        type: "hypertrophy",
        xp: 83,
        sets: "4 sets",
        reps: "10 to 12"
    },
    {
        name: "Romanian Deadlift",
        type: "strength",
        xp: 94,
        sets: "3 sets",
        reps: "8 to 12"
    },
    {
        name: "Walking Lunges",
        type: "endurance",
        xp: 73,
        sets: "3 sets",
        reps: "12 each leg"
    }
];

const calves = [
    {
        name: "Standing Calf Raises",
        type: "hypertrophy",
        xp: 62,
        sets: "4 sets",
        reps: "15 to 20"
    },
    {
        name: "Seated Calf Raises",
        type: "hypertrophy",
        xp: 60,
        sets: "4 sets",
        reps: "15 to 20"
    },
    {
        name: "Single Leg Calf Raise",
        type: "endurance",
        xp: 58,
        sets: "3 sets",
        reps: "12 to 15"
    },
    {
        name: "Jump Rope",
        type: "endurance",
        xp: 65,
        sets: "3 sets",
        reps: "1 minute"
    }
];

const abs = [
    {
        name: "Crunches",
        type: "endurance",
        xp: 55,
        sets: "3 sets",
        reps: "15 to 20"
    },
    {
        name: "Leg Raises",
        type: "strength",
        xp: 78,
        sets: "3 sets",
        reps: "12 to 15"
    },
    {
        name: "Russian Twists",
        type: "endurance",
        xp: 59,
        sets: "3 sets",
        reps: "20 reps"
    },
    {
        name: "Plank",
        type: "endurance",
        xp: 70,
        sets: "3 sets",
        reps: "45 seconds"
    }
];
const stamina = [
    {
        name: "Running",
        type: "stamina",
        xp: 85
    },
    {
        name: "Cycling",
        type: "stamina",
        xp: 78
    },
    {
        name: "Sled Push",
        type:"stamina",
        xp:80
    },
    {
        name: "Jump Rope",
        type: "stamina",
        xp: 70
    },
    {
        name: "Burpees",
        type: "stamina",
        xp: 88
    },
    {
        name: "Rowing Machine",
        type: "stamina",
        xp: 70
    }
];

const allExercises = [
    ...chest,
    ...back,
    ...shoulders,
    ...biceps,
    ...triceps,
    ...legs,
    ...calves,
    ...abs,
    ...stamina
];


const strengthDay=allExercises.filter(exercise=>exercise.type ==="strength");

const enduranceDay=allExercises.filter(exercise=>exercise.type==="endurance");

const staminaDay=allExercises.filter(exercise=>exercise.type==="stamina");

const hypertrophy=allExercises.filter(exercise=>exercise.type==="hypertrophy");


/*====the quest===*/
const quests = {
  chest,
  back,
  shoulders,
  biceps,
  triceps,
  legs,
  calves,
  abs,
  stamina
};




/* =========================
   GET HTML ELEMENTS
========================= */
const targetName = document.getElementById("targetName");
const questContainer = document.querySelector(".quest");


/* =========================
   GET TARGET TEXT
========================= */
const currentTarget = targetName.textContent.toLowerCase();


/* =========================
   GET ARRAY FROM QUESTS
========================= */
const selectedQuest = quests[currentTarget];


/* =========================
   DISPLAY EXERCISES
========================= */
/* =========================
   XP SYSTEM
========================= */
let totalXP = parseInt(localStorage.getItem("totalXP")) || 0;
const XP_PER_LEVEL = 500; // change this to whatever you want

function getLevel(xp) {
    return Math.floor(xp / XP_PER_LEVEL) + 1;
}


/*===========
calling the daily reset
==========*/

CheckDailyReset();

/* =========================
   DISPLAY EXERCISES
========================= */
selectedQuest.forEach((exercise, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.id = `exercise-${index}`;

    const doneKey = `done_${currentTarget}_${index}`;
    const alreadyDone = localStorage.getItem(doneKey) === "true";

    card.innerHTML = `
        <h3>${exercise.name}</h3>
        <p>Type: ${exercise.type}</p>
        <p>XP: ${exercise.xp}</p>
        <p>Sets: ${exercise.sets ?? "N/A"}</p>
        <p>Reps: ${exercise.reps ?? "N/A"}</p>
        <button class="done-btn ${alreadyDone ? "completed" : ""}" 
                onclick="markDone(${index}, ${exercise.xp}, '${doneKey}')"
                ${alreadyDone ? "disabled" : ""}>
            ${alreadyDone ? "✔ Completed" : "✔ Done"}
        </button>
    `;

    questContainer.appendChild(card);
});

function markDone(index, xp, doneKey) {
    // Prevent double-counting
    if (localStorage.getItem(doneKey) === "true") return;

    // Save this exercise as done
    localStorage.setItem(doneKey, "true");

    // Add XP
    totalXP += xp;
    localStorage.setItem("totalXP", totalXP);

    // Update the button
    const card = document.getElementById(`exercise-${index}`);
    const btn = card.querySelector(".done-btn");
    btn.textContent = "✔ Completed";
    btn.classList.add("completed");
    btn.disabled = true;

    // Flash XP gained
    const flash = document.createElement("p");
    flash.textContent = `+${xp} XP!`;
    flash.style.color = "#00e5ff";
    flash.style.fontWeight = "bold";
    flash.style.animation = "fadeOut 2s forwards";
    card.appendChild(flash);
    setTimeout(() => flash.remove(), 2000);

    console.log(`Total XP: ${totalXP} | Level: ${getLevel(totalXP)}`);
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}


//=================
//  Daily reet check
//================


function CheckDailyReset(){
   let lastReset = localStorage.getItem("lastReset");
   let today = new Date().toDateString();

   if(lastReset != today){
        // Collect keys first, then remove (removing while looping shifts indexes)
        const keysToRemove = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key.startsWith("done_")) {
                keysToRemove.push(key);
            }
        }

        keysToRemove.forEach(key => localStorage.removeItem(key));

        localStorage.setItem("lastReset", today);
   }
}