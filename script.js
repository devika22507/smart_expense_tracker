
let balance = 0;
let income = 0;
let expense = 0;

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

let btn = document.getElementById("btn");
let list = document.getElementById("list");

btn.addEventListener("click", addTransaction);

function addTransaction(){

let text = document.getElementById("text").value;
let amount = Number(document.getElementById("amount").value);
let type = document.getElementById("type").value;
let category = document.getElementById("category").value;

if(text === "" || amount === 0){
alert("Please enter valid details");
return;
}

let transaction = {text, amount, type, category};

transactions.push(transaction);

localStorage.setItem("transactions", JSON.stringify(transactions));

displayTransactions();

document.getElementById("text").value="";
document.getElementById("amount").value="";
}

function displayTransactions(){

list.innerHTML="";

balance = 0;
income = 0;
expense = 0;

transactions.forEach((t,index)=>{

let li=document.createElement("li");

let sign = t.type==="income" ? "+" : "-";

li.innerHTML = `${t.text} (${t.category}) : ${sign}${t.amount}
<button class="delete">❌</button>`;

li.querySelector(".delete").addEventListener("click",()=>{
transactions.splice(index,1);
localStorage.setItem("transactions", JSON.stringify(transactions));
displayTransactions();
});

list.appendChild(li);

if(t.type==="income"){
income+=t.amount;
}
else{
expense+=t.amount;
}

});

balance = income - expense;

document.getElementById("balance").innerText = balance;
document.getElementById("income").innerText = income;
document.getElementById("expense").innerText = expense;

updateChart();
}

let chart;

function updateChart(){

let ctx=document.getElementById("expenseChart").getContext("2d");

if(chart){
chart.destroy();
}

chart = new Chart(ctx,{
type:'pie',
data:{
labels:['Income','Expense'],
datasets:[{
data:[income,expense]
}]
}
});
}

displayTransactions();

let darkBtn=document.getElementById("darkModeBtn");

darkBtn.addEventListener("click",()=>{
document.body.classList.toggle("dark");
});

