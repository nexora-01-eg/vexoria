/* ══════════════════════════════════════════════════════════
   VEXORIA — upgrade layer: engraved plate art system
   One visual family for 60 system covers, 12 domain emblems,
   the hero architecture plate and the article marks.
   ══════════════════════════════════════════════════════════ */
(function(){
  var TAU = Math.PI * 2;
  var G  = function(o){ return 'rgba(196,154,60,' + Math.min(o*1.5,0.96).toFixed(3) + ')'; };
  var GB = function(o){ return 'rgba(245,216,120,' + o + ')'; };
  var CR = function(o){ return 'rgba(248,243,234,' + o + ')'; };

  function hash(s){
    var h = 2166136261;
    for (var i=0;i<s.length;i++){ h ^= s.charCodeAt(i); h = Math.imul(h,16777619); }
    return Math.abs(h) || 7;
  }
  function rng(seed){
    var s = seed % 2147483647; if (s <= 0) s += 2147483646;
    return function(){ s = s * 16807 % 2147483647; return (s - 1) / 2147483646; };
  }
  function n2(v){ return Math.round(v*10)/10; }
  function pt(cx,cy,r,a){ return [cx + r*Math.cos(a), cy + r*Math.sin(a)]; }
  function line(x1,y1,x2,y2,o,w){
    return '<line x1="'+n2(x1)+'" y1="'+n2(y1)+'" x2="'+n2(x2)+'" y2="'+n2(y2)+'" stroke="'+G(o)+'" stroke-width="'+(w||1)+'"/>';
  }
  function circ(cx,cy,r,o,w){
    return '<circle cx="'+n2(cx)+'" cy="'+n2(cy)+'" r="'+n2(r)+'" fill="none" stroke="'+G(o)+'" stroke-width="'+(w||1)+'"/>';
  }
  function dot(cx,cy,r,o,c){
    return '<circle cx="'+n2(cx)+'" cy="'+n2(cy)+'" r="'+r+'" fill="'+(c||G(o))+'"/>';
  }
  function pth(d,o,w,fill){
    return '<path d="'+d+'" fill="'+(fill||'none')+'" stroke="'+G(o)+'" stroke-width="'+(w||1)+'" stroke-linejoin="round" stroke-linecap="round"/>';
  }
  function poly(pts,o,w,close){
    var d = 'M' + pts.map(function(p){return n2(p[0])+' '+n2(p[1]);}).join('L');
    return pth(d + (close?'Z':''), o, w);
  }

  /* ── the 12 domain motifs, drawn in a 200×200 box ──────── */
  function motif(di, n, seed){
    var R = 86, s = '', i, k, a, p, p2, x, y;
    var rand = rng(seed);
    switch(di){

    case 0: /* Mind & Thinking — nested hex lattice */
      var rot = n * 6 * Math.PI/180;
      var rings = 3 + (n % 3);
      for (k=0;k<rings;k++){
        var rr = R - k*17, hp = [];
        for (i=0;i<6;i++){ a = rot + i*TAU/6; hp.push(pt(100,100,rr,a)); }
        s += poly(hp, 0.34 - k*0.055, k===0?1.1:0.9, true);
      }
      for (i=0;i<6;i++){ a = rot + i*TAU/6; p = pt(100,100,R,a); s += line(100,100,p[0],p[1],0.13,0.8); }
      s += circ(100,100,4+n,0.5,0.9) + dot(100,100,2.2,0,GB(.9));
      p = pt(100,100,R,rot + (n%6)*TAU/6); s += dot(p[0],p[1],3.2,0,GB(.95));
      break;

    case 1: /* Psychology — interlocking circles + nodes */
      var cnt = 3 + (n % 2), rad = 52, off = 26;
      for (k=0;k<cnt;k++){
        a = -Math.PI/2 + k*TAU/cnt + n*0.18;
        p = pt(100,100,off,a);
        s += circ(p[0],p[1],rad, 0.30 - k*0.03, 1);
      }
      for (k=0;k<cnt;k++){
        a = -Math.PI/2 + k*TAU/cnt + n*0.18 + TAU/(cnt*2);
        p = pt(100,100,off + rad*0.62,a);
        s += dot(p[0],p[1],1.9,0,G(.7));
      }
      s += circ(100,100,R,0.10,0.8) + dot(100,100,2.6,0,GB(.9));
      break;

    case 2: /* Self Development — ascending arcs */
      var arcN = 3 + (n % 3);
      for (k=0;k<arcN;k++){
        var r2 = R - k*15, cy2 = 100 + k*11;
        s += pth('M' + n2(100-r2) + ' ' + n2(cy2) + 'A' + n2(r2) + ' ' + n2(r2) + ' 0 0 1 ' + n2(100) + ' ' + n2(cy2-r2), 0.34 - k*0.05, 1.05);
        s += dot(100, cy2 - r2, 2, 0, k===arcN-1?GB(.9):G(.5));
      }
      s += line(100, 100 - R, 100, 100 + R*0.5, 0.12, 0.8);
      s += dot(100,100,2.4,0,GB(.85));
      break;

    case 3: /* Mental Strength — pillar under load */
      var w = 26, ticks = 3 + (n % 3);
      s += poly([[100,100-R],[100+w,100-R*0.45],[100,100+R*0.55],[100-w,100-R*0.45]], 0.4, 1.1, true);
      s += poly([[100,100-R+18],[100+w-11,100-R*0.45],[100,100+R*0.55-22],[100-w+11,100-R*0.45]], 0.18, 0.9, true);
      for (k=0;k<ticks;k++){
        y = 100 - R*0.42 + k*15;
        s += line(100-w-16, y, 100-w-5, y, 0.22, 0.9);
        s += line(100+w+5, y, 100+w+16, y, 0.22, 0.9);
      }
      s += line(100, 100-R-18, 100, 100-R, 0.4, 1) + dot(100,100-R-21,2.4,0,GB(.9));
      s += dot(100,100,2.4,0,GB(.85));
      break;

    case 4: /* Productivity — tick dial + wedge */
      var total = 24;
      for (k=0;k<total;k++){
        a = -Math.PI/2 + k*TAU/total;
        var long = k % 6 === 0;
        p  = pt(100,100, R, a);
        p2 = pt(100,100, R - (long?16:8), a);
        s += line(p[0],p[1],p2[0],p2[1], long?0.42:0.18, long?1.1:0.8);
      }
      s += circ(100,100,R,0.10,0.8) + circ(100,100,R*0.34,0.22,0.9);
      var a0 = -Math.PI/2 + (n%6)*TAU/12, a1 = a0 + TAU/12 * (1 + (n%3));
      var pa = pt(100,100,R*0.82,a0), pb = pt(100,100,R*0.82,a1);
      s += pth('M'+n2(pa[0])+' '+n2(pa[1])+'A'+n2(R*0.82)+' '+n2(R*0.82)+' 0 0 1 '+n2(pb[0])+' '+n2(pb[1]), 0.55, 1.6);
      s += line(100,100, pt(100,100,R*0.62,a1)[0], pt(100,100,R*0.62,a1)[1], 0.5, 1.3);
      s += dot(100,100,2.6,0,GB(.9));
      break;

    case 5: /* Success & Goals — target + arrow */
      var tr = 3 + (n % 3);
      for (k=0;k<tr;k++){ s += circ(100,100, R - k*(R/tr), 0.32 - k*0.06, k===0?1.1:0.9); }
      s += dot(100,100,3,0,GB(.9));
      var ax = 100 + R*0.72, ay = 100 - R*0.72;
      s += line(100 - R*0.9, 100 + R*0.9, ax, ay, 0.6, 1.4);
      s += pth('M'+n2(ax-16)+' '+n2(ay+2)+'L'+n2(ax)+' '+n2(ay)+'L'+n2(ax-2)+' '+n2(ay+16), 0.6, 1.3);
      s += line(100 - R*0.9 + 12, 100 + R*0.9, 100 - R*0.9 + 22, 100 + R*0.9 - 10, 0.35, 1);
      break;

    case 6: /* Wealth & Money — rising bars + coins */
      var bars = 5;
      for (k=0;k<bars;k++){
        var bw = R*1.5 - k*R*0.2, by = 100 + R*0.55 - k*20;
        s += line(100 - bw/2, by, 100 + bw/2, by, 0.34 + k*0.04, k===bars-1?1.6:1.1);
      }
      for (k=0;k<3+(n%3);k++){
        p = pt(100,100, R*0.78, -Math.PI/2 + 0.5 + k*0.32);
        s += circ(p[0],p[1], 6, 0.45, 1);
      }
      s += line(100, 100 + R*0.55, 100, 100 - R*0.75, 0.12, 0.8);
      s += dot(100, 100 + R*0.55, 2.4, 0, GB(.85));
      break;

    case 7: /* Relationships — two rings + nodes */
      var sep = 20 + (n%3)*7;
      s += circ(100-sep,100, R*0.66, 0.36, 1.1);
      s += circ(100+sep,100, R*0.66, 0.36, 1.1);
      var nodes = 2 + (n % 3);
      for (k=0;k<nodes;k++){
        a = -Math.PI/2 + k*TAU/nodes + n*0.3;
        p  = pt(100-sep,100,R*0.66,a); s += dot(p[0],p[1],2,0,G(.7));
        p2 = pt(100+sep,100,R*0.66,a+0.5); s += dot(p2[0],p2[1],2,0,G(.7));
      }
      s += line(100-sep,100,100+sep,100,0.14,0.8);
      s += dot(100,100,2.8,0,GB(.9));
      break;

    case 8: /* Power & Influence — pyramid + rays */
      s += poly([[100,100-R],[100+R*0.72,100+R*0.62],[100-R*0.72,100+R*0.62]], 0.42, 1.1, true);
      s += poly([[100,100-R+26],[100+R*0.44,100+R*0.62],[100-R*0.44,100+R*0.62]], 0.16, 0.9, true);
      for (k=0;k<5+(n%3);k++){
        a = -Math.PI/2 + (k - 2)*0.22;
        p = pt(100,100-R,R*0.85,a);
        s += line(100,100-R,p[0],p[1],0.2,0.9);
      }
      s += dot(100,100-R,3,0,GB(.95));
      break;

    case 9: /* Psychological Balance — beam + pans */
      var tilt = (n%3 - 1) * 0.12;
      var lx = 100 - R*0.86*Math.cos(tilt), ly = 100 - R*0.86*Math.sin(tilt);
      var rx2 = 100 + R*0.86*Math.cos(tilt), ry2 = 100 + R*0.86*Math.sin(tilt);
      s += line(lx,ly,rx2,ry2,0.45,1.2);
      s += poly([[100,100+R*0.5],[100-R*0.22,100+R*0.62],[100+R*0.22,100+R*0.62]], 0.2, 0.9, true);
      s += line(100,100+R*0.05,100,100+R*0.5,0.3,1);
      s += pth('M'+n2(lx-18)+' '+n2(ly+18)+'A18 18 0 0 0 '+n2(lx+18)+' '+n2(ly+18), 0.35, 1);
      s += pth('M'+n2(rx2-18)+' '+n2(ry2+18)+'A18 18 0 0 0 '+n2(rx2+18)+' '+n2(ry2+18), 0.35, 1);
      s += line(lx,ly,lx,ly+18,0.22,0.8) + line(rx2,ry2,rx2,ry2+18,0.22,0.8);
      s += circ(100,100+R*0.05,5,0.3,0.9) + dot(100,100+R*0.05,2.2,0,GB(.9));
      break;

    case 10: /* Learning & Skills — chevrons + spines */
      var ch = 3 + (n % 3);
      for (k=0;k<ch;k++){
        y = 100 - R*0.5 + k*20;
        s += poly([[100-30, y],[100, y-16],[100+30, y]], 0.4 - k*0.06, 1.05);
      }
      s += line(100-R*0.8, 100-R*0.55, 100-R*0.8, 100+R*0.7, 0.22, 1);
      s += line(100+R*0.8, 100-R*0.55, 100+R*0.8, 100+R*0.7, 0.22, 1);
      s += circ(100, 100+R*0.72, 4, 0.35, 0.9) + dot(100,100+R*0.72,2.2,0,GB(.9));
      break;

    case 11: /* Energy & Life Philosophy — sunburst + orbits */
      var rays = 10 + (n % 4);
      for (k=0;k<rays;k++){
        a = k*TAU/rays;
        p  = pt(100,100, R*0.52, a);
        p2 = pt(100,100, R*0.52 + (k%2?14:26), a);
        s += line(p[0],p[1],p2[0],p2[1], k%2?0.32:0.18, 0.9);
      }
      s += circ(100,100,R*0.52,0.35,1);
      for (k=0;k<2;k++){
        var ang = (n*14 + k*62) * Math.PI/180;
        s += '<ellipse cx="100" cy="100" rx="'+n2(R)+'" ry="'+n2(R*0.44)+'" fill="none" stroke="'+G(0.20-k*0.06)+'" stroke-width="0.9" transform="rotate('+n2(ang)+' 100 100)"/>';
      }
      s += dot(100,100,3,0,GB(.95));
      break;
    }
    return s;
  }

  /* ── frame with the same corner brackets as the brand mark ─ */
  function corner(x,y,dx,dy){
    var rx = dx>0 ? x+7 : x-13, ry = dy>0 ? y+7 : y-13;
    return '<path d="M'+n2(x+dx*30)+' '+n2(y)+'H'+n2(x)+'V'+n2(y+dy*30)+'" fill="none" stroke="'+G(.44)+'" stroke-width="1"/>'
         + '<rect x="'+n2(rx)+'" y="'+n2(ry)+'" width="6" height="6" fill="none" stroke="'+G(.3)+'" stroke-width="0.8"/>';
  }
  function frame(W,H){
    var o = '';
    o += '<rect x="12.5" y="12.5" width="'+(W-25)+'" height="'+(H-25)+'" fill="none" stroke="'+G(.26)+'" stroke-width="1"/>';
    o += '<rect x="20.5" y="20.5" width="'+(W-41)+'" height="'+(H-41)+'" fill="none" stroke="'+G(.09)+'" stroke-width="1"/>';
    o += corner(12.5,12.5,1,1) + corner(W-12.5,12.5,-1,1) + corner(12.5,H-12.5,1,-1) + corner(W-12.5,H-12.5,-1,-1);
    return o;
  }

  function wrapName(name, maxChars, maxLines){
    var words = name.split(' '), lines = [], cur = '';
    for (var i=0;i<words.length;i++){
      var t = cur ? cur + ' ' + words[i] : words[i];
      if (t.length > maxChars && cur){ lines.push(cur); cur = words[i]; }
      else cur = t;
    }
    if (cur) lines.push(cur);
    if (lines.length > maxLines){
      lines = lines.slice(0, maxLines);
      lines[maxLines-1] = lines[maxLines-1].replace(/[ ,]+$/,'') + '…';
    }
    return lines;
  }
  function esc(t){ return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  /* ── one system cover: 400 × 500 plate ─────────────────── */
  function makeCoverSVG(di, pi, name, domainEn){
    var W = 400, H = 500, uid = 'p' + di + '_' + pi;
    var seed = hash(name + '|' + di + '|' + pi);
    var lines = wrapName(name, 26, 2);
    var total = (typeof DOMAINS !== 'undefined' && DOMAINS[di]) ? DOMAINS[di].count : 5;
    var idx = ('0' + (pi+1)).slice(-2), tot = ('0' + total).slice(-2);
    var nameY = lines.length > 1 ? 384 : 396;

    var s = '<svg viewBox="0 0 '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+esc(name)+'">';
    s += '<defs>';
    s += '<linearGradient id="g'+uid+'" x1="0" y1="0" x2="1" y2="1">'
       + '<stop offset="0" stop-color="#8a6624"/><stop offset="0.42" stop-color="#e8c060"/>'
       + '<stop offset="0.62" stop-color="#f7e29a"/><stop offset="1" stop-color="#b8892f"/></linearGradient>';
    s += '<radialGradient id="r'+uid+'" cx="0.5" cy="0.4" r="0.62">'
       + '<stop offset="0" stop-color="rgba(196,154,60,0.14)"/><stop offset="1" stop-color="rgba(196,154,60,0)"/></radialGradient>';
    s += '</defs>';
    s += '<rect width="'+W+'" height="'+H+'" fill="#080604"/>';
    s += '<rect width="'+W+'" height="'+H+'" fill="url(#r'+uid+')"/>';

    s += frame(W,H);

    /* domain line */
    s += '<text x="200" y="62" text-anchor="middle" font-family="EB Garamond,Georgia,serif" font-size="8.5" '
       + 'letter-spacing="3.6" fill="'+G(.62)+'">'+esc(domainEn.toUpperCase())+'</text>';
    s += '<line x1="176" y1="76" x2="224" y2="76" stroke="'+G(.28)+'" stroke-width="0.8"/>';

    /* the motif */
    var rot = (seed % 41) - 20, sc = 1.0 + ((seed >> 3) % 5) * 0.022;
    var coreGlyph = (function(){
      var kind = pi % 4, r0 = 17, d = '', i2, p3, pts = [];
      if (kind === 0) return circ(100,100,r0,0.55,1.1) + dot(100,100,3,0,GB(.85));
      var sides = kind === 1 ? 3 : (kind === 2 ? 4 : 5);
      for (i2=0;i2<sides;i2++){ pts.push(pt(100,100,r0,-Math.PI/2 + i2*TAU/sides)); }
      d = 'M' + pts.map(function(q){return n2(q[0])+' '+n2(q[1]);}).join('L') + 'Z';
      return pth(d,0.55,1.1) + dot(100,100,2.6,0,GB(.85));
    })();
    s += '<g transform="translate(100,158)"><g transform="translate(100,100) scale('+n2(sc)+') rotate('+rot+')">'
       + '<g transform="translate(-100,-100)">' + motif(di, pi, seed) + coreGlyph + '</g></g></g>';
    /* one signal dot per system, unique angle */
    var sa = -Math.PI/2 + ((seed >> 5) % 360) * Math.PI/180;
    var sp = pt(200, 258, 104, sa);
    s += '<circle cx="'+n2(sp[0])+'" cy="'+n2(sp[1])+'" r="2.2" fill="'+GB(.92)+'"/>';

    /* system name */
    s += '<line x1="152" y1="'+(nameY-34)+'" x2="248" y2="'+(nameY-34)+'" stroke="'+G(.24)+'" stroke-width="0.8"/>';
    for (var i=0;i<lines.length;i++){
      s += '<text x="200" y="'+(nameY + i*23)+'" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" '
         + 'font-size="22" font-weight="500" fill="'+CR(.95)+'">'+esc(lines[i])+'</text>';
    }
    /* footer index */
    s += '<text x="200" y="'+(H-34)+'" text-anchor="middle" font-family="EB Garamond,Georgia,serif" font-size="8" '
       + 'letter-spacing="3" fill="'+G(.5)+'">VEXORIA · SYSTEM '+idx+' / '+tot+'</text>';
    s += '</svg>';
    return s;
  }

  /* ── 12 domain emblems (200×200 → scales anywhere) ─────── */
  function domainEmblem(di){
    var seed = hash('domain' + di);
    return '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
      + '<circle cx="100" cy="100" r="94" fill="none" stroke="'+G(.34)+'" stroke-width="1"/>'
      + '<circle cx="100" cy="100" r="86" fill="none" stroke="'+G(.12)+'" stroke-width="0.8"/>'
      + motif(di, di % 3, seed)
      + '</svg>';
  }

  /* ── hero: the architecture plate ──────────────────────── */
  function heroPlate(){
    var s = '<figure class="hero-art">';
    s += '<svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg" aria-label="VEXORIA architecture: twelve domains, sixty systems">';
    s += '<defs><radialGradient id="hg" cx="0.5" cy="0.5" r="0.5">'
       + '<stop offset="0" stop-color="rgba(196,154,60,0.16)"/>'
       + '<stop offset="0.6" stop-color="rgba(196,154,60,0.05)"/>'
       + '<stop offset="1" stop-color="rgba(196,154,60,0)"/></radialGradient></defs>';
    s += '<circle cx="300" cy="300" r="290" fill="url(#hg)"/>';

    /* outer ring: 60 ticks, one per system */
    var ticks = '';
    for (var i=0;i<60;i++){
      var a = -Math.PI/2 + i*TAU/60, long = i % 5 === 0;
      var p1 = pt(300,300,272,a), p2 = pt(300,300,272 - (long?22:10),a);
      ticks += '<line x1="'+n2(p1[0])+'" y1="'+n2(p1[1])+'" x2="'+n2(p2[0])+'" y2="'+n2(p2[1])+'" stroke="'+G(long?0.5:0.2)+'" stroke-width="'+(long?1.3:0.9)+'"/>';
    }
    s += '<g class="spin">' + ticks + '<circle cx="300" cy="300" r="272" fill="none" stroke="'+G(.14)+'" stroke-width="1"/></g>';

    /* 12 domain spokes */
    var spokes = '';
    for (var d=0; d<12; d++){
      var ang = -Math.PI/2 + d*TAU/12;
      var q1 = pt(300,300,196,ang), q2 = pt(300,300,250,ang);
      spokes += '<line x1="'+n2(q1[0])+'" y1="'+n2(q1[1])+'" x2="'+n2(q2[0])+'" y2="'+n2(q2[1])+'" stroke="'+G(.26)+'" stroke-width="1"/>';
      spokes += '<circle cx="'+n2(q2[0])+'" cy="'+n2(q2[1])+'" r="4.5" fill="none" stroke="'+G(.55)+'" stroke-width="1"/>';
      spokes += '<circle cx="'+n2(q2[0])+'" cy="'+n2(q2[1])+'" r="1.6" fill="'+GB(.85)+'"/>';
    }
    s += '<g class="spin-r">' + spokes + '<circle cx="300" cy="300" r="196" fill="none" stroke="'+G(.10)+'" stroke-width="1"/></g>';

    /* inner rings + core */
    s += '<circle cx="300" cy="300" r="150" fill="none" stroke="'+G(.07)+'" stroke-width="1"/>';
    s += '<circle cx="300" cy="300" r="118" fill="none" stroke="'+G(.2)+'" stroke-width="1"/>';
    s += '<circle cx="300" cy="300" r="112" fill="none" stroke="'+G(.08)+'" stroke-width="1"/>';
    s += '<g transform="translate(200,200) scale(1)">' + motif(0, 1, hash('core')) + '</g>';
    s += '<circle class="pulse" cx="300" cy="300" r="6" fill="'+GB(.9)+'"/>';
    /* the monogram axis */
    s += '</svg>';
    s += '<figcaption>60 SYSTEMS · 12 DOMAINS</figcaption>';
    s += '</figure>';
    return s;
  }

  /* ── small mark for article cards ──────────────────────── */
  function artMark(cat){
    var di = hash(cat) % 12;
    return '<span class="art-mark" aria-hidden="true"><svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">'
      + motif(di, 1, hash(cat)) + '</svg></span>';
  }

  /* ══ WIRE IT IN ══════════════════════════════════════════ */
  if (typeof makeCoverSVG === 'function') window.makeCoverSVG = makeCoverSVG;
  if (typeof DOMAIN_SVGS !== 'undefined' && DOMAIN_SVGS.length){
    for (var i=0;i<DOMAIN_SVGS.length;i++){ DOMAIN_SVGS[i] = domainEmblem(i); }
  }

  function enhance(){
    var hero = document.getElementById('hero');
    if (hero && !hero.querySelector('.hero-art')){
      hero.insertAdjacentHTML('beforeend',
        '<div class="hero-cta">'
        + '<button class="hbtn primary" onclick="showPage(\'products\')">EXPLORE THE 60 SYSTEMS</button>'
        + '<button class="hbtn" onclick="showPage(\'quiz\')">FIND YOUR SYSTEM</button>'
        + '</div>'
        + '<div class="hero-stats">'
        + '<div><b>60</b><span>SYSTEMS</span></div>'
        + '<div><b>12</b><span>DOMAINS</span></div>'
        + '<div><b>2</b><span>LANGUAGES</span></div>'
        + '</div>');
      hero.insertAdjacentHTML('beforeend', heroPlate());
    }

    /* the "hot" badge belongs in the card body, not over the plate */
    var hot = document.querySelectorAll('.prod-card .hot-badge');
    for (var h=0;h<hot.length;h++){
      var body = hot[h].parentNode.querySelector('.prod-body');
      if (body && body.firstChild !== hot[h]) body.insertBefore(hot[h], body.firstChild);
    }

    /* article marks */
    var cards = document.querySelectorAll('#articlesGrid .article-card');
    for (var c=0;c<cards.length;c++){
      if (!cards[c].querySelector('.art-mark')){
        var catEl = cards[c].querySelector('.art-cat');
        cards[c].insertAdjacentHTML('afterbegin', artMark(catEl ? catEl.textContent : 'mind'));
      }
    }

    /* domain jump rail on the systems page */
    var pc = document.getElementById('productsContainer');
    if (pc && !document.querySelector('.dom-rail')){
      var rail = document.createElement('div');
      rail.className = 'dom-rail';
      rail.innerHTML = DOMAINS.map(function(d,ix){
        return '<button class="dom-chip" data-ix="'+ix+'">'+(ix+1<10?'0':'')+(ix+1)+' · '+d.en.toUpperCase()+'</button>';
      }).join('');
      rail.addEventListener('click', function(e){
        var b = e.target.closest('.dom-chip'); if (!b) return;
        var secs = document.querySelectorAll('#productsContainer .domain-sec');
        var t = secs[+b.dataset.ix]; if (t) t.scrollIntoView({behavior:'smooth', block:'start'});
      });
      pc.parentNode.insertBefore(rail, pc);
    }
  }

  /* product page: show the system's own cover */
  if (typeof openProdInner === 'function'){
    var _openProd = window.openProdInner;
    window.openProdInner = function(di, pi){
      _openProd.apply(null, arguments);
      try {
        var wrap = document.querySelector('.prod-inner-wrap');
        if (!wrap) return;
        var old = wrap.querySelector('.pi-cover'); if (old) old.remove();
        var box = document.createElement('div');
        box.className = 'pi-cover';
        var flat = 0;
        for (var k = 0; k < di; k++) flat += DOMAINS[k].count;
        flat += pi;
        var no = ('0' + (flat + 1)).slice(-2);
        box.innerHTML = '<img src="covers/sys-' + no + '.webp" width="800" height="1000" '
          + 'alt="' + PRODUCTS[di][pi].en.replace(/&/g,'&amp;').replace(/"/g,'&quot;') + '">';
        wrap.insertBefore(box, wrap.firstChild);
      } catch(e){ console.warn('cover', e); }
    };
  }

  /* re-run enhancement after every rebuild (language toggle etc.) */
  var _buildAll = window.buildAll;
  window.buildAll = function(){
    _buildAll.apply(null, arguments);
    try { enhance(); } catch(e){ console.warn('enhance', e); }
  };
  if (document.readyState === 'complete') { try { enhance(); } catch(e){} }
})();
