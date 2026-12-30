/* =====================================================================
   HIGHSELECT (하이셀렉트) — 현장 갤러리 (바닐라 JS, 외부 라이브러리 없음)
   - [data-gallery="slug"] 컨테이너를 assets/gallery-data.js 로 채웁니다.
   - 썸네일 클릭 → 큰 이미지 교체, 큰 이미지 클릭 → 라이트박스.
   - 사진 목록은 assets/gallery-data.js 한 곳에서 관리합니다.
   ===================================================================== */
(function () {
  'use strict';
  var DATA = window.HS_GALLERIES || {};
  var boxes = Array.prototype.slice.call(document.querySelectorAll('[data-gallery]'));
  if (!boxes.length) return;

  var lb = null, lbDialog, lbImg, lbCap, lbCount, lbPrev, lbNext, lbClose;
  var state = { list: [], index: 0, trigger: null };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function ensureLightbox() {
    if (lb) return;
    lb = el('div', 'hs-lightbox');
    lb.id = 'hsLightbox';
    lb.hidden = true;
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', '현장 사진 크게 보기');

    lbDialog = el('div', 'hs-lightbox__dialog');
    lbDialog.setAttribute('tabindex', '-1');

    lbImg = el('img', 'hs-lightbox__img');
    lbImg.alt = '현장 사진 크게 보기';
    lbImg.decoding = 'async';

    lbClose = el('button', 'hs-lightbox__close');
    lbClose.type = 'button';
    lbClose.setAttribute('aria-label', '사진 닫기');
    lbClose.textContent = '×';

    lbPrev = el('button', 'hs-lightbox__nav hs-lightbox__prev');
    lbPrev.type = 'button';
    lbPrev.setAttribute('aria-label', '이전 사진');
    lbPrev.textContent = '‹';

    lbNext = el('button', 'hs-lightbox__nav hs-lightbox__next');
    lbNext.type = 'button';
    lbNext.setAttribute('aria-label', '다음 사진');
    lbNext.textContent = '›';

    var bar = el('div', 'hs-lightbox__bar');
    lbCap = el('span', 'hs-lightbox__cap');
    lbCount = el('span', 'hs-lightbox__count');
    bar.appendChild(lbCap);
    bar.appendChild(lbCount);

    lbDialog.appendChild(lbClose);
    lbDialog.appendChild(lbPrev);
    lbDialog.appendChild(lbImg);
    lbDialog.appendChild(lbNext);
    lbDialog.appendChild(bar);
    lb.appendChild(lbDialog);
    document.body.appendChild(lb);

    lbClose.addEventListener('click', closeLightbox);
    lbPrev.addEventListener('click', function () { step(-1); });
    lbNext.addEventListener('click', function () { step(1); });
    lb.addEventListener('click', function (e) {
      if (e.target === lb) closeLightbox();
    });
  }

  function renderLightbox() {
    var p = state.list[state.index];
    if (!p) return;
    lbImg.src = p.src;
    lbImg.alt = p.alt || '';
    lbCap.textContent = (p.site ? p.site + ' · ' : '') + (p.credit || '');
    var multi = state.list.length > 1;
    lbCount.textContent = (state.index + 1) + ' / ' + state.list.length;
    lbPrev.hidden = !multi;
    lbNext.hidden = !multi;
  }

  function openLightbox(list, index, trigger) {
    ensureLightbox();
    state.list = list;
    state.index = index || 0;
    state.trigger = trigger || null;
    renderLightbox();
    document.body.classList.add('hs-lightbox-open');
    lb.hidden = false;
    lbClose.focus();
  }

  function closeLightbox() {
    if (!lb) return;
    lb.hidden = true;
    document.body.classList.remove('hs-lightbox-open');
    if (state.trigger && typeof state.trigger.focus === 'function') {
      try { state.trigger.focus(); } catch (e) {}
    }
  }

  function step(delta) {
    if (!state.list.length) return;
    state.index = (state.index + delta + state.list.length) % state.list.length;
    renderLightbox();
  }

  document.addEventListener('keydown', function (e) {
    if (!lb || lb.hidden) return;
    var k = e.key;
    if (k === 'Escape' || k === 'Esc') { e.preventDefault(); closeLightbox(); }
    else if (k === 'ArrowLeft') { e.preventDefault(); step(-1); }
    else if (k === 'ArrowRight') { e.preventDefault(); step(1); }
  });

  function build(box) {
    var key = box.getAttribute('data-gallery');
    var root = box.getAttribute('data-root') || '';
    var conf = DATA[key];
    if (!conf || !conf.photos || !conf.photos.length) return; /* 매니페스트에 없으면 HTML 기본 이미지를 그대로 둡니다 */

    var site = conf.site || '';
    var photos = conf.photos.map(function (p) {
      return {
        src: root + p.src,
        alt: p.alt || (site + ' 사진'),
        w: p.w || '',
        h: p.h || '',
        credit: p.credit || '',
        site: site
      };
    });

    var mainFig = box.querySelector('.hs-gallery__main');
    var thumbsEl = box.querySelector('.hs-gallery__thumbs');
    if (!mainFig || !thumbsEl) return;

    var zoomBtn = mainFig.querySelector('.hs-gallery__zoom');
    var mainImg = mainFig.querySelector('img');
    var capEl = mainFig.querySelector('.hs-gallery__caption');
    if (!zoomBtn || !mainImg) return;

    var current = 0;

    function show(i) {
      var p = photos[i];
      if (!p) return;
      current = i;
      mainImg.src = p.src;
      mainImg.alt = p.alt;
      if (p.w) mainImg.setAttribute('width', String(p.w));
      if (p.h) mainImg.setAttribute('height', String(p.h));
      zoomBtn.setAttribute('aria-label', p.alt + ' 크게 보기');
      if (!capEl) {
        capEl = el('figcaption', 'hs-gallery__caption');
        mainFig.appendChild(capEl);
      }
      capEl.innerHTML = '';
      capEl.appendChild(el('b', null, site));
      if (p.credit) capEl.appendChild(el('span', 'hs-gallery__credit', p.credit));
      Array.prototype.slice.call(thumbsEl.querySelectorAll('.hs-gallery__thumb')).forEach(function (t, k) {
        var on = k === i;
        t.classList.toggle('is-active', on);
        if (on) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
      });
    }

    if (photos.length > 1) {
      thumbsEl.hidden = false;
      thumbsEl.innerHTML = '';
      photos.forEach(function (p, i) {
        var b = el('button', 'hs-gallery__thumb' + (i === 0 ? ' is-active' : ''));
        b.type = 'button';
        b.setAttribute('aria-label', (i + 1) + '번째 사진 — ' + p.alt);
        if (i === 0) b.setAttribute('aria-current', 'true');
        var im = el('img');
        im.src = p.src;
        im.alt = p.alt || (site + ' 사진');
        im.loading = 'lazy';
        im.decoding = 'async';
        if (p.w) im.setAttribute('width', String(p.w));
        if (p.h) im.setAttribute('height', String(p.h));
        b.appendChild(im);
        b.addEventListener('click', function () { show(i); });
        thumbsEl.appendChild(b);
      });
    } else {
      thumbsEl.hidden = true;
      thumbsEl.innerHTML = '';
    }

    zoomBtn.addEventListener('click', function () {
      openLightbox(photos, current, zoomBtn);
    });

    /* HTML 기본 이미지를 매니페스트의 첫 사진과 일치시킵니다 */
    if (photos.length) show(0);
  }

  boxes.forEach(build);
})();
