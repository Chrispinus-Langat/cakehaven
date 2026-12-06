const PHONE='254714678768';
const cakes=[
 {img:'hero-strawberry-cake',name:'Strawberry Chocolate Drip',tag:'celebration',desc:'Rich chocolate, glossy ganache and fresh strawberries for a centrepiece cake.'},
 {img:'pink-celebration-cake',name:'Pink Celebration Cake',tag:'celebration',desc:'Soft layers, elegant frosting and a finish that feels made for your person.'},
 {img:'cupcake-box',name:'Celebration Cupcake Box',tag:'small',desc:'A thoughtful mix of cupcakes, perfect for gifting, sharing or treating yourself.'},
 {img:'berry-cream-cake',name:'Berry Cream Cake',tag:'celebration',desc:'Light cream, berry notes and a pretty finish for intimate celebrations.'},
 {img:'chocolate-strawberry-cake',name:'Chocolate Berry Cake',tag:'celebration',desc:'A generous chocolate cake finished with berries and a little drama.'},
 {img:'assorted-treats',name:'Assorted Sweet Box',tag:'small',desc:'A colourful box of small treats for thank-yous, milestones and sweet surprises.'}
];
const grid=document.querySelector('#cake-grid');
function render(filter='all'){
 grid.innerHTML=cakes.filter(c=>filter==='all'||c.tag===filter).map(c=>`<article class="cake-card"><img src="images/${c.img}.jpg" alt="${c.name}" loading="lazy"><div class="cake-info"><h3>${c.name}</h3><p>${c.desc}</p><button class="cake-link" data-cake="${c.name}">Order this style <span>↗</span></button></div></article>`).join('');
}
render();
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')});btn.classList.add('active');btn.setAttribute('aria-pressed','true');render(btn.dataset.filter)}));
grid.addEventListener('click',e=>{const btn=e.target.closest('[data-cake]');if(!btn)return;document.querySelector('#notes').value=`I’m interested in the ${btn.dataset.cake}. `;document.querySelector('#order').scrollIntoView({behavior:'smooth'});document.querySelector('#name').focus({preventScroll:true})});
const date=document.querySelector('#date');date.min=new Date().toISOString().split('T')[0];
document.querySelector('#order-form').addEventListener('submit',e=>{e.preventDefault();const val=id=>document.querySelector(`#${id}`).value.trim();const error=document.querySelector('#form-error');if(!val('name')||!val('date')){error.hidden=false;return}error.hidden=true;const message=`Hello Bebe! I’d like to order from Cake Haven by BebeRono.\n\nName: ${val('name')}\nOccasion: ${val('occasion')}\nNeeded on: ${val('date')}\nFlavour: ${val('flavour')}\nServings/size: ${val('size')||'To discuss'}\nDesign notes: ${val('notes')||'None'}`;window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`,'_blank','noopener')});
const toggle=document.querySelector('.menu-toggle');const mobile=document.querySelector('#mobile-menu');toggle.addEventListener('click',()=>{const open=mobile.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});mobile.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mobile.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));
document.querySelector('#year').textContent=new Date().getFullYear();
