document.head.insertAdjacentHTML("beforeend",`<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&family=Pacifico&display=swap" rel="stylesheet">`);
function shell(active){
  const links=[["shop.html","🍰 回店內 / 展示櫃"],["order.html","🧾 櫃檯 / 訂購"],["index.html","🚪 走出店門口"]];
  document.body.insertAdjacentHTML("afterbegin",
   `<div class="awning"></div>
    <div class="sign"><h1>🧁 ${SHOP.name}</h1><p>${SHOP.tagline}</p></div>
    <nav>${links.map(l=>`<a href="${l[0]}" class="${l[0]===active?"on":""}">${l[1]}</a>`).join("")}</nav>`);
  document.body.insertAdjacentHTML("beforeend",`<footer>© ${SHOP.name} · 預訂制手作蛋糕</footer>`);
}
const money=n=>"NT$ "+n.toLocaleString();
