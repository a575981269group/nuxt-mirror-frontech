/* Frontech 镜像站公共修复补丁：懒加载、图片 alt、可访问名称、对比度、搜索反馈、语言/外链归一 */
(function () {
  'use strict';

  function textFrom(el) { return (el && el.textContent || '').replace(/\s+/g, ' ').trim(); }
  function visible(el) {
    if (!el) return false;
    var r = el.getBoundingClientRect();
    return Boolean(r.width || r.height) && el.offsetParent !== null;
  }
  function stripUrl(u) {
    return String(u || '').trim()
      .replace(/^url\(\s*/i, '').replace(/\s*\)\s*$/, '').replace(/^["']|["']$/g, '');
  }

  function injectCss() {
    if (document.getElementById('mirror-a11y-css')) return;
    var style = document.createElement('style');
    style.id = 'mirror-a11y-css';
    style.textContent = [
      '.unit-form__label,.unit-form__label-text,.col-form-label{color:#444 !important}',
      '.unit-list__date-yyyy,.unit-list__date-mm,.unit-list__date-dd,.unit-list__date span{color:#555 !important}',
      '.active[show-line-height="true"] .unit-nav_name,.unit-nav.active .unit-nav_name{color:#fff !important}',
      '.pl-2{color:#fff !important;text-decoration:underline !important}',
      'span[data-mce-style="font-weight: bold;"]{color:#fff !important}',
      '.unit-header-search__results{padding:12px 16px;border-top:1px solid #eee}',
      '.unit-header-search__results a{display:block;padding:8px 0;color:#16233a;text-decoration:none}',
      '.unit-header-search__empty{padding:12px 16px;color:#555;font-size:14px}'
    ].join('');
    document.head.appendChild(style);
  }

  function fixViewport() {
    var vp = document.querySelector('meta[name="viewport"]');
    if (!vp) return;
    var c = (vp.getAttribute('content') || '')
      .replace(/user-scalable=no,?\s*/i, '').replace(/maximum-scale=[^,]+,?\s*/i, '');
    vp.setAttribute('content', c);
  }

  function nearestName(el) {
    var anchor = el && el.closest ? el.closest('a') : null;
    var t = anchor && (anchor.getAttribute('title') || textFrom(anchor)) || '';
    if (!t) {
      var node = el;
      for (var k = 0; k < 4 && node; k++) {
        node = node.parentElement;
        if (!node || !node.querySelector) break;
        var h = node.querySelector('h1,h2,h3,h4,[class*="title"],[class*="name"]');
        if (h && textFrom(h)) { t = textFrom(h); break; }
      }
    }
    return t;
  }

  var lazyIO = null;
  if ('IntersectionObserver' in window) {
    lazyIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var rect = el.getBoundingClientRect();
        /* 隐藏或尚未布局（0 尺寸）的元素先不加载，避免全部堆在视口原点被一次性加载；保持观察等其真正可见 */
        if (!rect.width && !rect.height) return;
        lazyIO.unobserve(el);
        if (el.tagName === 'IMG') loadImage(el);
        else loadBackground(el);
      });
    }, { rootMargin: '150px 0px' });
  }

  function lazySrc(img) {
    var attrs = ['data-src', 'data-original', 'data-lazy-src', 'lazy-src', 'data-echo', 'data-img'];
    for (var k = 0; k < attrs.length; k++) {
      var s = img.getAttribute(attrs[k]);
      if (s) return stripUrl(s);
    }
    return '';
  }

  function loadImage(img) {
    if (!img.getAttribute('src')) {
      var s = lazySrc(img);
      if (s) img.src = s;
    }
    if (!img.getAttribute('srcset')) {
      var ss = img.getAttribute('data-srcset') || img.getAttribute('data-lazy-srcset');
      if (ss) img.srcset = ss;
    }
  }

  function loadBackground(e) {
    var s = stripUrl(e.getAttribute('lazy-src') || '');
    if (s && !e.style.backgroundImage) e.style.backgroundImage = 'url("' + s + '")';
  }

  function observeLazy(el) {
    if (lazyIO) lazyIO.observe(el);
    else if (el.tagName === 'IMG') loadImage(el);
    else loadBackground(el);
  }

  function fillImages() {
    document.querySelectorAll('img').forEach(function (img) {
      normalizeAlt(img);
      var lazy = lazySrc(img) || img.getAttribute('data-srcset') || img.getAttribute('data-lazy-srcset');
      if (!img.getAttribute('src') && lazy) observeLazy(img);
    });
    document.querySelectorAll('[lazy-src]:not(img)').forEach(observeLazy);
  }

  function normalizeAlt(img) {
    if (img.getAttribute('aria-hidden') === 'true' || img.getAttribute('role') === 'presentation') return;
    var src = img.currentSrc || img.getAttribute('src') || img.getAttribute('lazy-src') || '';
    var cls = img.className || '';
    var anchor = img.closest('a');
    var isLogo = /logo/i.test(cls + ' ' + src) || (anchor && /\/$|\/frontech\/?$/.test(anchor.getAttribute('href') || ''));
    if (/noDate|flags-sprite|\/icon|iconfont/i.test(src) || (isLogo && !nearestName(img))) {
      img.setAttribute('aria-hidden', 'true');
      img.setAttribute('alt', '');
      if (anchor && !anchor.getAttribute('aria-label')) anchor.setAttribute('aria-label', 'Frontech Brake home');
      return;
    }
    var alt = img.getAttribute('alt');
    if (alt == null || !alt.trim()) {
      var name = nearestName(img);
      img.setAttribute('alt', name || 'Frontech brake pads and discs product image');
    }
  }

  function fixAnchors() {
    document.querySelectorAll('a[href]').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      if (/^https?:\/\/(www\.)?frontech\.com\//i.test(href)) {
        var internal = href.replace(/^https?:\/\/(www\.)?frontech\.com\//i, '/frontech/');
        internal = internal
          .replace(/^\/frontech\/[a-z]{2}\/login\.html$/i, '/frontech/login.html')
          .replace(/^\/frontech\/[a-z]{2}\/register\.html$/i, '/frontech/register.html');
        a.setAttribute('href', internal);
      }
      var img = a.querySelector('img');
      var name = a.getAttribute('aria-label') || a.getAttribute('aria-labelledby') || a.title || textFrom(a) || (img && img.alt) || '';
      if (name) return;
      var cls = (a.className || '') + ' ' + (img ? img.className : '');
      if (/whatsapp/i.test(cls)) a.setAttribute('aria-label', 'WhatsApp');
      else if (/facebook/i.test(cls)) a.setAttribute('aria-label', 'Facebook');
      else if (/linkedin/i.test(cls)) a.setAttribute('aria-label', 'LinkedIn');
      else if (/youtube/i.test(cls)) a.setAttribute('aria-label', 'YouTube');
      else if (/instagram/i.test(cls)) a.setAttribute('aria-label', 'Instagram');
      else if (/tiktok/i.test(cls)) a.setAttribute('aria-label', 'TikTok');
      else if (/twitter|x-com/i.test(cls)) a.setAttribute('aria-label', 'X (Twitter)');
      else a.setAttribute('aria-label', nearestName(a) || 'Frontech Brake website link');
    });
  }

  function fixInputs() {
    const consent = { website: 'Website consent', statistical: 'Statistical consent', advertisement: 'Advertisement consent', performance: 'Performance consent', preformance: 'Performance consent' };
    document.querySelectorAll('input,select,textarea').forEach(function (el) {
      if (el.type === 'hidden') return;
      var label = el.labels && el.labels[0];
      var name = el.getAttribute('aria-label') || (label && textFrom(label)) || el.getAttribute('aria-labelledby') || '';
      if (name) return;
      var group = el.closest('.custom-control,.custom-checkbox,.form-check,.unit-form__item-inner,.unit-form__item,form,[class*="search"]');
      var lt = group && group.querySelector('.custom-control-label,label,.unit-form__label-text,[title]');
      name = (lt && (lt.getAttribute('title') || textFrom(lt))) || el.getAttribute('data-title') || el.placeholder || '';
      if (!name && /checkbox|radio/.test(el.type)) name = consent[el.value] || 'Consent option';
      if (!name && /search/i.test(el.className + ' ' + el.placeholder)) name = 'Search';
      if (name) el.setAttribute('aria-label', name.replace(/\s+/g, ' ').trim());
    });
  }

  function fillColor(e, c) { e.style.color = c; e.style.webkitTextFillColor = c; }
  function neutralizeDates() {
    document.querySelectorAll('.unit-list__date').forEach(function (e) {
      e.setAttribute('aria-hidden', 'true'); e.textContent = '';
    });
  }

  function _parseColor(c) {
    var m = String(c || '').match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    var p = m[1].split(',').map(function (x) { return parseFloat(x); });
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  }
  function _effBg(el) {
    var stack = [], n = el;
    while (n && n.nodeType === 1) {
      var c = _parseColor(getComputedStyle(n).backgroundColor);
      if (c && c.a > 0) { stack.push(c); if (c.a >= 0.999) break; }
      n = n.parentElement;
    }
    var r = 255, g = 255, b = 255;
    for (var i = stack.length - 1; i >= 0; i--) {
      var k = stack[i];
      r = k.r * k.a + r * (1 - k.a); g = k.g * k.a + g * (1 - k.a); b = k.b * k.a + b * (1 - k.a);
    }
    return { r: r, g: g, b: b };
  }
  function _lum(c) {
    function ch(v) { v = v / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
    return 0.2126 * ch(c.r) + 0.7152 * ch(c.g) + 0.0722 * ch(c.b);
  }
  function _ratio(a, b) {
    var l1 = _lum(a), l2 = _lum(b);
    if (l1 < l2) { var t = l1; l1 = l2; l2 = t; }
    return (l1 + 0.05) / (l2 + 0.05);
  }
  /* 按实际背景亮度自适应设置 .text_ellipsis / .unit-list__text-inner 文字色（深底用白、浅底用深灰） */
  function dynamicTextContrast() {
    var els = document.querySelectorAll('.text_ellipsis,.unit-list__text-inner');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!visible(el)) continue;
      var bg = _effBg(el);
      var fg = _parseColor(getComputedStyle(el).color) || { r: 77, g: 77, b: 77, a: 1 };
      var target = _lum(bg) < 0.35 ? '#ffffff' : '#333333';
      el.style.setProperty('color', target, 'important');
      var kids = el.querySelectorAll('span,a,div,p');
      for (var j = 0; j < kids.length; j++) kids[j].style.setProperty('color', target, 'important');
    }
  }

  function inlineContrast() {
    document.querySelectorAll('.unit-list__date-yyyy,.unit-list__date-mm,.unit-list__date-dd').forEach(function (e) { fillColor(e, '#555'); });
    document.querySelectorAll('.unit-form__label,.col-form-label').forEach(function (e) { fillColor(e, '#444'); });
    document.querySelectorAll('a.pl-2').forEach(function (e) { fillColor(e, '#fff'); e.style.textDecoration = 'underline'; });
    document.querySelectorAll('span[data-mce-style="font-weight: bold;"]').forEach(function (e) { fillColor(e, '#fff'); });
    try { dynamicTextContrast(); } catch (e) {}
  }

  function fixIframes() {
    document.querySelectorAll('iframe').forEach(function (f) {
      if (!f.getAttribute('title')) f.setAttribute('title', /map/i.test(f.className || '') ? 'Company location map' : 'Embedded content');
    });
  }

  function spacing() {
    document.querySelectorAll('a.pl-2, a[class*="pl-"]').forEach(function (a) {
      var prev = a.previousSibling;
      if (prev && prev.nodeType === 3) {
        if (!/\s$/.test(prev.nodeValue)) prev.nodeValue = prev.nodeValue + ' ';
      } else if (prev) {
        a.parentNode.insertBefore(document.createTextNode(' '), a);
      }
    });
  }

  function fixAuthPage() {
    if (!/login\.html|register\.html/.test(location.pathname)) return;
    if (document.title.trim()) return;
    var isLogin = /login\.html/.test(location.pathname);
    var t = isLogin ? 'Log in' : 'Register';
    document.title = t + ' - Frontech Brake';
    var h = document.querySelector('h1');
    if (!h) {
      h = document.createElement('h1');
      h.style.cssText = 'margin:90px auto 10px;max-width:380px;text-align:center;font-size:24px;color:#16233a';
      var main = document.querySelector('main') || document.body;
      main.insertBefore(h, main.firstChild);
    }
    if (!h.textContent.trim()) h.textContent = t;
  }

  /* ---------- 站内搜索反馈 ---------- */
  function searchBox() {
    return document.querySelector('.unit-header-search__modal, .unit-header-menu__search, [class*="search-result"]');
  }

  function renderResults(term) {
    var products = (window.__WP_PRODUCTS || []).filter(function (p) {
      return p.title && p.title.toLowerCase().indexOf(term.toLowerCase()) >= 0;
    });
    var box = searchBox();
    var list = box && box.querySelector('.unit-header-search__results');
    if (!list) {
      list = document.createElement('div');
      list.className = 'unit-header-search__results search-result-list';
      if (box) box.appendChild(list); else document.body.appendChild(list);
    }
    list.innerHTML = '';
    if (products.length) {
      products.slice(0, 8).forEach(function (p) {
        var a = document.createElement('a');
        a.href = '/frontech/' + p.href.replace(/^\//, '');
        a.textContent = p.title;
        list.appendChild(a);
      });
    } else {
      var empty = document.createElement('div');
      empty.className = 'unit-header-search__empty';
      empty.textContent = 'No results found for “' + term + '”.';
      list.appendChild(empty);
    }
  }

  function doSearch() {
    var input = Array.prototype.slice.call(document.querySelectorAll(
      '.unit-header-search__modal-input,.unit-header-search__input,.unit-header-menu__search-input')).find(visible);
    if (!input) return;
    var term = input.value.trim();
    if (!term) return;
    var url = location.pathname + '?q=' + encodeURIComponent(term);
    history.pushState(null, '', url);
    renderResults(term);
  }

  function wireSearch() {
    if (window.__mirrorSearchWired) return;
    window.__mirrorSearchWired = true;
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.unit-header-search__btn,.unit-header-search__modal-btn,.unit-header-menu__search-btn');
      if (btn) { e.preventDefault(); doSearch(); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      var input = e.target.closest && e.target.closest('.unit-header-search__modal-input,.unit-header-search__input,.unit-header-menu__search-input');
      if (input) { e.preventDefault(); doSearch(); }
    });
  }

  function once(key, fn) {
    if (window[key]) return;
    window[key] = true;
    try { fn(); } catch (e) { /* 单阶段失败不阻断其余修复 */ }
  }

  function fix() {
    once('__mirrorCss', injectCss);
    once('__mirrorViewport', fixViewport);
    once('__mirrorAnchors', fixAnchors);
    once('__mirrorInputs', fixInputs);
    once('__mirrorIframes', fixIframes);
    once('__mirrorSpacing', spacing);
    once('__mirrorAuth', fixAuthPage);
    once('__mirrorSearch', wireSearch);
    try { fillImages(); } catch (e) {}
    once('__mirrorDates', neutralizeDates);
    try { inlineContrast(); } catch (e) {}
  }

  if (document.readyState !== 'loading') fix();
  else document.addEventListener('DOMContentLoaded', fix);
  window.addEventListener('load', fix);
  window.addEventListener('scroll', function () { clearTimeout(window.__mirrorFix); window.__mirrorFix = setTimeout(fix, 200); }, { passive: true });
  document.addEventListener('wp-catalog-loaded', fix);
  document.addEventListener('wp-product-loaded', fix);
  setTimeout(fix, 1200);
  setTimeout(fix, 3000);
  setInterval(function () { try { inlineContrast(); neutralizeDates(); } catch (e) {} }, 1500);
})();
