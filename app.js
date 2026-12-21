(function () {
  'use strict';

  var cfg = window.KEJI_SITE_CONFIG || {};
  var brand = cfg.brand || {};
  var toastTimer = null;

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    var el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-show');
    }, 2400);
  }

  function copyText(text, successMsg) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg || '已复制到剪贴板');
      }).catch(function () {
        fallbackCopy(text, successMsg);
      });
      return;
    }
    fallbackCopy(text, successMsg);
  }

  function fallbackCopy(text, successMsg) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg || '已复制到剪贴板');
    } catch (e) {
      showToast('复制失败，请手动选中复制');
    }
    document.body.removeChild(ta);
  }

  function initBrand() {
    if (brand.name) {
      $('navBrandName').textContent = brand.name;
      $('footerBrandName').textContent = brand.name;
      document.title = brand.name + ' · AI 加油包充值与专业版购买';
    }
    if (brand.copyright) $('footerCopyright').textContent = brand.copyright;
    if (brand.icp) {
      $('footerIcp').textContent = ' · ' + brand.icp;
    }
    var afdianLink = $('footerAfdianLink');
    if (afdianLink) {
      if (brand.afdianUrl && /^https?:\/\//i.test(brand.afdianUrl)) {
        afdianLink.href = brand.afdianUrl;
        afdianLink.textContent = '官方爱发电主页：' + brand.afdianUrl;
        afdianLink.style.display = 'inline';
      } else {
        afdianLink.style.display = 'none';
      }
    }
    var footerBtn = $('copyWechatFooter');
    if (footerBtn) {
      footerBtn.addEventListener('click', function () {
        if (brand.contactWechat && brand.contactWechat.indexOf('在此填写') === -1) {
          copyText(brand.contactWechat, '已复制客服微信号：' + brand.contactWechat);
        } else {
          openContactModal();
        }
      });
    }
  }

  function renderTiers() {
    var grid = $('tierGrid');
    var tiers = cfg.engineTiers || [];
    if (!grid) return;
    grid.innerHTML = tiers.map(function (t) {
      return (
        '<article class="tier-card' + (t.featured ? ' is-pro' : '') + '">' +
          '<div class="tier-top">' +
            '<strong>' + escapeHtml(t.name) + '</strong>' +
            '<span class="tier-cost-pill">文字 ' + escapeHtml(t.textCost) + ' 点 · 识图 ' + escapeHtml(t.visionCost) + ' 点</span>' +
          '</div>' +
          '<p>' + escapeHtml(t.desc) + '</p>' +
        '</article>'
      );
    }).join('');
  }

  function renderTopupPacks() {
    var grid = $('topupGrid');
    var packs = cfg.topupPacks || [];
    if (!grid) return;
    grid.innerHTML = packs.map(function (p) {
      var list = (p.highlights || []).map(function (h) {
        return '<li><span>' + escapeHtml(h) + '</span></li>';
      }).join('');
      return (
        '<article class="pack-card' + (p.featured ? ' is-featured' : '') + '">' +
          '<span class="card-badge">' + escapeHtml(p.badge || 'AI 点数包') + '</span>' +
          '<h3>' + escapeHtml(p.name) + '</h3>' +
          '<p class="pack-tagline">' + escapeHtml(p.tagline) + '</p>' +
          '<div class="price-row">' +
            '<span class="price-symbol">¥</span>' +
            '<span class="price-num">' + escapeHtml(p.price) + '</span>' +
            '<span class="price-meta">/ ' + escapeHtml(p.points.toLocaleString('zh-CN')) + ' 点 · ' + escapeHtml(p.unit || '永不过期') + '</span>' +
          '</div>' +
          '<ul class="feature-list">' + list + '</ul>' +
          '<button type="button" class="btn ' + (p.featured ? 'btn-primary' : 'btn-secondary') + ' btn-block" data-pack-id="' + escapeHtml(p.id) + '">' +
            '立即购买 ' + escapeHtml(p.points.toLocaleString('zh-CN')) + ' 点' +
          '</button>' +
        '</article>'
      );
    }).join('');

    grid.querySelectorAll('[data-pack-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-pack-id');
        var found = packs.find(function (x) { return x.id === id; });
        if (found) openOrderModal('pack', found);
      });
    });
  }

  function renderRates() {
    var list = $('rateList');
    var items = cfg.pointSchedule || [];
    if (!list) return;
    list.innerHTML = items.map(function (r) {
      var std = r.standardCost != null ? r.standardCost : r.cost;
      var pro = r.proCost != null ? r.proCost : (std >= 2 ? 5 : 3);
      return (
        '<div class="rate-item">' +
          '<div class="rate-pills">' +
            '<span class="rate-pill">基础 ' + escapeHtml(std) + ' 点</span>' +
            '<span class="rate-pill is-pro">进阶 ' + escapeHtml(pro) + ' 点</span>' +
          '</div>' +
          '<div><strong>' + escapeHtml(r.title) + '</strong><small>' + escapeHtml(r.desc) + '</small></div>' +
        '</div>'
      );
    }).join('');
  }

  function renderPlans() {
    var banner = $('earlyBirdBanner');
    if (banner) {
      if (cfg.earlyBirdNotice) {
        banner.textContent = cfg.earlyBirdNotice;
        banner.style.display = 'block';
      } else {
        banner.style.display = 'none';
      }
    }
    var grid = $('plansGrid');
    var plans = cfg.proPlans || [];
    if (!grid) return;
    grid.innerHTML = plans.map(function (pl) {
      var list = (pl.features || []).map(function (f) {
        return '<li><span>' + escapeHtml(f) + '</span></li>';
      }).join('');
      var origHtml = (pl.originalPrice && pl.originalPrice > pl.price)
        ? '<span class="price-original">原价 ¥' + escapeHtml(pl.originalPrice) + '</span>'
        : '';
      var giftText = pl.giftPoints >= 1000
        ? '含 ' + escapeHtml(pl.giftPoints.toLocaleString('zh-CN')) + ' 点 AI 额度（价值 ¥29）'
        : '含 ' + escapeHtml(pl.giftPoints.toLocaleString('zh-CN')) + ' 点 AI 额度';
      var gift = pl.giftPoints
        ? '<span class="gift-pill">' + giftText + '</span>'
        : '<span class="gift-pill" style="visibility:hidden;">占位</span>';
      var btnClass = pl.featured ? 'btn-primary' : (pl.price === 0 ? 'btn-ghost' : 'btn-secondary');
      return (
        '<article class="plan-card' + (pl.featured ? ' is-featured' : '') + '">' +
          '<span class="card-badge">' + escapeHtml(pl.badge || '') + '</span>' +
          '<h3>' + escapeHtml(pl.name) + '</h3>' +
          '<p class="plan-summary">' + escapeHtml(pl.summary) + '</p>' +
          '<div class="price-row" style="margin-bottom:10px;flex-wrap:wrap;">' +
            '<span class="price-symbol">¥</span>' +
            '<span class="price-num">' + escapeHtml(pl.price) + '</span>' +
            '<span class="price-meta">/ ' + escapeHtml(pl.unit) + '</span>' +
            origHtml +
          '</div>' +
          gift +
          '<ul class="feature-list">' + list + '</ul>' +
          '<button type="button" class="btn ' + btnClass + ' btn-block" data-plan-id="' + escapeHtml(pl.id) + '">' +
            escapeHtml(pl.cta || '选择此方案') +
          '</button>' +
        '</article>'
      );
    }).join('');

    grid.querySelectorAll('[data-plan-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-plan-id');
        var found = plans.find(function (x) { return x.id === id; });
        if (!found) return;
        if (found.price === 0) {
          var dl = $('downloads');
          if (dl) dl.scrollIntoView({ behavior: 'smooth' });
          return;
        }
        openOrderModal('plan', found);
      });
    });
  }

  function renderDownloads() {
    var grid = $('downloadsGrid');
    var items = cfg.downloads || [];
    if (!grid) return;
    grid.innerHTML = items.map(function (d) {
      var hasUrl = d.url && /^https?:\/\//i.test(d.url);
      var actionHtml = hasUrl
        ? '<a class="btn btn-secondary btn-block" href="' + escapeHtml(d.url) + '" target="_blank" rel="noopener noreferrer">点击下载</a>'
        : '<button type="button" class="btn btn-ghost btn-block" data-dl-missing="' + escapeHtml(d.title) + '">待站长填入下载直链</button>';
      return (
        '<article class="download-card">' +
          '<h3><span>' + escapeHtml(d.title) + '</span><span class="ver-tag">' + escapeHtml(d.version || '') + '</span></h3>' +
          '<p>' + escapeHtml(d.desc) + '</p>' +
          actionHtml +
        '</article>'
      );
    }).join('');

    grid.querySelectorAll('[data-dl-missing]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        showToast('请在 config.js 的 downloads 中填入对应下载直链');
      });
    });
  }

  function initCalculator() {
    var sInput = $('calcStudents');
    var lInput = $('calcLessons');
    var pInput = $('calcPages');
    if (!sInput || !lInput || !pInput) return;

    var calcMode = 'standard';
    var modeBtns = document.querySelectorAll('[data-calc-mode]');
    modeBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        calcMode = btn.getAttribute('data-calc-mode') || 'standard';
        modeBtns.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        update();
      });
    });

    function update() {
      var students = Number(sInput.value) || 1;
      var lessonsPerWeek = Number(lInput.value) || 1;
      var pagesPerMonth = Number(pInput.value) || 0;

      $('calcStudentsVal').textContent = String(students);
      $('calcLessonsVal').textContent = String(lessonsPerWeek);
      $('calcPagesVal').textContent = String(pagesPerMonth);

      // 每节课平均估算：1 次家长反馈 + 0.5 次拍照识错题；按 4.3 周/月
      var textUnit = calcMode === 'mixed' ? (0.7 * 1 + 0.3 * 3) : 1;
      var visionUnit = calcMode === 'mixed' ? (0.7 * 2 + 0.3 * 5) : 2;
      var lessonPts = students * lessonsPerWeek * 4.3 * (textUnit + 0.5 * visionUnit);
      var pagePts = pagesPerMonth * visionUnit;
      var total = Math.max(1, Math.round(lessonPts + pagePts));
      var months = 1000 / total;

      $('calcMonthly').textContent = total.toLocaleString('zh-CN') + ' 点';
      $('calcDuration').textContent = months >= 24 ? '超过 2 年' : '约 ' + months.toFixed(1) + ' 个月';
    }

    sInput.addEventListener('input', update);
    lInput.addEventListener('input', update);
    pInput.addEventListener('input', update);
    update();
  }

  function fillModalQr() {
    var box = $('modalQrBox');
    var wechatEl = $('modalWechat');
    if (wechatEl) wechatEl.textContent = brand.contactWechat || '未设置';
    if (!box) return;
    if (brand.supportQrImage) {
      box.innerHTML = '<img src="' + escapeHtml(brand.supportQrImage) + '" alt="客服微信二维码">';
    } else {
      box.innerHTML = '<span>可放入<br>微信二维码<br>wechat-qr.png</span>';
    }
  }

  function openContactModal() {
    $('modalBadge').textContent = '售后与协助';
    $('modalTitle').textContent = '联系客服微信';
    $('modalPrice').textContent = brand.contactWechat || '请先在 config.js 设置微信号';
    $('modalDesc').textContent = '遇到兑换码异常、换机转移剩余点数或安装问题，随时联系我们核实处理。';
    $('modalConfigWarn').style.display = 'none';
    $('modalStepTitle').textContent = '反馈时带上这 2 项最快解决';
    $('modalStepsList').innerHTML =
      '<li>下单平台截图或兑换码前 8 位（请勿公开完整码）</li>' +
      '<li>软件名称与当前遇到的问题提示截图</li>';
    fillModalQr();
    var link = $('modalBuyLink');
    link.style.display = 'none';
    $('orderModal').classList.add('is-open');
  }

  function openOrderModal(kind, item) {
    var isPack = kind === 'pack';
    $('modalBadge').textContent = isPack ? 'AI 点数加油包（永不过期）' : '专业版一次性买断';
    $('modalTitle').textContent = item.name;
    var origNote = (!isPack && item.originalPrice && item.originalPrice > item.price)
      ? '（原价 ¥' + item.originalPrice + '）'
      : '';
    $('modalPrice').textContent = '¥' + item.price + origNote + (isPack ? ' · ' + item.points.toLocaleString('zh-CN') + ' 点' : ' · 永久授权');
    var giftPts = item.giftPoints || 300;
    var giftPtsLabel = giftPts.toLocaleString('zh-CN');
    $('modalDesc').textContent = isPack
      ? '付款后您将获得 1 串 KJPT-XXXX-XXXX-XXXX 兑换码，无须注册账号。'
      : '付款后您将获得 1 串 KJPRO-... 离线激活码与 ' + giftPtsLabel + ' 点 AI 兑换码。';

    var stepsHtml = isPack
      ? '<li>点击下方按钮在发卡平台付款并复制 <code>KJPT-...</code> 兑换码</li>' +
        '<li>打开「课迹题库」或「课迹 PC」→ <strong>设置 → 省心官方 AI</strong></li>' +
        '<li>粘贴兑换码点击充值，余额立即到账（PC 与手机同步共享）</li>'
      : '<li>点击下方按钮在发卡平台付款并复制 <code>KJPRO-...</code> 激活码</li>' +
        '<li>打开对应软件 → <strong>设置 → 版本与授权</strong>，粘贴激活码离线解锁</li>' +
        '<li>再在「省心官方 AI」兑换附赠的 ' + giftPtsLabel + ' 点 AI 兑换码，立即开始使用</li>';
    $('modalStepTitle').textContent = '购买与兑换 3 步走';
    $('modalStepsList').innerHTML = stepsHtml;
    fillModalQr();

    var hasUrl = item.buyUrl && /^https?:\/\//i.test(item.buyUrl);
    var link = $('modalBuyLink');
    link.style.display = 'inline-flex';
    if (hasUrl) {
      $('modalConfigWarn').style.display = 'none';
      link.href = item.buyUrl;
      link.textContent = '前往发卡平台付款（¥' + item.price + '）';
      link.onclick = null;
    } else {
      $('modalConfigWarn').style.display = 'block';
      link.href = '#';
      link.textContent = '暂未绑定付款链接（点此复制客服微信号）';
      link.onclick = function (e) {
        e.preventDefault();
        copyText(brand.contactWechat || '', '已复制客服微信号，请先在 config.js 填入 buyUrl');
      };
    }

    $('orderModal').classList.add('is-open');
  }

  function initModal() {
    var modal = $('orderModal');
    var closeBtn = $('modalClose');
    var copyBtn = $('modalCopyWechat');
    var quickBtn = $('modalGoQuickImport');
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        modal.classList.remove('is-open');
      });
    }
    if (quickBtn) {
      quickBtn.addEventListener('click', function () {
        modal.classList.remove('is-open');
        var sec = $('quick-import');
        if (sec) sec.scrollIntoView({ behavior: 'smooth' });
        var inp = $('qiInput');
        if (inp) setTimeout(function () { inp.focus(); }, 300);
      });
    }
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) modal.classList.remove('is-open');
      });
    }
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        copyText(brand.contactWechat || '', '已复制客服微信号');
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
        modal.classList.remove('is-open');
      }
    });
  }

  // ---- 无脑一键导入（纯解析与协议构造逻辑，亦挂载到 window.KejiQuickImport 便于自检） ----
  var VOUCHER_RE = /KJPT-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}/i;
  var LICENSE_RE = /KJPRO-[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{20,}/;

  function extractKejiCode(rawText) {
    var text = String(rawText == null ? '' : rawText).trim();
    if (!text) return null;

    // 先直接匹配（保留 KJPRO 原大小写 Base64url 字符）
    var licMatch = LICENSE_RE.exec(text);
    if (licMatch) {
      return { kind: 'license', action: 'activate', code: licMatch[0] };
    }
    var vouMatch = VOUCHER_RE.exec(text);
    if (vouMatch) {
      return { kind: 'voucher', action: 'redeem', code: vouMatch[0].toUpperCase() };
    }

    // 处理发卡平台自动换行/带空格的 KJPRO 码（如邮件/微信折行）
    var compact = text.replace(/\s+/g, '');
    var licCompact = LICENSE_RE.exec(compact);
    if (licCompact) {
      return { kind: 'license', action: 'activate', code: licCompact[0] };
    }
    var vouCompact = VOUCHER_RE.exec(compact);
    if (vouCompact) {
      return { kind: 'voucher', action: 'redeem', code: vouCompact[0].toUpperCase() };
    }
    return null;
  }

  function buildDeepLink(appTarget, parsed, schemesConfig) {
    if (!parsed || !parsed.code || (parsed.action !== 'redeem' && parsed.action !== 'activate')) {
      return '';
    }
    var sc = schemesConfig || (cfg.deepLinks || {});
    var bankScheme = (sc.bankScheme || 'kjbank').replace(/[^a-z0-9+-]/gi, '');
    var kejiScheme = (sc.kejiScheme || 'keji').replace(/[^a-z0-9+-]/gi, '');
    var scheme = appTarget === 'bank' ? bankScheme : kejiScheme;
    return scheme + '://' + parsed.action + '?code=' + encodeURIComponent(parsed.code);
  }

  function isWeChatBrowser() {
    var ua = (typeof navigator !== 'undefined' && navigator.userAgent) ? navigator.userAgent : '';
    return /MicroMessenger/i.test(ua);
  }

  function readCodeFromUrl() {
    try {
      var search = window.location.search || '';
      var hash = window.location.hash || '';
      var params = new URLSearchParams(search);
      var fromSearch = params.get('code');
      if (fromSearch) return fromSearch;
      var hIdx = hash.indexOf('code=');
      if (hIdx >= 0) {
        var hp = new URLSearchParams(hash.slice(hIdx));
        return hp.get('code') || '';
      }
    } catch (e) { /* ignore */ }
    return '';
  }

  function triggerProtocolUrl(url) {
    try {
      var iframe = document.createElement('iframe');
      iframe.style.display = 'none';
      iframe.setAttribute('aria-hidden', 'true');
      iframe.src = url;
      document.body.appendChild(iframe);
      setTimeout(function () {
        if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
      }, 2000);
    } catch (e) {
      try { window.location.href = url; } catch (err) { /* ignore */ }
    }
  }

  function initQuickImport() {
    var input = $('qiInput');
    var statusEl = $('qiStatus');
    var launchGroup = $('qiLaunchGroup');
    var launchBank = $('qiLaunchBank');
    var launchKeji = $('qiLaunchKeji');
    var pasteBtn = $('qiPasteBtn');
    var clearBtn = $('qiClearBtn');
    var demoBtn = $('qiDemoBtn');
    var copyAgainBtn = $('qiCopyAgainBtn');
    var wechatTip = $('qiWechatTip');
    var fallbackBox = $('qiFallbackBox');
    var urlNotice = $('qiUrlNotice');
    if (!input || !statusEl || !launchGroup) return;

    var currentParsed = null;
    var launchTimer = null;

    function resetHints() {
      if (launchTimer) { clearTimeout(launchTimer); launchTimer = null; }
      wechatTip.style.display = 'none';
      fallbackBox.style.display = 'none';
    }

    function updateRecognition() {
      resetHints();
      var raw = input.value || '';
      if (!raw.trim()) {
        currentParsed = null;
        statusEl.className = 'qi-status is-empty';
        statusEl.innerHTML = '等待输入兑换码或订单消息……如果从带 <code>?code=...</code> 的发货链接点进来，这里会自动识别并填好。';
        launchGroup.style.display = 'none';
        return;
      }

      var parsed = extractKejiCode(raw);
      if (!parsed) {
        currentParsed = null;
        statusEl.className = 'qi-status is-invalid';
        statusEl.innerHTML = '暂时没在文本里识别到有效兑换码。请确认包含 <code>KJPT-XXXX-XXXX-XXXX</code>（加油包码）或 <code>KJPRO-...</code>（专业版激活码），不含容易混淆的 0 / O / 1 / I / L。';
        launchGroup.style.display = 'none';
        return;
      }

      currentParsed = parsed;
      var isVoucher = parsed.kind === 'voucher';
      statusEl.className = 'qi-status ' + (isVoucher ? 'is-voucher' : 'is-license');
      statusEl.innerHTML =
        '<strong>' + (isVoucher ? '✓ 已自动识别：课迹 AI 点数加油包兑换码' : '✓ 已自动识别：课迹专业版离线激活码') + '</strong>' +
        '<span class="qi-code-pill">' + escapeHtml(parsed.code) + '</span>' +
        '<div style="font-size:12px;margin-top:4px;opacity:0.88;">点击下方按钮将自动复制纯净兑换码并拉起对应软件完成' + (isVoucher ? '充值' : '激活') + '。</div>';
      launchBank.textContent = isVoucher ? '一键打开 课迹题库 自动充值' : '一键打开 课迹题库 自动激活';
      launchKeji.textContent = isVoucher ? '一键打开 课迹（PC / 手机）自动充值' : '一键打开 课迹（PC / 手机）自动激活';
      launchGroup.style.display = 'grid';
    }

    function launchTarget(appTarget) {
      if (!currentParsed) return;
      resetHints();
      // 双保险：先复制纯净提取后的兑换码到剪贴板
      copyText(currentParsed.code, '已复制纯净兑换码，正在为你拉起软件…');

      if (isWeChatBrowser()) {
        wechatTip.style.display = 'block';
        return;
      }

      var url = buildDeepLink(appTarget, currentParsed);
      if (!url) return;

      var leftPage = false;
      function markLeft() {
        leftPage = true;
        if (launchTimer) { clearTimeout(launchTimer); launchTimer = null; }
      }
      function onVis() {
        if (document.hidden) markLeft();
      }
      window.addEventListener('blur', markLeft, { once: true });
      document.addEventListener('visibilitychange', onVis, { once: true });

      triggerProtocolUrl(url);

      launchTimer = setTimeout(function () {
        window.removeEventListener('blur', markLeft);
        document.removeEventListener('visibilitychange', onVis);
        if (!leftPage && !document.hidden) {
          fallbackBox.style.display = 'flex';
        }
      }, 2400);
    }

    input.addEventListener('input', updateRecognition);
    launchBank.addEventListener('click', function () { launchTarget('bank'); });
    launchKeji.addEventListener('click', function () { launchTarget('keji'); });

    if (copyAgainBtn) {
      copyAgainBtn.addEventListener('click', function () {
        if (currentParsed) copyText(currentParsed.code, '已再次复制纯净兑换码');
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        input.value = '';
        urlNotice.style.display = 'none';
        updateRecognition();
        input.focus();
      });
    }

    if (demoBtn) {
      demoBtn.addEventListener('click', function () {
        urlNotice.style.display = 'none';
        input.value = '【演示体验 · 非真实卡密】感谢购买！您的 29 元 AI 加油包兑换码：KJPT-ABCD-2345-6789，永不过期。';
        updateRecognition();
        showToast('已填入演示订单文本，看看自动提取效果');
      });
    }

    if (pasteBtn) {
      pasteBtn.addEventListener('click', function () {
        if (navigator.clipboard && navigator.clipboard.readText) {
          navigator.clipboard.readText().then(function (txt) {
            if (!txt || !txt.trim()) {
              showToast('剪贴板里暂时是空的，先复制一下兑换码吧');
              return;
            }
            input.value = txt;
            updateRecognition();
            showToast(currentParsed ? '已粘贴并自动识别成功' : '已粘贴内容，请检查格式');
          }).catch(function () {
            input.focus();
            showToast('浏览器未允许自动读取剪贴板，请直接按 Ctrl+V 粘贴');
          });
        } else {
          input.focus();
          showToast('请直接在输入框里按 Ctrl+V 或长按粘贴');
        }
      });
    }

    // 启动时自动读取 URL 参数 ?code=... / #code=...
    var urlCode = readCodeFromUrl();
    if (urlCode) {
      input.value = urlCode;
      updateRecognition();
      urlNotice.textContent = currentParsed
        ? '已从订单链接自动读取兑换码，点下方按钮即可直接打开软件完成导入！'
        : '订单链接中带有一段参数，但暂未识别到有效的 KJPT / KJPRO 兑换码，请核对后重试。';
      urlNotice.style.display = 'block';
      var sec = $('quick-import');
      if (sec) setTimeout(function () { sec.scrollIntoView({ behavior: 'smooth' }); }, 150);
    }
  }

  window.KejiQuickImport = {
    extractKejiCode: extractKejiCode,
    buildDeepLink: buildDeepLink,
    isWeChatBrowser: isWeChatBrowser
  };

  function initBalanceLookup() {
    var form = $('balanceForm');
    var tip = $('balanceTip');
    var ledgerEl = $('ledgerList');
    var gw = (cfg.gatewayUrl || '').trim().replace(/\/+$/, '');
    if (!form || !tip) return;

    if (!gw) {
      tip.className = 'balance-tip';
      tip.innerHTML = '当前未绑定线上点数网关，请直接打开软件「<strong>设置 → 省心官方 AI</strong>」查看实时剩余点数。（部署好 <code>keji-gateway</code> 后，把地址填入 <code>config.js</code> 的 <code>gatewayUrl</code> 即可启用网页查余额。）';
    } else {
      tip.className = 'balance-tip';
      tip.textContent = '已连接点数查询服务。输入软件内的设备识别码即可查看剩余点数与最近记录。';
    }

    var ACTION_LABELS = {
      parent_feedback: '微信家长反馈 / 帮回',
      style_extract: '风格卡提炼',
      vault_classify: '助手归档分类',
      note_polish: '口述口诀整理',
      ai_variant: 'AI 变式补题',
      text_general: '日常文字 AI',
      photo_grade: '课后拍照识错题',
      vault_vision_page: '高精度原卷识别',
      vision_general: '视觉识图 AI'
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      ledgerEl.style.display = 'none';
      ledgerEl.innerHTML = '';
      if (!gw) {
        showToast('请先在 config.js 填入 gatewayUrl 后再启用网页查询');
        return;
      }
      var machineId = ($('balanceTokenInput').value || '').trim();
      if (!machineId) {
        tip.className = 'balance-tip is-err';
        tip.textContent = '请先输入设备识别码（X-Keji-Machine）。';
        return;
      }
      tip.className = 'balance-tip';
      tip.textContent = '正在查询余额，请稍候…';

      fetch(gw + '/v1/balance', {
        method: 'GET',
        headers: { 'X-Keji-Machine': machineId }
      }).then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (data) {
          return { ok: res.ok, status: res.status, data: data };
        });
      }).then(function (out) {
        if (!out.ok) {
          tip.className = 'balance-tip is-err';
          tip.textContent = (out.data && out.data.error && out.data.error.message) || '查询失败，请核对设备识别码是否正确。';
          return;
        }
        var rawBal = out.data.balance != null ? out.data.balance : out.data.balance_points;
        var bal = Number(rawBal);
        tip.className = 'balance-tip is-ok';
        tip.innerHTML = '当前剩余：<strong>' + (isFinite(bal) ? bal.toLocaleString('zh-CN') : '-') + ' 点</strong>（永不过期）';
        var recent = Array.isArray(out.data.recent)
          ? out.data.recent.slice(0, 8)
          : (Array.isArray(out.data.recent_ledger) ? out.data.recent_ledger.slice(0, 8) : []);
        if (recent.length > 0) {
          ledgerEl.innerHTML = recent.map(function (row) {
            var label = row.summary || ACTION_LABELS[row.action] || row.action || '点数变动';
            var isProModel = row.model_alias && String(row.model_alias).indexOf('-pro') !== -1;
            var tierTag = isProModel ? '（进阶档）' : '';
            var isRefunded = row.status === 'refunded';
            var amountText = '';
            var color = 'var(--ink)';
            if (row.delta != null) {
              var delta = Number(row.delta || 0);
              amountText = (delta > 0 ? '+' : '') + delta + ' 点';
              color = delta >= 0 ? 'var(--jade-dark)' : 'var(--ink)';
            } else {
              var cost = Number(row.cost || 0);
              amountText = isRefunded ? '已退点（0 点）' : '-' + cost + ' 点';
              color = isRefunded ? 'var(--jade-dark)' : 'var(--ink)';
            }
            return (
              '<div class="ledger-row">' +
                '<span>' + escapeHtml(label + tierTag) + '</span>' +
                '<strong style="color:' + color + ';">' + escapeHtml(amountText) + '</strong>' +
              '</div>'
            );
          }).join('');
          ledgerEl.style.display = 'grid';
        }
      }).catch(function () {
        tip.className = 'balance-tip is-err';
        tip.textContent = '暂时无法连接查询服务，请稍后重试或直接在软件内查看。';
      });
    });
  }

  function initFaq() {
    document.querySelectorAll('.faq-item .faq-q').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.parentElement;
        var open = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
  }

  initBrand();
  renderTiers();
  renderTopupPacks();
  renderRates();
  renderPlans();
  renderDownloads();
  initCalculator();
  initQuickImport();
  initModal();
  initBalanceLookup();
  initFaq();
})();
