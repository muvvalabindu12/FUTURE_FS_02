const form = document.getElementById("clientForm");
const table = document.getElementById("clientTable");
const search = document.getElementById("search");
let clients =
JSON.parse(localStorage.getItem("clients")) || [];

renderClients();
form.addEventListener("submit",e=>{

e.preventDefault();
const client={
id:Date.now(),
name:document.getElementById("name").value,
email:document.getElementById("email").value,
phone:document.getElementById("phone").value,
company:document.getElementById("company").value,
status:document.getElementById("status").value
};
clients.push(client);

saveClients();
renderClients();
form.reset();
});
function saveClients(){
localStorage.setItem(
"clients",
JSON.stringify(clients)
);
}
function badge(status){
if(status==="New") return "new";
if(status==="Contacted") return "contacted";
return "converted";
}
function renderClients(){
table.innerHTML="";

const keyword=
search.value.toLowerCase();

const filtered=
clients.filter(client=>

client.name.toLowerCase().includes(keyword) ||
client.email.toLowerCase().includes(keyword) ||
client.company.toLowerCase().includes(keyword)
);
filtered.forEach(client=>{
table.innerHTML+=`
<tr>
<td>${client.name}</td>
<td>${client.email}</td>
<td>${client.phone}</td>
<td>${client.company}</td>
<td>
<span class="status ${badge(client.status)}">
${client.status}
</span>
</td>
<td>
<button
class="edit-btn"
onclick="editClient(${client.id})">
Edit
</button>
<button
class="delete-btn"
onclick="deleteClient(${client.id})">
Delete
</button>
</td>

</tr>
`;
});
}
function deleteClient(id){
clients=
clients.filter(
client=>client.id!==id
);
saveClients();
renderClients();
}
search.addEventListener(
"keyup",
renderClients
);
function editClient(id){

const client = clients.find(
c => c.id === id
);
document.getElementById("name").value =
client.name;
document.getElementById("email").value =
client.email;
document.getElementById("phone").value =
client.phone;
document.getElementById("company").value =
client.company;
document.getElementById("status").value =
client.status;
clients = clients.filter(
c => c.id !== id
);
saveClients();
renderClients();
}