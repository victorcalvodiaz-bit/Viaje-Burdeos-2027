// ====== Datos y funciones compartidas ======
const PAGES = [
  ['index.html','Inicio'],
  ['horario.html','Horario'],
  ['hospedaje.html','Hospedaje y parking'],
  ['gratis.html','Gratis'],
  ['pago.html','De pago'],
  ['transporte.html','Transporte y CityPass'],
  ['mapa.html','Mapa']
];

// Hotel / parking (posición aproximada, zona Place Clemenceau)
const HOTEL = {lat:44.8465, lng:-0.5785};

// cat: gratis | pago.  wiki: "idioma:Titulo" (foto principal de Wikipedia). q: búsqueda en Wikimedia Commons si no hay foto de Wikipedia.
const PLACES = [
 // ---------- GRATIS ----------
 {n:"Place de la Bourse + Miroir d'Eau", cat:"gratis", lat:44.8413, lng:-0.5700, wiki:"en:Place_de_la_Bourse_(Bordeaux)", q:"Place de la Bourse Miroir d'eau Bordeaux",
  d:"La postal más famosa de Burdeos. Plaza del s. XVIII con el mayor espejo de agua del mundo, justo enfrente, en los muelles.",
  p:"Gratis", h:"Siempre accesible", dir:"Place de la Bourse, 33000 Bordeaux"},
 {n:"Muelles del Garona y Pont de Pierre", cat:"gratis", lat:44.8386, lng:-0.5600, wiki:"en:Pont_de_pierre", q:"Pont de Pierre Bordeaux quais",
  d:"Varios km de paseo peatonal junto al río. Empieza en la Place de la Bourse y llega hasta el Pont de Pierre.",
  p:"Gratis", h:"Siempre accesible", dir:"Pont de Pierre, Bordeaux"},
 {n:"Catedral de Saint-André", cat:"gratis", lat:44.8378, lng:-0.5738, wiki:"en:Bordeaux_Cathedral", q:"Cathédrale Saint-André Bordeaux",
  d:"Joya gótica, Patrimonio de la UNESCO. Entrada gratuita.",
  p:"Gratis", h:"Consultar horario de culto", dir:"Cathédrale Saint-André, Place Pey-Berland, 33000 Bordeaux"},
 {n:"Basílica de Saint-Michel (exterior)", cat:"gratis", lat:44.8350, lng:-0.5662, wiki:"en:Basilica_of_St._Michael,_Bordeaux", q:"Basilique Saint-Michel Bordeaux",
  d:"Basílica gótica en el barrio de Saint-Michel. Se disfruta por fuera.",
  p:"Gratis (exterior)", h:"Exterior siempre visible", dir:"Basilique Saint-Michel, Bordeaux"},
 {n:"Place du Parlement", cat:"gratis", lat:44.8404, lng:-0.5710, wiki:"fr:Place_du_Parlement_(Bordeaux)", q:"Place du Parlement Bordeaux",
  d:"Plaza con terrazas y fuente, a un paso de la Place de la Bourse.",
  p:"Gratis", h:"Siempre accesible", dir:"Place du Parlement, 33000 Bordeaux"},
 {n:"Rue Sainte-Catherine y Porte Dijeaux", cat:"gratis", lat:44.8408, lng:-0.5740, wiki:null, q:"Rue Sainte-Catherine Bordeaux",
  d:"La gran calle peatonal comercial de Burdeos, hasta la Porte Dijeaux y la Place de la Victoire.",
  p:"Gratis", h:"Siempre accesible (tiendas según horario)", dir:"Rue Sainte-Catherine, 33000 Bordeaux"},
 {n:"Place de la Victoire", cat:"gratis", lat:44.8310, lng:-0.5731, wiki:null, q:"Place de la Victoire Bordeaux",
  d:"Plaza animada con ambiente estudiantil y la Porte d'Aquitaine.",
  p:"Gratis", h:"Siempre accesible", dir:"Place de la Victoire, 33000 Bordeaux"},
 {n:"Place des Quinconces", cat:"gratis", lat:44.8451, lng:-0.5726, wiki:"en:Place_des_Quinconces", q:"Place des Quinconces Bordeaux",
  d:"Una de las plazas más grandes de Europa, con el monumento a los Girondinos.",
  p:"Gratis", h:"Siempre accesible", dir:"Place des Quinconces, 33000 Bordeaux"},
 {n:"Mercado de los Capuchinos", cat:"gratis", lat:44.8321, lng:-0.5654, wiki:"fr:Marché_des_Capucins", q:"Marché des Capucins Bordeaux",
  d:"El mercado de la ciudad. Buen sitio para desayunar.",
  p:"Entrada gratis", h:"Martes a viernes por la mañana (según el plan)", dir:"Marché des Capucins, Bordeaux"},
 {n:"Casco histórico", cat:"gratis", lat:44.8400, lng:-0.5740, wiki:"en:Bordeaux,_Port_of_the_Moon", q:"Grosse Cloche Bordeaux",
  d:"Saint-Pierre, Saint-Michel, Chartrons, Grosse Cloche, exterior de la Porte Cailhau... Todo el centro es Patrimonio Mundial.",
  p:"Gratis", h:"Siempre accesible", dir:"Grosse Cloche, Bordeaux"},
 {n:"Jardin Public", cat:"gratis", lat:44.8505, lng:-0.5797, wiki:"fr:Jardin_public_de_Bordeaux", q:"Jardin Public Bordeaux",
  d:"Gran parque clásico en pleno centro, ideal para un paseo tranquilo.",
  p:"Gratis", h:"Consultar horario del parque", dir:"Jardin Public, Cours de Verdun, 33000 Bordeaux"},
 {n:"Darwin (street art y zona eco)", cat:"gratis", lat:44.8537, lng:-0.5568, wiki:"fr:Darwin_(Bordeaux)", q:"Darwin Ecosystème Bordeaux",
  d:"Antiguo cuartel con murales y ambiente alternativo, en la orilla derecha.",
  p:"Gratis", h:"Exterior siempre accesible", dir:"Darwin Ecosystem, 87 Quai des Queyries, 33100 Bordeaux"},
 {n:"Palais Gallien", cat:"gratis", lat:44.8467, lng:-0.5859, wiki:"en:Palais-Gallien", q:"Palais Gallien Bordeaux",
  d:"Restos del anfiteatro romano (s. II). Se ve desde fuera.",
  p:"Gratis (desde fuera)", h:"Exterior siempre visible", dir:"Palais Gallien, Rue du Docteur Albert Barraud, 33000 Bordeaux"},

 // ---------- DE PAGO ----------
 {n:"Musée d'Aquitaine", cat:"pago", lat:44.8333, lng:-0.5718, wiki:"en:Musée_d'Aquitaine", q:"Musée d'Aquitaine Bordeaux",
  d:"Historia de la región, de la prehistoria a hoy.",
  p:"7 € (9 € con exposición temporal). Estudiantes menores de 26: 2,50 €", h:"Martes a domingo, 11:00-18:00 (cerrado lunes)",
  how:"Tram B, parada Musée d'Aquitaine", cp:"Gratis con CityPass", dir:"Musée d'Aquitaine, 20 Cours Pasteur, 33000 Bordeaux"},
 {n:"Museo de Bellas Artes", cat:"pago", lat:44.8383, lng:-0.5746, wiki:"en:Musée_des_Beaux-Arts_de_Bordeaux", q:"Musée des Beaux-Arts de Bordeaux",
  d:"Bellas artes en los jardines del ayuntamiento.",
  p:"7 € (9 € con la Galería). Estudiantes menores de 26: 2,50 €", h:"11:00-18:00. Cierra los martes",
  how:"Tram A o B, parada Hôtel de Ville", cp:"Gratis con CityPass", dir:"Musée des Beaux-Arts de Bordeaux, 20 Cours d'Albret, 33000 Bordeaux"},
 {n:"Torre Pey-Berland", cat:"pago", lat:44.8379, lng:-0.5737, wiki:"fr:Tour_Pey-Berland", q:"Tour Pey-Berland Bordeaux",
  d:"Campanario de la catedral. 231 escalones y vistas de la ciudad.",
  p:"9 €. Gratis de 18 a 25 años (UE)", h:"Todos los días, 10:00-12:30 y 14:00-17:30. Se reserva online",
  how:"Place Pey-Berland", cp:"Gratis con CityPass (hay que reservar la hora online)", dir:"Tour Pey-Berland, Place Pey-Berland, 33000 Bordeaux"},
 {n:"Porte Cailhau", cat:"pago", lat:44.8396, lng:-0.5679, wiki:"en:Porte_Cailhau", q:"Porte Cailhau Bordeaux",
  d:"Puerta medieval junto al río, con vistas.",
  p:"7 € (reducido 5 €)", h:"Miércoles a viernes, 14:00-18:00",
  how:"Place du Palais", cp:"Gratis con CityPass", dir:"Porte Cailhau, Place du Palais, 33000 Bordeaux"},
 {n:"Flèche Saint-Michel", cat:"pago", lat:44.8353, lng:-0.5662, wiki:null, q:"Flèche Saint-Michel Bordeaux",
  d:"Campanario de 230 escalones con vistas panorámicas.",
  p:"≈ 7 €", h:"Solo abre de abril a octubre", warn:"Cerrada en diciembre y enero: no se puede subir",
  how:"Place Canteloup", dir:"Flèche Saint-Michel, Place Canteloup, 33000 Bordeaux"},
 {n:"Bassins des Lumières", cat:"pago", lat:44.8651, lng:-0.5490, wiki:"en:Bassins_des_Lumières", q:"Bassins des Lumières Bordeaux",
  d:"Arte digital inmersivo con proyecciones gigantes en una antigua base de submarinos.",
  p:"16 € (de 6 a 25 años: 9 €)", h:"Se mira el horario al reservar (normalmente 10:00-18:00 / 20:00-22:00)",
  how:"Bus 9 o bus 5", cp:"Gratis con CityPass", dir:"Bassins des Lumières, Impasse Brown de Colstoun, 33300 Bordeaux"},
 {n:"Musée Mer Marine", cat:"pago", lat:44.8636, lng:-0.5547, wiki:"fr:Musée_Mer_Marine", q:"Musée Mer Marine Bordeaux",
  d:"Museo de barcos y del mar, en Bacalan.",
  p:"14 € (joven 10 €)", h:"Entre semana, 13:00-18:00",
  how:"Tram B, parada Rue Achard", cp:"Gratis con CityPass (solo la exposición permanente)", dir:"Musée Mer Marine, Rue Achard, 33300 Bordeaux"},
 {n:"Grand-Théâtre (la ópera)", cat:"pago", lat:44.8433, lng:-0.5743, wiki:"en:Grand_Théâtre_de_Bordeaux", q:"Grand Théâtre Bordeaux",
  d:"El teatro de ópera, joya neoclásica del s. XVIII. Visita guiada solo algunos días.",
  p:"10 €", h:"Visita guiada solo algunos días",
  how:"Tram B, parada Grand Théâtre", cp:"No consta con CityPass: preguntar en la oficina", dir:"Grand Théâtre, Place de la Comédie, 33000 Bordeaux"},
 {n:"La Cité du Vin", cat:"pago", lat:44.8624, lng:-0.5500, wiki:"en:La_Cité_du_Vin", q:"La Cité du Vin Bordeaux",
  d:"Exposición permanente y mirador con una copa de vino.",
  p:"23 €", h:"Consultar horario", cp:"Gratis con CityPass", dir:"La Cité du Vin, 134 Quai de Bacalan, 33300 Bordeaux"},
 {n:"Museo del Vino y del Comercio", cat:"pago", lat:44.8553, lng:-0.5683, wiki:null, q:"Musée du Vin et du Négoce Bordeaux Chartrons",
  d:"En el barrio de los Chartrons, con cata de dos vinos.",
  p:"Consultar precio", h:"Consultar horario", cp:"Gratis con CityPass", dir:"Musée du Vin et du Négoce, Bordeaux"},
 {n:"Gran Sinagoga de Burdeos", cat:"pago", lat:44.8403, lng:-0.5778, wiki:null, q:"Grande synagogue de Bordeaux",
  d:"Una de las grandes sinagogas de Francia.",
  p:"5 €", h:"Consultar horario", cp:"4 € con audioguía con CityPass", dir:"Grande Synagogue de Bordeaux, Rue Causserouge, 33000 Bordeaux"}
];

