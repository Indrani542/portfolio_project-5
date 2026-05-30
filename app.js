
const products=[
{name:'Laptop',price:'₹55,000'},
{name:'Headphones',price:'₹2,500'},
{name:'Smart Watch',price:'₹4,999'},
{name:'Phone',price:'₹25,000'}
];

function router(){
const route=location.hash || '#/';
const app=document.getElementById('app');

if(route==='#/' ){
app.innerHTML=`<h2>Welcome</h2><p>Capstone E-commerce Product Catalog SPA.</p>`;
}
else if(route==='#/products'){
app.innerHTML=`<h2>Products</h2><div class="grid">${
products.map(p=>`<div class="card"><h3>${p.name}</h3><p>${p.price}</p></div>`).join('')
}</div>`;
}
else if(route==='#/about'){
app.innerHTML=`<h2>About</h2><p>Built using modular frontend architecture and client-side routing.</p>`;
}
}
window.addEventListener('hashchange',router);
router();
