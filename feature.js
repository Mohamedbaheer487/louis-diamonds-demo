/* The loupe: move a jeweller's loupe over real photos of Louis pieces, then brief your own. */
window.FEATURE = (() => {
 const R = { leaf: [['Leaf ring', 'خاتم الأوراق'], 'g3.jpg', 52, 52], bands: [['Three bands', 'ثلاث دبل'], 'g5.jpg', 47, 58], pear: [['Pear solitaire', 'سوليتير كمثرى'], 'g6.jpg', 54, 60], hand: [['Stacked rings', 'خواتم متراكبة'], 'g8.jpg', 52, 40] };
 const MT = { w: ['White gold', 'ذهب أبيض', 'linear-gradient(135deg,#f4f5f6,#aeb4ba)'], y: ['Yellow gold', 'ذهب أصفر', 'linear-gradient(135deg,#f5dc8f,#b98a24)'], r: ['Rose gold', 'ذهب وردي', 'linear-gradient(135deg,#f3cfc0,#b9765e)'], p: ['Platinum', 'بلاتين', 'linear-gradient(135deg,#e6eaee,#8b949e)'] };
 const Z = 2.7;
 return KIT.feat({
  st: { ring: 'leaf', metal: 'w', shape: 'Round' },
  head: [['The loupe', 'العدسة'], ['Look closer. <em>We insist.</em>', 'انظر عن قرب. <em>نحن نصرّ.</em>'], ['Move the loupe over our own pieces. Like one? Start yours from it.', 'حرّك العدسة فوق قطعنا الحقيقية. أعجبتك واحدة؟ ابدأ تصميمك منها.']],
  html: k => `<div class="k-g"><div><div class="k-st ld-s" id="ldS"><img id="ldI" alt=""><div class="ld-l" id="ldL"></div><p class="k-cap"><b id="ldN"></b><span>${k.tx(['Drag the loupe', 'حرّك العدسة'])}</span></p></div>${k.thumbs('ring', Object.entries(R).map(([a, b]) => [a, b[0], b[1]]), 'ld-t')}</div>
   <div class="k-card">${k.lab(['Metal', 'المعدن'])}${k.sw('metal', Object.entries(MT).map(([a, b]) => [a, b, b[2]]))}${k.lab(['Centre stone', 'الحجر الرئيسي'])}${k.seg('shape', [['Round', ['Round', 'دائري']], ['Oval', ['Oval', 'بيضاوي']], ['Pear', ['Pear', 'كمثرى']], ['Emerald', ['Emerald', 'زمردي']], ['Cushion', ['Cushion', 'وسادة']], ['Help', ['Help me choose', 'ساعدوني']]])}<ul class="k-sum" id="ldU"></ul>${k.form({ day: ['Viewing day', 'يوم المعاينة'], times: ['11:30', '13:00', '17:00', '19:00', '21:00'], btn: ['See it in person', 'شاهدها على الطبيعة'] })}</div></div>`,
  draw: (k, key) => {
   const r = R[k.st.ring]; if (!key || key === 'ring') { k.$('#ldI').src = 'media/' + r[1]; k.$('#ldN').textContent = k.tx(r[0]); k.move(r[2], r[3]); }
   k.$('#ldU').innerHTML = `<li><span>${k.tx(['Starting from', 'انطلاقًا من'])}</span><b>${k.tx(r[0])}</b></li><li><span>${k.tx(['Metal', 'المعدن'])}</span><b>${k.tx(MT[k.st.metal])}</b></li>`;
  },
  bind: k => {
   const S = k.$('#ldS'), L = k.$('#ldL'), I = k.$('#ldI');
   k.move = (x, y) => { x = Math.max(4, Math.min(96, x)); y = Math.max(4, Math.min(96, y)); const w = S.clientWidth, h = S.clientHeight, d = L.offsetWidth; L.style.left = x + '%'; L.style.top = y + '%'; L.style.backgroundImage = `url(${I.src})`; const nw = I.naturalWidth || 1500, nh = I.naturalHeight || 2000, s = Math.max(w / nw, h / nh), iw = nw * s, ih = nh * s, ox = (iw - w) / 2, oy = (ih - h) / 2; L.style.backgroundSize = iw * Z + 'px ' + ih * Z + 'px'; L.style.backgroundPosition = `${-((x / 100 * w + ox) * Z - d / 2)}px ${-((y / 100 * h + oy) * Z - d / 2)}px`; k.xy = [x, y]; };
   I.onload = () => k.move(...(k.xy || [50, 50])); const mv = e => { const r = S.getBoundingClientRect(); k.move((e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100); };
   S.onpointermove = e => { if (e.pointerType === 'mouse' || e.buttons) mv(e); }; S.onpointerdown = mv;
  },
  rec: k => ({ services: ['engage'], metal: k.st.metal, shape: k.st.shape === 'Help' ? '' : k.st.shape, occasion: 'Inspired by: ' + R[k.st.ring][0][0] }),
  msg: k => k.tx([`Private viewing. Inspired by ${R[k.st.ring][0][0]}, ${MT[k.st.metal][0]}, stone: ${k.st.shape}`, `معاينة خاصة. مستوحى من ${R[k.st.ring][0][1]}، ${MT[k.st.metal][1]}، الحجر: ${k.st.shape}`])
 });
})();
