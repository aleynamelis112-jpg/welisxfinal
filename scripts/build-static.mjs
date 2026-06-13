import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const outDir = path.join(root, 'out');
const publicDir = path.join(root, 'public');

function rmrf(p) { if (fs.existsSync(p)) fs.rmSync(p, { recursive: true, force: true }); }
function mkdir(p) { fs.mkdirSync(p, { recursive: true }); }
function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  mkdir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}
function esc(s = '') {
  return String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
}
function slugify(s) {
  return String(s).toLowerCase()
    .replace(/ı/g,'i').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ş/g,'s').replace(/ö/g,'o').replace(/ç/g,'c')
    .replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'') || 'urun';
}

function parseProducts() {
  const p = path.join(root, 'src', 'lib', 'products.ts');
  const fallback = Array.from({ length: 14 }, (_, i) => ({
    id: String(i + 1),
    name: `Ürün ${i + 1}`,
    description: 'Doğal ahşap işçiliğiyle hazırlanmış özel tasarım ürün.',
    price: '0 TL',
    category: 'Ahşap Tasarım',
    imageUrl: `/images/urun (${i + 1}).jpg`,
    features: ['Doğal Ahşap', 'El İşçiliği', 'Özel Tasarım'],
  }));
  if (!fs.existsSync(p)) return fallback;
  const src = fs.readFileSync(p, 'utf8');
  const objects = [...src.matchAll(/\{[\s\S]*?id:\s*["']([^"']+)["'][\s\S]*?name:\s*["']([^"']+)["'][\s\S]*?description:\s*["']([\s\S]*?)["'][\s\S]*?price:\s*["']([^"']+)["'][\s\S]*?category:\s*["']([^"']+)["'][\s\S]*?imageUrl:\s*["']([^"']+)["'][\s\S]*?features:\s*\[([\s\S]*?)\][\s\S]*?\}/g)];
  const products = objects.map(m => ({
    id: m[1],
    name: m[2],
    description: m[3],
    price: '0 TL',
    category: m[5],
    imageUrl: m[6],
    features: [...m[7].matchAll(/["']([^"']+)["']/g)].map(x => x[1]).slice(0, 3),
  }));
  return products.length ? products : fallback;
}

const products = parseProducts();
const categories = ['Hepsi', ...Array.from(new Set(products.map(p => p.category)))];
const site = {
  name: 'Welis Root Wood',
  slogan: 'Doğadan Gelen Tasarım',
  phone: '0547 571 71 77',
  whatsapp: 'https://wa.me/905475717177',
  instagram: 'https://instagram.com/welis.rootwood',
  instagramHandle: '@welis.rootwood',
  email: 'info@welisrootwood.com',
  address: 'Konya, Türkiye',
  logo: '/images/logo2.jpg'
};

const styles = `
:root{--bg:#fbf7ef;--paper:#fffaf2;--ink:#24160e;--muted:#7a6a5d;--brand:#7b4a24;--accent:#c38a42;--dark:#140d09;--line:rgba(36,22,14,.12)}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;font-family:Inter,Arial,sans-serif;background:var(--bg);color:var(--ink)}a{text-decoration:none;color:inherit}img{max-width:100%;display:block}.container{width:min(1240px,calc(100% - 32px));margin-inline:auto}.topbar{position:sticky;top:0;z-index:50;background:rgba(255,250,242,.86);backdrop-filter:blur(16px);border-bottom:1px solid var(--line)}.nav{height:82px;display:flex;align-items:center;justify-content:space-between;gap:22px}.brand{display:flex;align-items:center;gap:12px;font-weight:900;letter-spacing:.02em}.logo{width:58px;height:58px;object-fit:contain;border-radius:14px}.navlinks{display:flex;align-items:center;gap:22px;font-weight:800;color:#4c382b}.navlinks a:hover{color:var(--accent)}.nav-actions{display:flex;align-items:center;gap:10px}.btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;border-radius:18px;padding:14px 20px;font-weight:900;border:1px solid var(--line);transition:.2s}.btn:hover{transform:translateY(-1px)}.btn-primary{background:var(--brand);color:white;border-color:var(--brand)}.btn-accent{background:var(--accent);color:white;border-color:var(--accent)}.btn-light{background:rgba(255,255,255,.14);color:white;border-color:rgba(255,255,255,.35)}.hero{position:relative;min-height:720px;display:flex;align-items:center;overflow:hidden;background:var(--dark);color:white}.hero-bg{position:absolute;inset:0;background:linear-gradient(90deg,rgba(20,13,9,.92),rgba(20,13,9,.42)),url('/images/urun (1).jpg') center/cover}.hero-inner{position:relative;z-index:1;padding:110px 0;max-width:820px}.eyebrow{display:inline-flex;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.2);border-radius:999px;padding:9px 16px;font-size:13px;font-weight:900;letter-spacing:.14em;text-transform:uppercase;color:#ffd89a}.hero h1{font-family:Georgia,serif;font-size:clamp(48px,7vw,96px);line-height:.95;margin:24px 0 20px}.hero p{font-size:clamp(18px,2vw,26px);line-height:1.6;color:rgba(255,255,255,.84);max-width:720px}.hero-actions{display:flex;gap:14px;flex-wrap:wrap;margin-top:34px}.section{padding:90px 0}.section-head{display:flex;align-items:end;justify-content:space-between;gap:30px;margin-bottom:38px}.section h2{font-family:Georgia,serif;font-size:clamp(34px,5vw,60px);line-height:1;margin:8px 0}.lead{color:var(--muted);font-size:18px;line-height:1.7}.features{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}.feature,.card,.contact-card,.faq{background:rgba(255,255,255,.72);border:1px solid var(--line);box-shadow:0 24px 60px rgba(60,36,18,.08);border-radius:28px}.feature{padding:32px}.feature h3{font-family:Georgia,serif;font-size:26px;margin:0 0 12px}.feature p{color:var(--muted);line-height:1.7}.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:24px}.card{overflow:hidden;display:flex;flex-direction:column;min-height:100%}.card-img{aspect-ratio:4/5;background:#eadbc8;overflow:hidden}.card-img img{width:100%;height:100%;object-fit:cover;transition:.6s}.card:hover .card-img img{transform:scale(1.06)}.card-body{padding:24px;display:flex;flex-direction:column;gap:14px;flex:1}.badge{align-self:flex-start;background:#f1e2cd;color:var(--brand);font-size:11px;font-weight:900;letter-spacing:.08em;text-transform:uppercase;border-radius:999px;padding:7px 11px}.card h3{font-family:Georgia,serif;margin:0;font-size:24px}.desc{color:var(--muted);line-height:1.6;margin:0;flex:1}.features-list{display:flex;flex-wrap:wrap;gap:8px}.chip{font-size:12px;background:#f7ecd9;border:1px solid var(--line);border-radius:999px;padding:7px 10px;color:#5c4636}.price-row{display:flex;align-items:center;justify-content:space-between;gap:12px;border-top:1px solid var(--line);padding-top:18px}.price{font-size:26px;font-weight:950;color:var(--brand)}.gallery{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.gallery img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:24px;box-shadow:0 18px 40px rgba(60,36,18,.12)}.split{display:grid;grid-template-columns:1.05fr .95fr;gap:48px;align-items:center}.split-img{border-radius:34px;overflow:hidden;box-shadow:0 32px 80px rgba(60,36,18,.18)}.split-img img{width:100%;height:520px;object-fit:cover}.contact-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}.contact-card{padding:26px}.contact-card strong{display:block;font-size:20px;margin-bottom:8px}.contact-card span{color:var(--muted);overflow-wrap:anywhere}.footer{background:var(--dark);color:white;padding:50px 0;margin-top:40px}.footer-inner{display:flex;align-items:center;justify-content:space-between;gap:22px;flex-wrap:wrap}.footer p{color:rgba(255,255,255,.65)}.sticky-wa{position:fixed;right:18px;bottom:18px;z-index:70;background:#1fa855;color:white;width:62px;height:62px;border-radius:999px;display:grid;place-items:center;box-shadow:0 18px 36px rgba(31,168,85,.35);font-size:28px}.filters{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:28px}.filter{border:1px solid var(--line);background:white;border-radius:999px;padding:10px 16px;font-weight:900;color:#5a4637}.mobile-menu{display:none}.page-hero{padding:80px 0 30px;text-align:center}.page-hero h1{font-family:Georgia,serif;font-size:clamp(42px,6vw,76px);margin:0 0 14px}
@media(max-width:1000px){.grid{grid-template-columns:repeat(2,1fr)}.features,.contact-grid{grid-template-columns:repeat(2,1fr)}.split{grid-template-columns:1fr}.navlinks{display:none}.mobile-menu{display:block}.hero{min-height:640px}.gallery{grid-template-columns:repeat(2,1fr)}}
@media(max-width:620px){.nav{height:74px}.logo{width:50px;height:50px}.brand span{font-size:15px}.nav-actions .btn:first-child{display:none}.hero-inner{padding:80px 0}.hero-actions .btn{width:100%}.section{padding:62px 0}.section-head{display:block}.grid,.features,.contact-grid{grid-template-columns:1fr}.card-body{padding:20px}.footer-inner{display:block}.footer .nav-actions{margin-top:20px}.split-img img{height:340px}}
`;

function productCard(p) {
  const features = (p.features || []).map(f => `<span class="chip">${esc(f)}</span>`).join('');
  const msg = encodeURIComponent(`${p.name} hakkında bilgi almak istiyorum.`);
  return `<article class="card">
    <a class="card-img" href="/products/#${esc(slugify(p.name))}"><img src="${esc(p.imageUrl)}" alt="${esc(p.name)}" loading="lazy"></a>
    <div class="card-body" id="${esc(slugify(p.name))}">
      <span class="badge">${esc(p.category)}</span>
      <h3>${esc(p.name)}</h3>
      <p class="desc">${esc(p.description)}</p>
      <div class="features-list">${features}</div>
      <div class="price-row"><span class="price">0 TL</span><a class="btn btn-accent" href="${site.whatsapp}?text=${msg}" target="_blank" rel="noopener">Sipariş</a></div>
    </div>
  </article>`;
}

function layout(title, body, active = '') {
  return `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><meta name="description" content="Welis Root Wood doğal ahşap dekorasyon, özel tasarım mobilya ve iç-dış mekan çözümleri."><link rel="icon" href="/images/logo2.jpg"><style>${styles}</style></head><body>
  <header class="topbar"><div class="container nav"><a class="brand" href="/"><img class="logo" src="${site.logo}" alt="Welis Root Wood logo"><span>Welis Root Wood</span></a><nav class="navlinks"><a href="/">Ana Sayfa</a><a href="/products/">Ürünler</a><a href="/gallery/">Galeri</a><a href="/about/">Hakkımızda</a><a href="/contact/">İletişim</a></nav><div class="nav-actions"><a class="btn" href="${site.instagram}" target="_blank">Instagram</a><a class="btn btn-primary" href="${site.whatsapp}" target="_blank">WhatsApp</a></div></div></header>
  ${body}
  <footer class="footer"><div class="container footer-inner"><div><a class="brand" href="/"><img class="logo" src="${site.logo}" alt="logo"><span>${site.name}</span></a><p>© 2026 ${site.name} - Tüm Hakları Saklıdır.</p></div><div class="nav-actions"><a class="btn btn-light" href="${site.instagram}" target="_blank">${site.instagramHandle}</a><a class="btn btn-light" href="mailto:${site.email}">${site.email}</a><a class="btn btn-accent" href="${site.whatsapp}" target="_blank">WhatsApp</a></div></div></footer><a class="sticky-wa" href="${site.whatsapp}" target="_blank" aria-label="WhatsApp">✆</a></body></html>`;
}

const home = layout(`${site.name} | ${site.slogan}`, `<section class="hero"><div class="hero-bg"></div><div class="container hero-inner"><span class="eyebrow">${site.name}</span><h1>Doğadan Gelen <br><span style="color:var(--accent)">Tasarım</span></h1><p>Doğal ahşap dokusunu modern tasarımla birleştirerek yaşam alanlarınıza özel, premium ve el işçiliği ürünler sunuyoruz.</p><div class="hero-actions"><a class="btn btn-accent" href="/products/">Ürünleri İncele</a><a class="btn btn-light" href="${site.whatsapp}" target="_blank">WhatsApp Sipariş</a></div></div></section>
<section class="section"><div class="container features"><div class="feature"><h3>Gerçek Doğallık</h3><p>Her ürün doğal ahşabın eşsiz damar yapısını ve karakterini taşır.</p></div><div class="feature"><h3>Usta İşçilik</h3><p>Özenli üretim, sağlam malzeme ve estetik detaylar bir arada.</p></div><div class="feature"><h3>Yerli Üretim</h3><p>Konya merkezli üretimle iç ve dış mekanlara özel çözümler.</p></div></div></section>
<section class="section" style="background:#f5ead7"><div class="container"><div class="section-head"><div><span class="eyebrow" style="background:#fff;color:var(--brand)">Öne Çıkanlar</span><h2>Özel Tasarımlar</h2></div><a class="btn" href="/products/">Tümünü Gör</a></div><div class="grid">${products.slice(0,8).map(productCard).join('')}</div></div></section>
<section class="section"><div class="container split"><div><span class="eyebrow" style="background:#fff;color:var(--brand)">Hikayemiz</span><h2>Ahşabı modern çizgilerle buluşturuyoruz</h2><p class="lead">Welis Root Wood, doğal formları evinizin ve iş yerinizin bir parçası haline getirmek için kuruldu. Her parça özenle seçilir, işlenir ve yaşam alanınıza değer katacak şekilde hazırlanır.</p><div class="hero-actions"><a class="btn btn-primary" href="/about/">Hakkımızda</a><a class="btn" href="/gallery/">Galeri</a></div></div><div class="split-img"><img src="/images/urun (7).jpg" alt="Ahşap atölyesi"></div></div></section>
<section class="section" style="background:var(--dark);color:white"><div class="container" style="text-align:center"><span class="eyebrow">Bize Ulaşın</span><h2>Bizi Takip Edin</h2><p class="lead" style="color:rgba(255,255,255,.72);max-width:720px;margin:0 auto 28px">Yeni tasarımlar ve projeler için Instagram hesabımızı takip edin, sipariş için WhatsApp üzerinden iletişime geçin.</p><div class="hero-actions" style="justify-content:center"><a class="btn btn-accent" href="${site.instagram}" target="_blank">Instagram'da Takip Et</a><a class="btn btn-light" href="${site.whatsapp}" target="_blank">WhatsApp ile İletişime Geç</a></div></div></section>`);

const productsPage = layout(`Ürünler | ${site.name}`, `<section class="page-hero"><div class="container"><h1>Koleksiyonumuz</h1><p class="lead">Doğal ahşapla hazırlanmış özel ürünlerimizi keşfedin.</p></div></section><section class="section"><div class="container"><div class="filters">${categories.map(c=>`<span class="filter">${esc(c)}</span>`).join('')}</div><div class="grid">${products.map(productCard).join('')}</div></div></section>`);

const galleryPage = layout(`Galeri | ${site.name}`, `<section class="page-hero"><div class="container"><h1>Galeri</h1><p class="lead">Doğal ahşap tasarımlarımızdan seçmeler.</p></div></section><section class="section"><div class="container gallery">${products.map(p=>`<img src="${esc(p.imageUrl)}" alt="${esc(p.name)}" loading="lazy">`).join('')}</div></section>`);

const aboutPage = layout(`Hakkımızda | ${site.name}`, `<section class="page-hero"><div class="container"><h1>Hakkımızda</h1><p class="lead">Doğadan gelen tasarımı usta işçilikle yaşam alanlarına taşıyoruz.</p></div></section><section class="section"><div class="container split"><div class="split-img"><img src="/images/urun (5).jpg" alt="Welis Root Wood"></div><div><span class="eyebrow" style="background:#fff;color:var(--brand)">Welis Root Wood</span><h2>Her parça benzersizdir</h2><p class="lead">Doğal ahşabın karakterini koruyarak masa, sehpa, dekoratif ürün ve özel tasarım uygulamalar üretiyoruz. Amacımız dayanıklı, estetik ve zamansız parçalar ortaya çıkarmaktır.</p><p class="lead">Sipariş ve özel proje talepleriniz için WhatsApp üzerinden bize ulaşabilirsiniz.</p><a class="btn btn-primary" href="${site.whatsapp}" target="_blank">WhatsApp Sipariş</a></div></div></section>`);

const contactPage = layout(`İletişim | ${site.name}`, `<section class="page-hero"><div class="container"><h1>İletişime Geçin</h1><p class="lead">Sorularınız, özel projeleriniz ve siparişleriniz için bize ulaşın.</p></div></section><section class="section"><div class="container contact-grid"><a class="contact-card" href="${site.whatsapp}" target="_blank"><strong>WhatsApp</strong><span>${site.phone}</span></a><a class="contact-card" href="${site.instagram}" target="_blank"><strong>Instagram</strong><span>${site.instagramHandle}</span></a><a class="contact-card" href="mailto:${site.email}"><strong>E-posta</strong><span>${site.email}</span></a><div class="contact-card"><strong>Adres</strong><span>${site.address}</span></div></div></section><section class="section"><div class="container"><div class="faq"><div style="padding:34px"><h2>Sık Sorulan Sorular</h2><p class="lead"><strong>Özel tasarım yapıyor musunuz?</strong><br>Evet, ölçü ve tasarım isteğine göre özel üretim yapılır.</p><p class="lead"><strong>Türkiye geneline gönderim var mı?</strong><br>Ürün tipine göre lojistik planlaması yapılır.</p><p class="lead"><strong>Fiyatlar neden 0 TL?</strong><br>Ürünler özel üretim olduğu için sipariş ve ölçüye göre fiyatlandırılır.</p></div></div></div></section>`);

rmrf(outDir); mkdir(outDir); copyDir(publicDir, outDir);
for (const [route, html] of [['', home], ['products', productsPage], ['gallery', galleryPage], ['about', aboutPage], ['contact', contactPage]]) {
  const dir = path.join(outDir, route); mkdir(dir); fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
}
console.log(`Static site generated: ${outDir}`);
console.log(`Products: ${products.length}`);
