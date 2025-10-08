const tableBody=document.querySelector('#orderTable tbody');
const modal=document.getElementById('modal');
const addBtn=document.getElementById('addBtn');
const cancelBtn=document.getElementById('cancelBtn');
const form=document.getElementById('orderForm');
const search=document.getElementById('search');
const filter=document.getElementById('filter');

let orders=JSON.parse(localStorage.getItem('orders')||'[]');

function save(){localStorage.setItem('orders',JSON.stringify(orders));}
function render(){
  tableBody.innerHTML='';
  const query=search.value.toLowerCase();
  const statusFilter=filter.value;
  orders.filter(o=>{
    const matchQuery=o.client.toLowerCase().includes(query)||o.product.toLowerCase().includes(query);
    const matchStatus=statusFilter==='all'||o.status===statusFilter;
    return matchQuery&&matchStatus;
  }).forEach(o=>{
    const tr=document.createElement('tr');
    tr.innerHTML=`<td>${o.id}</td><td>${o.client}</td><td>${o.product}</td><td>${o.amount}</td><td>${o.status}</td>
      <td class='actions'><button class='btn primary' onclick='editOrder(${o.id})'>✏️</button>
      <button class='btn' onclick='deleteOrder(${o.id})'>🗑️</button></td>`;
    tableBody.appendChild(tr);
  });
}
function openModal(edit=false){
  modal.classList.remove('hidden');
  document.getElementById('modalTitle').textContent=edit?'Редактировать заказ':'Новый заказ';
}
function closeModal(){modal.classList.add('hidden');form.reset();}
addBtn.onclick=()=>{document.getElementById('orderId').value='';openModal(false);};
cancelBtn.onclick=closeModal;

form.onsubmit=e=>{
  e.preventDefault();
  const id=document.getElementById('orderId').value;
  const client=document.getElementById('client').value.trim();
  const product=document.getElementById('product').value.trim();
  const amount=Number(document.getElementById('amount').value);
  const status=document.getElementById('status').value;
  if(id){
    const i=orders.findIndex(x=>x.id==id);
    orders[i]={id:+id,client,product,amount,status};
  }else{
    const newId=orders.length?Math.max(...orders.map(o=>o.id))+1:1;
    orders.push({id:newId,client,product,amount,status});
  }
  save();render();closeModal();
};
function editOrder(id){
  const o=orders.find(x=>x.id==id);
  document.getElementById('orderId').value=o.id;
  document.getElementById('client').value=o.client;
  document.getElementById('product').value=o.product;
  document.getElementById('amount').value=o.amount;
  document.getElementById('status').value=o.status;
  openModal(true);
}
function deleteOrder(id){
  if(confirm('Удалить заказ?')){
    orders=orders.filter(o=>o.id!=id);
    save();render();
  }
}
search.oninput=render;
filter.onchange=render;
render();