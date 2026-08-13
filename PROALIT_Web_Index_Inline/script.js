const products = [
 {name:'Nachitos',cat:'snacks',desc:'Aperitivo de alta rotación comercial.',label:'SNACKS'},
 {name:'Cheese Crick',cat:'snacks',desc:'Snack crujiente para compartir.',label:'SNACKS'},
 {name:'Pizzetas',cat:'snacks',desc:'Aperitivo con identidad propia.',label:'SNACKS'},
 {name:'Cereales PROALIT',cat:'cereales',desc:'Productos orientados a la alimentación familiar.',label:'CEREALES'},
 {name:'Mermeladas',cat:'mermeladas',desc:'Conservas de frutas procesadas industrialmente.',label:'MERMELADAS'},
 {name:'Salsa de soja',cat:'salsas',desc:'Condimento líquido para diferentes preparaciones.',label:'SALSAS'},
 {name:'Vinagres',cat:'salsas',desc:'Línea de aderezos para acompañar tus comidas.',label:'VINAGRES'},
 {name:'Extracto de limón',cat:'salsas',desc:'Solución ácida embotellada para uso culinario.',label:'EXTRACTOS'},
 {name:'Sazonadores',cat:'sazonadores',desc:'Compuestos para potenciar preparaciones gastronómicas.',label:'SAZONADORES'}
];

function renderProducts(){
 const grid=document.getElementById('products'); if(!grid)return;
 const search=(document.getElementById('search')?.value||'').toLowerCase();
 const cat=document.getElementById('category')?.value||'all';
 const filtered=products.filter(p=>(cat==='all'||p.cat===cat)&&p.name.toLowerCase().includes(search));
 grid.innerHTML=filtered.map(p=>`<article class="product"><div class="product-img">${p.name}</div><div class="product-info"><small>${p.label}</small><h3>${p.name}</h3><p>${p.desc}</p><a class="text-link" href="contacto.html">Consultar producto →</a></div></article>`).join('');
 if(!filtered.length)grid.innerHTML='<p>No encontramos productos con esos criterios.</p>';
}
document.addEventListener('DOMContentLoaded',()=>{
 renderProducts();
 document.getElementById('search')?.addEventListener('input',renderProducts);
 document.getElementById('category')?.addEventListener('change',renderProducts);
 const params=new URLSearchParams(location.search), c=params.get('cat');
 if(c && document.getElementById('category')){document.getElementById('category').value=c;renderProducts();}
});
