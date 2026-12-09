var WA = "5511951517644", W2 = "5511962538958", cats = ["Todos", "Colchões", "Sofás", "Quartos", "Salas de Jantar", "Cozinhas"], cur = "Todos", q = "", shown = 24, cart = {};
var $ = function(s) {
  return document.querySelector(s)
}, R = function(v) {
  return v.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0
  })
};
var nz = function(s) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
};
function list() {
  var o = [];
  P.forEach(function(p, i) {
    if ((cur === "Todos" || p[0] === cur) && (!q || nz(p[1] + " " + p[2] + " " + p[0]).indexOf(q) > - 1))o.push(i)
  });
  return o
}
function render(more) {
  if (!more)shown = 24;
  var L = list(), h = "";
  L.slice(0, shown).forEach(function(i) {
    var p = P[i];
    h += '<article class="card rv" data-k="' + i + '"><div class="ph"><img loading="lazy" alt="' + p[1] + '" src="' + IMG[p[5]] + '"></div><div class="info"><small>' + p[0] + '</small><h3>' + p[1] + '</h3>' + (p[2] ? '<p class="sb">' + p[2] + '</p>': '') + (p[4] ? '<p class="vr">' + p[4] + '</p>': '') + '<div class="row"><span class="price pr">' + (p[3] ? (p[4] ? '<em>a partir de</em>': '') + R(p[3]): 'Sob consulta') + '</span><button class="add" data-i="' + i + '" aria-label="Adicionar ao orçamento">+</button></div><div class="rf">Ref. catálogo pág. ' + p[5] + '</div></div></article>'
  });
  $("#grid").innerHTML = h || '<p class="sub">Nenhum produto encontrado.</p>';
  $("#more").style.display = L.length > shown ? "inline-flex": "none";
  $("#cnt").textContent = L.length + " produtos nesta seleção. Escolha uma divisão, busque pelo nome e monte seu orçamento.";
  reveal();
  document.querySelectorAll(".card").forEach(function(c) {
    c.addEventListener("pointermove", function(e) {
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = "perspective(700px) rotateY(" + x * 8 + "deg) rotateX(" + - y * 8 + "deg) translateY(-6px)"
    });
    c.addEventListener("pointerleave", function() {
      c.style.transform = ""
    })
  })
}
function tabs() {
  $("#tabs").innerHTML = cats.map(function(c) {
    return '<button class="tab' + (c === cur ? ' on': '') + '" data-c="' + c + '">' + c + '</button>'
  }).join("")
}
function upd() {
  var k = Object.keys(cart), n = 0, t = 0, h = "", m = "Olá! Quero um orçamento de: ";
  k.forEach(function(i) {
    var c = cart[i], p = P[i];
    n += c;
    t += c * p[3];
    m += c + "x " + p[1] + (p[3] ? " (" + R(p[3]) + ")": " (sob consulta)") + " [ref. pág. " + p[5] + "]; ";
    h += '<div class="it"><div>' + p[1] + '<br><span>' + (p[3] ? R(p[3]): 'Sob consulta') + '</span></div><div class="q"><button data-a="-" data-i="' + i + '">−</button>' + c + '<button data-a="+" data-i="' + i + '">+</button></div></div>'
  });
  $("#li").innerHTML = h || '<p class="empty">Seu orçamento está vazio.</p>';
  $("#n").textContent = n;
  $("#tt").textContent = R(t);
  var tx = n ? "?text=" + encodeURIComponent(m): "";
  $("#wa").href = $("#wa2").href = "https://wa.me/" + WA + tx;
  $("#wa3").href = "https://wa.me/" + W2 + tx;
  $("#wa0").href = "https://wa.me/" + WA
}
function dr(o) {
  $("#dr").classList.toggle("on", o);
  $("#ov").classList.toggle("on", o)
}
$("#tabs").addEventListener("click", function(e) {
  var c = e.target.dataset.c;
  if (!c)return;
  cur = c;
  tabs();
  render()
});
$("#q").addEventListener("input", function() {
  q = nz(this.value.trim());
  render()
});
$("#more").onclick = function() {
  shown += 24;
  render(true)
};
function addI(i) {
  cart[i] = (cart[i] || 0) + 1;
  upd();
  $("#cart").animate([{
    transform: "scale(1.15)"
  }, {
    transform: "none"
  }], 250)
}
$("#grid").addEventListener("click", function(e) {
  var i = e.target.dataset.i;
  if (i != null) {
    addI(i);
    return
  }
  var c = e.target.closest(".card");
  if (c)openM( + c.dataset.k)
});
$("#li").addEventListener("click", function(e) {
  var i = e.target.dataset.i, a = e.target.dataset.a;
  if (!a)return;
  cart[i] += a === "+" ? 1: - 1;
  if (cart[i] < 1)delete cart[i];
  upd()
});
$("#cart").addEventListener("click", function(e) {
  e.preventDefault();
  dr(true)
});
$("#x").onclick = $("#ov").onclick = function() {
  dr(false)
};
var io = new IntersectionObserver(function(es) {
  es.forEach(function(e) {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      io.unobserve(e.target)
    }
  })
}, {
  threshold: .12
});
function reveal() {
  document.querySelectorAll(".rv:not(.in)").forEach(function(el, i) {
    el.style.transitionDelay = (i % 4) * 70 + "ms";
    io.observe(el)
  })
}
var co = new IntersectionObserver(function(es) {
  es.forEach(function(e) {
    if (!e.isIntersecting)return;
    co.unobserve(e.target);
    var n = + e.target.dataset.n, t = 0;
    (function s() {
      t += 1 / 50;
      e.target.textContent = Math.round(n * Math.min(t, 1));
      if (t < 1)requestAnimationFrame(s)
    })()
  })
});
document.querySelectorAll("[data-n]").forEach(function(el) {
  co.observe(el)
});
window.addEventListener("scroll", function() {
  var h = document.documentElement;
  $("#hd").classList.toggle("s", scrollY > 10);
  $("#bar").style.width = scrollY / (h.scrollHeight - innerHeight) * 100 + "%";
  $(".stage").style.transform = "translateY(" + scrollY * .08 + "px)"
}, {
  passive: true
});
window.addEventListener("pointermove", function(e) {
  document.body.style.setProperty("--mx", e.clientX + "px");
  document.body.style.setProperty("--my", e.clientY + "px")
});
$("#stage").addEventListener("pointermove", function(e) {
  var r = this.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  this.querySelectorAll("[data-d]").forEach(function(b) {
    var d = + b.dataset.d;
    b.style.translate = x * d + "px " + y * d + "px"
  })
});
var cm = - 1;
function openM(i) {
  var p = P[i], n = p[5];
  cm = i;
  $("#m1").src = IMG[n];
  $("#m1").alt = p[1];
  var sc = SEC[n] || [];
  $("#mg").innerHTML = sc.length ? "<small>Cores, modelo e interior</small><div class=\"gr\">" + sc.map(function(s) {
    return "<figure><img loading=\"lazy\" alt=\"\" src=\"" + s[0] + "\"><figcaption>" + s[1] + "</figcaption></figure>"
  }).join("") + "</div>": "";
  var sp = SP[n] || [], hh = "";
  sp.forEach(function(r) {
    var rw = [["Altura", r.a && r.a + " m"], ["Largura", r.l && r.l + " m"], ["Profundidade", r.p && r.p + " m"], ["Peso", r.w && r.w + " kg"], ["Volumes", r.v && + r.v]].filter(function(x) {
      return x[1]
    });
    if (rw.length)hh += '<table class="sp">' + (r.t ? '<tr><th colspan="2">Tamanho ' + r.t + ' m</th></tr>': '<tr><th colspan="2">Medidas</th></tr>') + rw.map(function(x) {
      return "<tr><td>" + x[0] + "</td><td>" + x[1] + "</td></tr>"
    }).join("") + "</table>"
  });
  var inf = INF[n] || [];
  if (inf.length)hh += "<small>Detalhes do catálogo</small><p class=\"inf\">" + inf.join("<br>") + "</p>";
  if (MAT[n])hh += "<p class=\"inf\">Material: " + MAT[n] + "</p>";
  $("#msp").innerHTML = hh || "<p class=\"inf\">Medidas completas: consulte pelo WhatsApp.</p>";
  $("#mc").textContent = p[0];
  $("#mn").textContent = p[1];
  $("#ms").textContent = p[2];
  $("#mp").innerHTML = p[3] ? (p[4] ? "<em>a partir de</em>": "") + R(p[3]): "Sob consulta";
  $("#mv").textContent = p[4];
  $("#mcl").innerHTML = (COL[n] || []).map(function(c) {
    return "<span>" + c + "</span>"
  }).join("");
  $("#mr").textContent = "Ref. catálogo pág. " + n + ". Medidas, cores e acabamentos conforme o catálogo do fabricante.";
  $("#mw").href = "https://wa.me/" + WA + "?text=" + encodeURIComponent("Olá! Quero saber mais sobre: " + p[1] + " [ref. pág. " + n + "]");
  $("#md").classList.add("on");
  document.querySelector(".mb").scrollTop = 0
}
function closeM() {
  $("#md").classList.remove("on")
}
$("#mx").onclick = closeM;
$("#md").addEventListener("click", function(e) {
  if (e.target === this)closeM()
});
document.addEventListener("keydown", function(e) {
  if (e.key === "Escape")closeM()
});
$("#ma").onclick = function() {
  if (cm > - 1)addI(cm);
  closeM()
};
tabs();
render();
upd();
