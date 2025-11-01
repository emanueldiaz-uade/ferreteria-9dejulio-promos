
/* Ferretería 9 de Julio - promociones.js (Vanilla JS) */
const catalogo = [
  { id: 'taladro', nombre: 'Taladro percutor 13mm', precio: 89990, categoria: 'herramientas' },
  { id: 'llaves', nombre: 'Juego llaves combinadas x12', precio: 34500, categoria: 'herramientas' },
  { id: 'disyuntor', nombre: 'Disyuntor 25A 2P', precio: 23900, categoria: 'electricidad' },
  { id: 'rodillo', nombre: 'Rodillo microfibra 9"', precio: 3600, categoria: 'pintureria' },
  { id: 'valvula', nombre: 'Válvula esférica 1/2"', precio: 5200, categoria: 'plomeria' },
  { id: 'guantes', nombre: 'Guantes nitrilo', precio: 4250, categoria: 'seguridad' },
  { id: 'amoladora', nombre: 'Amoladora 750W', precio: 49900, categoria: 'herramientas' },
  { id: 'ledpack', nombre: 'Pack 5 lámparas LED', precio: 9990, categoria: 'electricidad' },
];
const eligible3x2 = new Set(['herramientas','pintureria']);

const tbody = document.getElementById('carrito-rows');
const totalSinEl = document.getElementById('total-sin');
const p1Desc = document.getElementById('p1-desc'), p1Fin = document.getElementById('p1-fin');
const p2Desc = document.getElementById('p2-desc'), p2Fin = document.getElementById('p2-fin');
const p3Desc = document.getElementById('p3-desc'), p3Fin = document.getElementById('p3-fin');

function formatCurrency(n){ return '$ ' + Math.round(n).toLocaleString('es-AR'); }

function filaProducto(){
  const tr = document.createElement('tr');

  const tdProd = document.createElement('td');
  const select = document.createElement('select');
  catalogo.forEach(p => {
    const o = document.createElement('option');
    o.value = p.id; o.textContent = p.nombre;
    select.appendChild(o);
  });
  tdProd.appendChild(select);

  const tdPrecio = document.createElement('td');
  const spanPrecio = document.createElement('span');
  tdPrecio.appendChild(spanPrecio);

  const tdQty = document.createElement('td');
  const inputQty = document.createElement('input');
  inputQty.type = 'number'; inputQty.min = '0'; inputQty.value = '1';
  tdQty.appendChild(inputQty);

  const tdDel = document.createElement('td');
  const btnDel = document.createElement('button');
  btnDel.textContent = 'Quitar'; btnDel.className = 'badge';
  tdDel.appendChild(btnDel);

  tr.append(tdProd, tdPrecio, tdQty, tdDel);
  tbody.appendChild(tr);

  function sync(){ 
    const p = catalogo.find(x => x.id === select.value);
    spanPrecio.textContent = formatCurrency(p.precio);
    calcular();
  }
  select.addEventListener('change', sync);
  inputQty.addEventListener('input', calcular);
  btnDel.addEventListener('click', () => { tr.remove(); calcular(); });
  sync();
}

function leerCarrito(){
  return Array.from(tbody.querySelectorAll('tr')).map(tr => {
    const id = tr.querySelector('select').value;
    const qty = parseInt(tr.querySelector('input').value || '0', 10);
    const prod = catalogo.find(p => p.id === id);
    return { ...prod, qty, subtotal: prod.precio * qty };
  }).filter(i => i.qty > 0);
}

function calcular(){
  const items = leerCarrito();
  const total = items.reduce((acc,i)=> acc + i.subtotal, 0);

  // Promo 1: 50% en el segundo (por producto)
  let desc1 = 0;
  items.forEach(i => { desc1 += Math.floor(i.qty/2) * (i.precio * 0.5); });
  const fin1 = total - desc1;

  // Promo 2: 3x2 en categorías elegibles
  let desc2 = 0;
  items.forEach(i => {
    if(!eligible3x2.has(i.categoria)) return;
    desc2 += Math.floor(i.qty/3) * i.precio; // 1 gratis cada 3 iguales
  });
  const fin2 = total - desc2;

  // Promo 3: 10% si total >= 30000
  const desc3 = (total >= 30000) ? total*0.10 : 0;
  const fin3 = total - desc3;

  totalSinEl.textContent = 'Total sin descuento: ' + formatCurrency(total);
  p1Desc.textContent = 'Descuento: ' + formatCurrency(desc1);
  p1Fin.textContent  = 'Total con promo: ' + formatCurrency(fin1);
  p2Desc.textContent = 'Descuento: ' + formatCurrency(desc2);
  p2Fin.textContent  = 'Total con promo: ' + formatCurrency(fin2);
  p3Desc.textContent = 'Descuento: ' + formatCurrency(desc3);
  p3Fin.textContent  = 'Total con promo: ' + formatCurrency(fin3);
}

// Init
document.getElementById('agregar-fila').addEventListener('click', filaProducto);
filaProducto(); filaProducto();
calcular();
