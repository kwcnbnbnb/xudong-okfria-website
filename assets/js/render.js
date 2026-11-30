/* OKFRIA 官网数据渲染脚本 —— 从 content/*.json 读取内容动态渲染 */
(function () {
  'use strict';

  // 加载 JSON 数据
  async function loadJSON(path) {
    const res = await fetch(path);
    if (!res.ok) throw new Error('无法加载 ' + path);
    return res.json();
  }

  // 设置文本内容（若元素存在）
  function setText(sel, text) {
    const el = document.querySelector(sel);
    if (el) el.textContent = text;
  }

  // 渲染站点全局设置
  async function renderSite() {
    const data = await loadJSON('content/site.json');
    setText('[data-site="slogan"]', data.slogan || '');
    setText('[data-site="slogan_en"]', data.slogan_en || '');
    setText('[data-site="hero_title"]', data.hero_title || '');
    setText('[data-site="hero_title_thin"]', data.hero_title_thin || '');
    setText('[data-site="hero_intro"]', data.hero_intro || '');
    setText('[data-site="company_name"]', data.company_name || '');
    setText('[data-site="brand_zh"]', data.brand_zh || '');
    setText('[data-site="phone"]', data.phone || '');
    setText('[data-site="email"]', data.email || '');
    setText('[data-site="address"]', data.address || '');
    setText('[data-site="credit_code"]', data.credit_code || '');
    setText('[data-site="legal_rep"]', data.legal_rep || '');
    setText('[data-site="capital"]', data.capital || '');
    setText('[data-site="work_hours"]', data.work_hours || '');
    setText('[data-site="manifesto"]', data.manifesto || '');

    // 1688 / 国际站链接
    if (data.shop_1688) {
      document.querySelectorAll('[data-site-link="1688"]').forEach(function (a) {
        a.href = 'https://' + data.shop_1688;
      });
    }
    if (data.shop_intl) {
      document.querySelectorAll('[data-site-link="intl"]').forEach(function (a) {
        a.href = 'https://' + data.shop_intl;
      });
    }

    // 信任数据
    const trustContainer = document.querySelector('[data-render="trust"]');
    if (trustContainer && data.stats) {
      trustContainer.innerHTML = data.stats.map(function (s) {
        return '<div class="trust-item"><div class="t-num">' + s.num + '</div><div class="t-label">' + s.label + '</div></div>';
      }).join('');
    }

    // 性能承诺
    const promiseContainer = document.querySelector('[data-render="promises"]');
    if (promiseContainer && data.promises) {
      promiseContainer.innerHTML = data.promises.map(function (p) {
        return '<div class="promise-item"><div class="ico">✓</div><h3>' + p.title + '</h3><p>' + p.desc + '</p></div>';
      }).join('');
    }
  }

  // 渲染产品
  async function renderProducts() {
    const data = await loadJSON('content/products.json');
    const products = data.products || [];

    // 首页明星产品（4 个）
    const featuredContainer = document.querySelector('[data-render="featured-products"]');
    if (featuredContainer) {
      featuredContainer.innerHTML = products.slice(0, 4).map(function (p, i) {
        const anchors = ['block', 'cream', 'ball', 'liquid', 'wax', 'bag', 'brush', 'chalkbox'];
        return '' +
          '<a class="card" href="products.html#' + (anchors[i] || '') + '">' +
          '<img class="card-img" src="' + p.image + '" alt="' + p.name + ' ' + p.name_en + '" loading="lazy">' +
          '<div class="card-body">' +
          '<div class="card-name-en">' + p.name_en + '</div>' +
          '<div class="card-title">' + p.name + '</div>' +
          '<div class="card-desc">' + p.category + '</div>' +
          '<span class="card-tag">' + p.tag + '</span>' +
          '</div></a>';
      }).join('');
    }

    // 产品中心全部产品
    const allContainer = document.querySelector('[data-render="all-products"]');
    if (allContainer) {
      const anchors = ['block', 'cream', 'ball', 'liquid', 'wax', 'bag', 'brush', 'chalkbox'];
      allContainer.innerHTML = products.map(function (p, i) {
        const rev = i % 2 === 1 ? ' rev' : '';
        return '' +
          '<div class="product-row' + rev + '" id="' + (anchors[i] || '') + '">' +
          '<div class="product-media"><img src="' + p.image + '" alt="' + p.name + ' ' + p.name_en + '"></div>' +
          '<div class="product-info">' +
          '<div class="card-name-en">' + p.name_en + ' · ' + p.category + '</div>' +
          '<h3>' + p.name + '</h3>' +
          '<div class="who">' + p.who + '</div>' +
          '<p>' + p.description + '</p>' +
          '<ul class="spec-list">' + (p.specs || []).map(function (s) { return '<li>' + (typeof s === 'object' ? s.item : s) + '</li>'; }).join('') + '</ul>' +
          '<div style="display:flex; gap:12px; flex-wrap:wrap;">' +
          '<a class="btn btn-solid" href="contact.html">索取报价</a>' +
          '<a class="btn btn-outline" data-site-link="1688" href="https://xudonggymchalk.1688.com" target="_blank" rel="noopener">1688 下单</a>' +
          '</div></div></div>';
      }).join('');
    }
  }

  // 页面加载后渲染
  document.addEventListener('DOMContentLoaded', function () {
    if (document.querySelector('[data-render="trust"]') ||
        document.querySelector('[data-render="promises"]') ||
        document.querySelector('[data-site="slogan"]') ||
        document.querySelector('[data-render="featured-products"]')) {
      renderSite().catch(function (e) { console.error(e); });
    }
    if (document.querySelector('[data-render="featured-products"]') ||
        document.querySelector('[data-render="all-products"]')) {
      renderProducts().catch(function (e) { console.error(e); });
    }
  });
})();
