var attempts = 0;
var made = 0;

function addKick() {
    var distance = document.getElementById("fgdistance").value;
    var landmark = document.getElementById("fglandmark").value;
    var result = document.getElementById("fgresult").value;

    if (distance == "" || isNaN(distance) || Number(distance) <= 0) {
        alert("Please enter a valid distance.");
        return;
    }

    var row = document.createElement("tr");

    var cell1 = document.createElement("td");
    cell1.textContent = distance;

    var cell2 = document.createElement("td");
    cell2.textContent = landmark;

    var cell3 = document.createElement("td");
    cell3.textContent = result;

    row.appendChild(cell1);
    row.appendChild(cell2);
    row.appendChild(cell3);

    document.getElementById("fgtable").appendChild(row);

    attempts = attempts + 1;

    if (result == "Made") {
        made = made + 1;
    }

    var percentage = (made / attempts * 100).toFixed(1);

    document.getElementById("fgstats").textContent =
        "Attempts: " + attempts + " | Made: " + made +
        " | Percentage: " + percentage + "%";
}
var kickoffs = 0;

function addKickoff() {
    var distance = document.getElementById("kodistance").value;
    var direction = document.getElementById("kodirection").value;
    var hangtime = document.getElementById("kohangtime").value;
    var touchback = document.getElementById("kotouchback").value;

    var row = document.createElement("tr");

    var cell1 = document.createElement("td");
    cell1.textContent = distance;

    var cell2 = document.createElement("td");
    cell2.textContent = direction;

    var cell3 = document.createElement("td");
    cell3.textContent = hangtime;

    var cell4 = document.createElement("td");
    cell4.textContent = touchback;

    row.appendChild(cell1);
    row.appendChild(cell2);
    row.appendChild(cell3);
    row.appendChild(cell4);

    document.getElementById("kotable").appendChild(row);

    kickoffs = kickoffs + 1;

    document.getElementById("kostats").textContent =
        "Total Kickoffs: " + kickoffs;
}
var punts = 0;

function addPunt() {
    var distance = document.getElementById("puntdistance").value;
    var direction = document.getElementById("puntdirection").value;
    var hangtime = document.getElementById("punthangtime").value;
    var landmark = document.getElementById("puntlandmark").value;

    var row = document.createElement("tr");

    var cell1 = document.createElement("td");
    cell1.textContent = distance;

    var cell2 = document.createElement("td");
    cell2.textContent = direction;

    var cell3 = document.createElement("td");
    cell3.textContent = hangtime;

    var cell4 = document.createElement("td");
    cell4.textContent = landmark;

    row.appendChild(cell1);
    row.appendChild(cell2);
    row.appendChild(cell3);
    row.appendChild(cell4);

    document.getElementById("punttable").appendChild(row);

    punts = punts + 1;

    document.getElementById("puntstats").textContent =
        "Total Punts: " + punts;
}
function addFGSnap() {
    var location = document.getElementById("fglocation").value;
    var laces = document.getElementById("fglaces").value;
    var snaptime = document.getElementById("fgsnaptime").value;
    var operation = document.getElementById("fgoperation").value;

    var row = document.createElement("tr");

    var cell1 = document.createElement("td");
    cell1.textContent = location;

    var cell2 = document.createElement("td");
    cell2.textContent = laces;

    var cell3 = document.createElement("td");
    cell3.textContent = snaptime;

    var cell4 = document.createElement("td");
    cell4.textContent = operation;

    row.appendChild(cell1);
    row.appendChild(cell2);
    row.appendChild(cell3);
    row.appendChild(cell4);

    document.getElementById("fgsnaptable").appendChild(row);
}

function addPuntSnap() {
    var location = document.getElementById("puntlocation").value;
    var snaptime = document.getElementById("puntsnaptime").value;
    var result = document.getElementById("puntsnapresult").value;

    var row = document.createElement("tr");

    var cell1 = document.createElement("td");
    cell1.textContent = location;

    var cell2 = document.createElement("td");
    cell2.textContent = snaptime;

    var cell3 = document.createElement("td");
    cell3.textContent = result;

    row.appendChild(cell1);
    row.appendChild(cell2);
    row.appendChild(cell3);

    document.getElementById("puntsnaptable").appendChild(row);
}
function setGame() {
    var opponent = document.getElementById("opponent").value;
    var date = document.getElementById("gamedate").value;
    var location = document.getElementById("gamelocation").value;

    document.getElementById("gameinfo").textContent =
        "Opponent: " + opponent + " | Date: " + date +
        " | Location: " + location;
} 
function addKickReturn() {
    var number = document.getElementById("krnumber").value;
    var yards = document.getElementById("kryards").value;
    var direction = document.getElementById("krdirection").value;
    var scheme = document.getElementById("krscheme").value;
    var notes = document.getElementById("krnotes").value;

    var row = document.createElement("tr");

    var cell1 = document.createElement("td");
    cell1.textContent = number;

    var cell2 = document.createElement("td");
    cell2.textContent = yards;

    var cell3 = document.createElement("td");
    cell3.textContent = direction;

    var cell4 = document.createElement("td");
    cell4.textContent = scheme;

    var cell5 = document.createElement("td");
    cell5.textContent = notes;

    row.appendChild(cell1);
    row.appendChild(cell2);
    row.appendChild(cell3);
    row.appendChild(cell4);
    row.appendChild(cell5);

    document.getElementById("krtable").appendChild(row);
}

function addPuntReturn() {
    var number = document.getElementById("prnumber").value;
    var yards = document.getElementById("pryards").value;
    var direction = document.getElementById("prdirection").value;
    var result = document.getElementById("prresult").value;
    var notes = document.getElementById("prnotes").value;

    var row = document.createElement("tr");

    var cell1 = document.createElement("td");
    cell1.textContent = number;

    var cell2 = document.createElement("td");
    cell2.textContent = yards;

    var cell3 = document.createElement("td");
    cell3.textContent = direction;

    var cell4 = document.createElement("td");
    cell4.textContent = result;

    var cell5 = document.createElement("td");
    cell5.textContent = notes;

    row.appendChild(cell1);
    row.appendChild(cell2);
    row.appendChild(cell3);
    row.appendChild(cell4);
    row.appendChild(cell5);

    document.getElementById("prtable").appendChild(row);
}