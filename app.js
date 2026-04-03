// تحميل المنيو
fetch("/menu")
.then(res=>res.json())
.then(menu=>{
 let div=document.getElementById("menu");

 menu.forEach(item=>{
   div.innerHTML += `
   <div class="card">
     <h3>${item.name}</h3>
     <p>${item.price}</p>
     <input type="number" id="${item.name}" value="0">
   </div>
   `;
 });
});

function sendOrder(){
 let items=[];
 let total=0;

 fetch("/menu")
 .then(res=>res.json())
 .then(menu=>{
   menu.forEach(item=>{
     let qty=document.getElementById(item.name).value;
     if(qty>0){
       items.push({name:item.name,qty:qty});
       total+=item.price*qty;
     }
   });

   fetch("/send-order",{
     method:"POST",
     headers:{"Content-Type":"application/json"},
     body:JSON.stringify({
       id:Date.now(),
       table:document.getElementById("table").value,
       items:items,
       total:total
     })
   });

   document.getElementById("total").textContent=total;
   alert("تم إرسال الطلب");
 });
}