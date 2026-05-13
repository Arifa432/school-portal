// home page
let studentList = [];
let enroll = document.getElementById("enrollButton");

if(enroll){
    enroll.addEventListener("click", function(){
        const studentName = document.getElementById("name");
        const studentAge = document.getElementById("age");
        const studentLevel = document.getElementById("gradeLevel");
        const messageBox = document.getElementById("message");

        const name = studentName.value;
        const age = studentAge.value;
        const grade = studentLevel.value;
        
        if(name === "" || age === "" || grade === ""){
            alert("This field is empty.");
        }
        else {
            const studentData = {
                StudentName : name,
                StudentAge : age,
                StudentGradeLevel : grade,
            };
            studentList.push(studentData);
            messageBox.innerHTML = "Welcome to our school.";
            console.log(studentList);

            studentName.value = "";
            studentAge.value = "";
            studentLevel.value = "";
        }
    });
}

// profile page
const infoDisplay = document.getElementById('contact-info');
const btnEmail = document.getElementById('showEmail');
const btnPhone = document.getElementById('showPhone');
const btnHide = document.getElementById('hideContact');

if(btnEmail && infoDisplay) {
    btnEmail.addEventListener('click', () => {
        infoDisplay.innerHTML = "<strong>Email:</strong> saraahmadi@gmail.com";
    });
}

if(btnPhone && infoDisplay) {
    btnPhone.addEventListener('click', () => {
        infoDisplay.innerHTML = "<strong>Phone:</strong> +93 78 429 900";
    });
}

if(btnHide && infoDisplay) {
    btnHide.addEventListener('click', () => {
        infoDisplay.textContent = "Contact info hidden.";
    });
}

const statusText = document.getElementById('currentStatus');
const statusInput = document.getElementById('new-status-input');
const updateBtn = document.getElementById('update-status-btn');

if(updateBtn && statusText && statusInput) {
    updateBtn.addEventListener('click', () => {
        const newValue = statusInput.value;
        if (newValue.trim() !== "") {
            statusText.textContent = newValue;
            statusInput.value = "";
        } else {
            alert("Please Enter a Status!");
        }
    });
}

// course page
let courses = [
    {
        name : "HTML",
        instructor : "Ahmadi",
        grade : "10",
        description : "Learn all about HTML tags.",
        image : "photos/html.jpg"
    },
    {
        name : "CSS",
        instructor : "Ramazani",
        grade : "11",
        description : "Learn all about CSS Style.",
        image : "photos/css.jpg"
    },
    {
        name : "Javascript",
        instructor : "Noori",
        grade : "12",
        description : "Learn all about Javascript logic.",
        image : "photos/js.png"
    }
];

function displayCourses() {
    const container = document.getElementById("courseContainer");
    if(!container) return; 
    container.innerHTML = "";
    courses.forEach(course => {
        container.innerHTML += `
        <div class="courseCard">
            <img src="${course.image}" alt="${course.name}">
            <h3>${course.name}</h3>
            <p>Instructor: ${course.instructor}</p>
            <p>Grade: ${course.grade}</p>
            <button class="viewBtn" data-desc="${course.description}">View Details</button>
        </div>
        `;
    });
}

document.addEventListener("click", function(event) {
    if(event.target.classList.contains("viewBtn")){
        const description = event.target.dataset.desc;
        const detailPanel = document.getElementById("courseDetails");
        const detailText = document.getElementById("detailsText");

        if(detailText && detailPanel) {
            detailText.textContent = description;
            detailPanel.style.display = "block";
        }
    }
});

const addForm = document.getElementById("addCourseForm");
if(addForm){
    addForm.addEventListener("submit", function(e) {
        e.preventDefault();
        
        const newCourse = {
            name : document.getElementById("newCourseName").value,
            instructor : document.getElementById("newInstructor").value,
            grade: document.getElementById("newGrade").value,
            description : document.getElementById("newDesc").value,
            image : "photos/images.jpg"
        };

        courses.push(newCourse);
        displayCourses();
        addForm.reset(); 
    });
}

document.addEventListener("DOMContentLoaded", displayCourses);

//contact page


let contact_form = document.querySelector("#validationForm");

if(contact_form) {
    contact_form.addEventListener("submit", function(e){
        e.preventDefault();

        const name = document.getElementById("contactName").value;
        const email = document.getElementById("contactEmail").value;
        const message = document.getElementById("contactMessage").value;
        const feedback = document.getElementById("formMessage");

        if(!email.includes("@")){
            feedback.textContent = "You must include the @.";
            feedback.style.color= "red";
        }else if(message.length < 10){
            feedback.textContent = "Your message is too short.";
            feedback.style.color ="red";
        }else {
            feedback.textContent = "Your message has been sent.";
            feedback.style.color = "green";

            contact_form.reset();
        }
    });
}
