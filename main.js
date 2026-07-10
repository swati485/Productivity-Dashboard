function openFeature() {
    var allElems = document.querySelectorAll(".elem");
    var fullElemPage = document.querySelectorAll(".fullElem");
    var fullElemPageBack = document.querySelectorAll(".fullElem .back");
    
     // Restore the page that was open before refresh
    const currentPage = localStorage.getItem("currentPage");
    if (currentPage !== null) {
        fullElemPage[currentPage].style.display = "block";
    }
    
    //open page
    allElems.forEach(function (elem) {
        elem.addEventListener("click", function () {

            // Hide all pages first
            fullElemPage.forEach(function (page) {
                page.style.display = "none";
            });

            // Show selected page
            fullElemPage[elem.id].style.display = "block";

            // If Motivation page is opened, fetch a new quote
            if (elem.id === "2") {
                fetchQuote();
            }

            // Save current page
            localStorage.setItem("currentPage", elem.id);
        });

    });


    //close page
    fullElemPageBack.forEach(function (back) {
        back.addEventListener('click', function () {
            fullElemPage[back.id].style.display = 'none';
            
            // Remove saved page
            localStorage.removeItem("currentPage");
       
        });
    });
}

openFeature();

function todoList() {

    var currentTask = []
    if (localStorage.getItem('currentTask')) {
        currentTask = JSON.parse(localStorage.getItem('currentTask'))
    }
    else {
        console.log('Task list is empty');
    }


    function renderTask() {

        var allTask = document.querySelector('.allTask');

        let sum = ''

        currentTask.forEach(function (elem, idx) {
            sum = sum + `<div class="task">
                <h5>${elem.task} <span class=${elem.imp}>imp</span> </h5>
                <button id=${idx}>Mark as Completed</button>
                </div>`

        })

        allTask.innerHTML = sum;

        localStorage.setItem('currentTask', JSON.stringify(currentTask))

        document.querySelectorAll('.task button').forEach(function (btn) {
            btn.addEventListener('click', function () {
                currentTask.splice(btn.id, 1)
                renderTask()
            })
        })
    }

    renderTask();

    let form = document.querySelector('.addTask form');
    let taskInput = document.querySelector('.addTask form #task-input');
    let taskDetailsInput = document.querySelector('.addTask form textarea');
    let taskCheckbox = document.querySelector('.addTask form #check');

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        currentTask.push(
            {
                task: taskInput.value,
                details: taskDetailsInput.value,
                imp: taskCheckbox.checked
            }
        )

        renderTask()

        taskCheckbox.checked = false;
        taskInput.value = '';
        taskDetailsInput.value = '';
    })


}

todoList() 

function dailyPlanner(){
    var dayPlanner=document.querySelector('.day-planner')

    var dayPlanData=JSON.parse(localStorage.getItem('dayPlanData'))||{}

    var hours = Array.from({ length: 18 }, (_, idx) => `${6 + idx}:00-${7 + idx}:00`)

    var wholeDaySum = ''
    hours.forEach(function (elem,idx) {
        var savedData = dayPlanData[idx] || ''
        wholeDaySum = wholeDaySum + ` <div class="day-planner-time">
                    <p>${elem}</p>
                    <input id=${idx} type="text" placeholder="..." value=${savedData}>
                    </div>`

    })
    
    dayPlanner.innerHTML = wholeDaySum

    var dayPlannerInput=document.querySelectorAll('.day-planner input')

    dayPlannerInput.forEach(function(elem){
        elem.addEventListener('input',function(){
            dayPlanData[elem.id] = elem.value
            localStorage.setItem('dayPlanData',JSON.stringify(dayPlanData))


        })

    })
}

dailyPlanner()


function motivationalQuoteContent(){
    const motivationQuote = document.querySelector(".motivation-2 h1");
    const motivationAuthor = document.querySelector(".motivation-3 h2");

    async function fetchQuote() {
        try {
            const response = await fetch("https://dummyjson.com/quotes/random");

            if (!response.ok) {
                throw new Error("Failed to fetch quote");
            }

            const data = await response.json();

            motivationQuote.innerHTML = data.quote;
            motivationAuthor.innerHTML = `&mdash; ${data.author}`;

        } catch (error) {
            console.error(error);

            motivationQuote.innerHTML = "Unable to load quote.";
            motivationAuthor.innerHTML = "";
        }
    }

    fetchQuote();
}

motivationalQuoteContent()


let timer = document.querySelector('.pomo-timer h1');

let startBtn = document.querySelector('.pomo-timer .start-timer');
let pauseBtn = document.querySelector('.pomo-timer .pause-timer');
let resetBtn = document.querySelector('.pomo-timer .reset-timer');

let timerInterval = null;
let totalSec = 25 * 60;

// Update timer display
function updateTimer() {
    let min = Math.floor(totalSec / 60);
    let sec = totalSec % 60;

    timer.innerHTML = `${min}:${sec.toString().padStart(2, '0')}`;
}

// Start timer
function startTimer() {

    // Prevent multiple intervals
    if (timerInterval) return;

    timerInterval = setInterval(() => {

        if (totalSec <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            return;
        }

        totalSec--;
        updateTimer();

    }, 1000);
}

// Pause timer
function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

// Reset timer
function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;

    totalSec = 25 * 60;
    updateTimer();
}

// Show initial time
updateTimer();

// Button events
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);