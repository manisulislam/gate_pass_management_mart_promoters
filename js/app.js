function createPass() {

let name = document.getElementById("name").value;
let purpose = document.getElementById("purpose").value;
let custom = document.getElementById("customTime").value;

let time = 0;

if (purpose == "Tea Break") time = 15;
if (purpose == "Namaz") time = 20;
if (purpose == "Lunch") time = 45;
if (purpose == "Emergency") time = custom;

let data = JSON.parse(localStorage.getItem("passes")) || [];

data.push({
    name: name,
    purpose: purpose,
    allowed: Number(time),
    status: "Pending",
    out: null,
    in: null,
    late: 0
});

localStorage.setItem("passes", JSON.stringify(data));

alert("Pass Created Successfully");
}



function loadSecurity() {

let data = JSON.parse(localStorage.getItem("passes")) || [];
let html = "";

data.forEach((item, index) => {

if (item.status != "Completed") {

let bgColor = "#f8fafc";

if (item.status == "Out") {
    bgColor = "#fee2e2";
}

html += `
<div class="card" style="background:${bgColor};padding:20px;border-radius:15px;margin-bottom:15px;">
<h3>${item.name}</h3>
<p>Purpose: ${item.purpose}</p>
<p>Allowed Time: ${item.allowed} Minutes</p>
<p>Status: ${item.status}</p>

<button onclick="gateOut(${index})">Gate Out</button>
<button onclick="gateIn(${index})">Gate In</button>
</div>
`;

}

});

document.getElementById("list").innerHTML = html;
}




function gateOut(i) {

let data = JSON.parse(localStorage.getItem("passes")) || [];

data[i].out = new Date().getTime();
data[i].status = "Out";

localStorage.setItem("passes", JSON.stringify(data));

alert("Gate Out Successfully");

loadSecurity();
}



function gateIn(i) {

let data = JSON.parse(localStorage.getItem("passes")) || [];

/* Gate In Time */
data[i].in = new Date().getTime();

/* Total Used Minutes */
let used = (data[i].in - data[i].out) / 1000 / 60;

/* Round Minutes */
used = Math.floor(used);

/* Late Calculation */
if (used > data[i].allowed) {
    data[i].late = used - data[i].allowed;
} else {
    data[i].late = 0;
}

/* Save Used Time Also */
data[i].used = used;

/* Complete Status */
data[i].status = "Completed";

localStorage.setItem("passes", JSON.stringify(data));

alert("Gate In Successfully");

loadSecurity();
}




function loadReport() {

let data = JSON.parse(localStorage.getItem("passes")) || [];
let html = "";

data.forEach(item => {

if (item.late > 0) {

html += `
<div class="card" style="padding:20px;background:#fff1f2;border-left:6px solid red;margin-bottom:15px;border-radius:10px;">
<h3>${item.name}</h3>
<p>Purpose: ${item.purpose}</p>
<p>Allowed Time: ${item.allowed} Minutes</p>
<p>Used Time: ${item.used} Minutes</p>
<p><b>Late By: ${item.late} Minutes</b></p>
</div>
`;

}

});

if (html == "") {
html = "<h3>No Late Employee Found</h3>";
}

document.getElementById("report").innerHTML = html;
}