// ====== Construcción de cabecera, menú y pie ======
(function(){
  const b = document.body;
  const active = b.dataset.page || 'index.html';
  const h = document.createElement('header');
  h.innerHTML = `<h1>${b.dataset.title || 'Burdeos 2027'}</h1><p>${b.dataset.sub || ''}</p>`;
  const n = document.createElement('nav');
  n.innerHTML = PAGES.map(([f,t]) => `<a href="${f}" class="${f===active?'on':''}">${t}</a>`).join('');
  b.prepend(n); b.prepend(h);
  const f = document.createElement('footer');
  f.innerHTML = 'Viaje sin ánimo de lucro · hecho para organizar el viaje con amigos<br>Precios y horarios de 2026: verifica siempre el día de la visita<br>Fotos de Wikipedia / Wikimedia Commons';
  b.appendChild(f);
})();

const gdir  = q => 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(q);
const gfind = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);

// ====== Fotos: Wikipedia -> Wikimedia Commons -> degradado con el nombre ======
async function fotoWiki(w){
  const lang = w.slice(0,2), title = w.slice(3);
  const r = await fetch(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`);
  if(!r.ok) return null;
  const j = await r.json();
  return (j.thumbnail && j.thumbnail.source) || (j.originalimage && j.originalimage.source) || null;
}
async function fotoCommons(q){
  const u = 'https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrlimit=6&format=json&origin=*'
    + '&gsrsearch=' + encodeURIComponent(q + ' filetype:bitmap')
    + '&prop=imageinfo&iiprop=url|mime&iiurlwidth=800';
  const r = await fetch(u);
  if(!r.ok) return null;
  const j = await r.json();
  const pages = j.query && j.query.pages ? Object.values(j.query.pages).sort((a,b)=>a.index-b.index) : [];
  for(const p of pages){
    const ii = p.imageinfo && p.imageinfo[0];
    if(ii && /jpeg|png/.test(ii.mime||'') && ii.thumburl) return ii.thumburl;
  }
  return null;
}
async function cargarFoto(box, p){
  const key = 'foto:' + p.n;
  let src = null;
  try{ src = sessionStorage.getItem(key); }catch(e){}
  if(!src){
    try{ if(p.wiki) src = await fotoWiki(p.wiki); }catch(e){}
    try{ if(!src && p.q) src = await fotoCommons(p.q); }catch(e){}
    try{ if(src) sessionStorage.setItem(key, src); }catch(e){}
  }
  if(!src) return;
  const im = new Image();
  im.alt = p.n; im.loading = 'lazy';
  im.onload = () => { box.textContent = ''; box.appendChild(im); };
  im.src = src;
}

// ====== Tarjetas de lugares ======
function pintarLugares(idContenedor, cat){
  const cont = document.getElementById(idContenedor);
  PLACES.filter(p => p.cat === cat).forEach(p => {
    const el = document.createElement('article');
    el.className = 'card place';
    el.innerHTML = `
      <div class="img">${p.n}</div>
      <div class="body">
        <div class="tags">
          <span class="tag ${p.cat==='gratis'?'free':'paid'}">${p.cat==='gratis'?'Gratis':'De pago'}</span>
          ${p.cp ? `<span class="tag">${p.cp}</span>` : ''}
          ${p.warn ? `<span class="tag warn">${p.warn}</span>` : ''}
        </div>
        <h3>${p.n}</h3>
        <p>${p.d}</p>
        <p><b>Precio:</b> ${p.p}</p>
        <p><b>Horario:</b> ${p.h}</p>
        ${p.how ? `<p><b>Cómo llegar en transporte:</b> ${p.how}</p>` : ''}
        <div class="actions">
          <a class="btn" target="_blank" rel="noopener" href="${gdir(p.dir)}&travelmode=walking">Cómo llegar desde mi ubicación</a>
          <a class="btn alt" target="_blank" rel="noopener" href="${gfind(p.dir)}">Fotos y reseñas en Google Maps</a>
        </div>
      </div>`;
    cont.appendChild(el);
    cargarFoto(el.querySelector('.img'), p);
  });
}
