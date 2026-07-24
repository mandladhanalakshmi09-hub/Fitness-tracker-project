let activities = JSON.parse(localStorage.getItem("activities")) || [];

displayActivities();

function addActivity(){

    let exercise = document.getElementById("exercise").value;
    let duration = document.getElementById("duration").value;
    let calories = document.getElementById("calories").value;

    if(exercise=="" || duration=="" || calories==""){
        alert("Fill all fields");
        return;
    }

    activities.push({
        exercise,
        duration:Number(duration),
        calories:Number(calories)
    });

    saveData();

    document.getElementById("exercise").value="";
    document.getElementById("duration").value="";
    document.getElementById("calories").value="";

    displayActivities();
}

function displayActivities(){

    let list=document.getElementById("activityList");
    list.innerHTML="";

    let totalMinutes=0;
    let totalCalories=0;

    activities.forEach((item,index)=>{

        totalMinutes += item.duration;
        totalCalories += item.calories;

        let li=document.createElement("li");

        li.innerHTML=`
        <b>${item.exercise}</b><br>
        Duration : ${item.duration} Minutes<br>
        Calories : ${item.calories}

        <button class="deleteBtn"
        onclick="deleteActivity(${index})">
        Delete
        </button>
        `;

        list.appendChild(li);

    });

    document.getElementById("workouts").innerText=activities.length;
    document.getElementById("minutes").innerText=totalMinutes;
    document.getElementById("totalCalories").innerText=totalCalories;
}

function deleteActivity(index){

    activities.splice(index,1);

    saveData();

    displayActivities();
}

function saveData(){
    localStorage.setItem("activities",JSON.stringify(activities));
}