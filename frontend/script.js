// alert("Hello from JS!");
var users = [
    {
        "name":"John Doe",
        "gender":"male",
        "image":"john.png"
    }, 
    {
        "name":"Jane Doe",
        "gender":"Female",
        "image":"jane.png"
    }
];
var id = 0;
function toggleUser(){
    id = 1 - id;
    var un = document.getElementById("user-name");
    var ug = document.getElementById("user-gender");
    var ui = document.getElementById("user-img");
    un.innerHTML = users[id].name;
    ug.innerHTML = users[id].gender;
    ui.src = users[id].image;
}
function randomUser(){
    fetch("https://randomuser.me/api/").then(function(res){
        return res.json();
    }).then(function(data){
        var un = document.getElementById("user-name");
        var ug = document.getElementById("user-gender");
        var ui = document.getElementById("user-img");
        un.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
        ug.innerHTML = data.results[0].gender;
        ui.src = data.results[0].picture.large;
    }).catch(function(err){
        console.log("Error occurred while fetching data from API: " + err);
    });
}
