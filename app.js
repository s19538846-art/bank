const account = [
  { name: "Алина", balance: 1200 },
  { name: "Марк", balance: 800 },
  { name: "Илья", balance: 450 },
];

const selectUser = document.querySelector("#opClientSelect");
const newName = document.querySelector("#newName");
const newBalance = document.querySelector("#newBalance");
const createClientForm = document.querySelector("#createClientForm");
const createClientBtn = document.querySelector("#createClientBtn");


function loadUser() {
  selectUser.innerHTML = "";
  account.forEach(item => {
  let option = document.createElement('option'); 
  option.value = item.name; 
  option.textContent = `${item.name}`; 
  selectUser.appendChild(option); 
});
}



const depositBtn = document.querySelector("#btnDeposit");
const amountInput = document.querySelector("#opAmount");

if(depositBtn) {
  depositBtn.addEventListener("click", () => {
    const name = selectUser.value; 
    const amount = Number(amountInput.value);
    if(amount <= 0) return alert('Введите сумму');
    const user = account.find(u => u.name === name);
    if (!user) return alert("Пользователь не найден");
    user.balance += amount;
    amountInput.value = "";
    console.log(account);
  })
}

const withdrawBtn = document.querySelector("#btnWithdraw");
if(withdrawBtn) {
  withdrawBtn.addEventListener("click", () => {
    const name = selectUser.value; 
    const amount = Number(amountInput.value);
    if(amount <= 0) return alert('Введите сумму');
    const user = account.find(u => u.name === name);
    if(amount > user.balance) return alert('Недостаточно средств');
    user.balance -= amount;
    amountInput.value = '';
    console.log(account);
  })
}


createClientForm.addEventListener("submit", (e) => {
  e.preventDefault();
  addClient();
});

function addClient() {
  const name = newName.value;
  const balance = Number(newBalance.value);
  
  if (name != "") {
    account.push({ name, balance });
  }
  newName.value = "";
  newBalance.value = ""
  console.log(account)
  loadUser();
}

loadUser();
 
const userSelect = document.querySelector("#deleteSelect");
const btnDelete = document.querySelector("#btnDelete");
 
function deleteUser() {
  userSelect.innerHTML = "";
  account.forEach(item => {
  let option = document.createElement('option'); 
  option.value = item.name; 
  option.textContent = `${item.name}`; 
  userSelect.appendChild(option); 
});
}
btnDelete.addEventListener("click", () => { 
  const name = userSelect.value;               
  const index = account.filter(u => u.name === name);

  if (index === -1) return alert("Пользователь не найден");

  account.splice(index, 1);                   
  deleteUser();                           
  loadUser();                                  
  console.log(account);
})

deleteUser() 