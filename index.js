var skillArray = [];

function processSkill(input, callback){
 var skillExists = false;
 for (var i = 0; i < skillArray.length; i++){
    if (skillArray[i].toLowerCase() === input.toLowerCase()) {
        skillExists = true;
    }
}
}

if (input === "") {
alert("Please enter a skill.");
}
else if (skillExists) {
    alert("This skill has already been added.");
}
else {
    callback(input);
}

$("#addSkill").click(function() {
    var inputVal = $("#skillInput").val().trim();

    processSkill(inputVal, function(skill)) {
        skillArray.push(skill);
        addSkillToList(skill);
        $("#skillInput").val("");
    }
}

function addSkillToList(skill) {
    var listItem = $("<li></li>").text(skill).hide();

    listItem.html(
        '<span class="skill">' + skill + '</span> ' +
        '<button class="edit">Edit</button>' +
        '<button class="delete">Delete</button>
    );

    $("#userSkillsList").append(listItem);
    listItem.slideDown(400);
})

$("#userSkillsList").on("click", ".edit", function(){
    var listItem = $(this).parent();

    var name = listItem.find(".skill");
    var oldSkill = name.text().trim();

    var newSkill = prompt("Edit skill.")

    if (newSkill && newSkill.trim(), function(skill) {
        var index = skillArray.indexOf(oldSkill);
        if (index > -1) {
            skillArray[index] = skill;
        }
        name.text(skill);
    })
}

var navArray = [
    {text: "Introduction", target: "#secIntro" },
    {text: "Skillset", target: "#secSkill"},
    {text: "Experience", target: "#secExp"},
    {text: "Projects", target: "#secProj"}
];

var navIdArray = ["#intro", "#skillset", "#experience", "#projects"];

for(var i = 0; i < navArray.length; i++) {
    $(navArray[i] + " a").text(navArray[i].text);
    $(navIdArray[i] + " a").attr("href", navArray[i].target);
}

$(".nav a").on("click", function(event) {
    if (this.has !== "") {
        event.preventDefault();
    }
    var targetSec = $(this.hash);

    $("html, body").animate({
        scrollTop: targetSec.offset().top - 140
    }, 800);
});

$("#skillInput").keydown(function(event) {
    if (event.which === 13) {
            event.preventDefault();
    }    
    var inputVal = $("#skillInput").val().trim();

    processSkill(inputVal, function(skill) {
        skillArray.push(skill);
        addSkillToList(skill);
        $("#skillInput").val("");
    });
    else if (event.which === 27) {
        $(this).val("");
    }
});

$("#skillSearch").on("input", function() {
    var searchTerm = $(this).val().toLowerCase();
    if (skillText.includes(searchTerm) {
        $(this).show();
    } else {
        $(this).hide();
    }
});
