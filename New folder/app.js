let names = document.getElementById("name");
let rollno = document.getElementById("rollno");
let age = document.getElementById("age");

let editId = null;

let studentdata = JSON.parse(localStorage.getItem("studentdata")) || [];

function addstudent() {

    let studentName = names.value.trim();
    let studentRollno = rollno.value.trim();
    let studentAge = age.value.trim();

    if (studentName === "" || studentRollno === "" || studentAge === "") {
        alert("Please fill all fields");
        return;
    }

    if (editId == null) {

        let studentobject = {
            id: Date.now(),
            studentName,
            studentRollno,
            studentAge
        };

        studentdata.push(studentobject);

    } else {

        studentdata = studentdata.map(student => {

            if (student.id == editId) {
                return {
                    ...student,
                    studentName,
                    studentRollno,
                    studentAge
                };
            }

            return student;
        });

        editId = null;
        document.getElementById("btn").innerText = "Add Student";
    }

    localStorage.setItem("studentdata", JSON.stringify(studentdata));

    names.value = "";
    rollno.value = "";
    age.value = "";

    displaystudent();
}

function displaystudent() {

    let container = document.getElementById("container");

    container.innerHTML = "";

    studentdata.forEach((data) => {

        container.innerHTML += `
        <div class="card">
            <h3>${data.studentName}</h3>

            <p><b>ID :</b> ${data.id}</p>
            <p><b>Roll No :</b> ${data.studentRollno}</p>
            <p><b>Age :</b> ${data.studentAge}</p>

            <button class="edit" onclick="Editstudent(${data.id})">Edit</button>

            <button class="delete" onclick="Dltstudent(${data.id})">Delete</button>

        </div>
        `;
    });

}

function Editstudent(id) {

    let student = studentdata.find((item) => item.id == id);

    names.value = student.studentName;
    rollno.value = student.studentRollno;
    age.value = student.studentAge;

    editId = id;

    document.getElementById("btn").innerText = "Update Student";

}

function Dltstudent(id) {

    if (confirm("Delete this student?")) {

        studentdata = studentdata.filter((item) => item.id != id);

        localStorage.setItem("studentdata", JSON.stringify(studentdata));

        displaystudent();

    }

}

displaystudent();