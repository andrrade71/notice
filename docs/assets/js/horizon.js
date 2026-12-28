(function () {
  'use strict';

  var STORAGE_THEME = 'notice-theme';
  var STORAGE_DENSITY = 'notice-compact';
  var STORAGE_SAVED = 'notice-saved-v1';
  var STORAGE_READ = 'notice-read-v1';

  var SECTION_LABELS = {
    'technology news': 'Notícias Tech',
    'tech news': 'Notícias Tech',
    'technology blog': 'Engenharia & Blogs',
    'tech blog': 'Engenharia & Blogs',
    'finance news': 'Finanças',
    'science news': 'Ciência',
    'ai creator': 'IA & Criadores',
    'general': 'Destaques'
  };

  var SOURCE_META = {
    hackernews: {
      label: 'Hacker News',
      icon: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M2 2h12v12H2V2zm5.4 6.9v3.2h1.2V8.9L11.2 4H9.8L8 7.5 6.2 4H4.8l2.6 4.9z"/></svg>'
    },
    hn: {
      label: 'Hacker News',
      icon: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M2 2h12v12H2V2zm5.4 6.9v3.2h1.2V8.9L11.2 4H9.8L8 7.5 6.2 4H4.8l2.6 4.9z"/></svg>'
    },
    github: {
      label: 'GitHub',
      icon: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M8 1.2a6.8 6.8 0 0 0-2.15 13.25c.34.06.47-.15.47-.33v-1.26c-1.9.41-2.3-.81-2.3-.81-.31-.79-.76-1-.76-1-.62-.43.05-.42.05-.42.69.05 1.05.71 1.05.71.61 1.05 1.6.75 1.99.57.06-.44.24-.75.43-.92-1.52-.17-3.12-.76-3.12-3.39 0-.75.27-1.36.71-1.84-.07-.17-.31-.87.07-1.81 0 0 .58-.18 1.89.7a6.56 6.56 0 0 1 3.44 0c1.31-.88 1.89-.7 1.89-.7.38.94.14 1.64.07 1.81.44.48.71 1.09.71 1.84 0 2.64-1.6 3.22-3.13 3.39.25.21.46.63.46 1.27v1.89c0 .18.12.4.47.33A6.8 6.8 0 0 0 8 1.2z"/></svg>'
    },
    rss: {
      label: 'RSS / Blog',
      icon: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="4" cy="12" r="1.3" fill="currentColor" stroke="none"/><path d="M3 7.8A5.2 5.2 0 0 1 8.2 13M3 3.8A9.2 9.2 0 0 1 12.2 13" stroke-linecap="round"/></svg>'
    },
    reddit: {
      label: 'Reddit',
      icon: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="8" cy="8" r="6"/></svg>'
    },
    telegram: {
      label: 'Telegram',
      icon: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M14.2 2.4L1.9 7.1c-.8.3-.8 1.4 0 1.7l3 1 1.1 3.4c.2.6 1 .8 1.4.3l1.7-1.8 3.2 2.3c.6.4 1.4.1 1.6-.6l1.8-9.6c.2-.9-.7-1.7-1.5-1.4z"/></svg>'
    }
  };

  function safeGetJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeSetJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {}
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatPtDate(iso, style) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso || '';
    var parts = iso.split('-').map(Number);
    var date = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2], 12, 0, 0));
    try {
      if (style === 'short') {
        return new Intl.DateTimeFormat('pt-BR', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          timeZone: 'UTC'
        }).format(date).replace(/\.$/, '');
      }
      var formatted = new Intl.DateTimeFormat('pt-BR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC'
      }).format(date);
      return formatted.charAt(0).toUpperCase() + formatted.slice(1);
    } catch (e) {
      return iso;
    }
  }

  function translateSection(raw) {
    var key = String(raw || '').trim().toLowerCase();
    return SECTION_LABELS[key] || raw || 'Destaques';
  }

  function scoreTier(score) {
    if (score >= 9) return 'high';
    if (score >= 8) return 'good';
    if (score >= 7) return 'mid';
    return 'low';
  }

  function classifyBlockKind(label) {
    var l = label.toLowerCase();
    if (/context|background|背景/.test(l)) return 'context';
    if (/impact|implica|影响/.test(l)) return 'impact';
    if (/solu|method|approach|架构|方案/.test(l)) return 'solution';
    if (/conclu|takeaway|resumo|veredic|总结/.test(l)) return 'conclusion';
    if (/discuss|comunidade|community|coment|讨论/.test(l)) return 'community';
    return 'context';
  }

  /* ---------- Theme & Progress ---------- */
  function setupThemeToggle() {
    var btn = document.getElementById('nt-theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme') || 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem(STORAGE_THEME, next); } catch (e) {}
    });
  }

  function setupReadingProgress() {
    var bar = document.getElementById('nt-reading-progress');
    if (!bar) return;
    var ticking = false;
    function update() {
      ticking = false;
      var scrollTop = window.scrollY || document.documentElement.scrollTop;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      bar.style.width = pct.toFixed(1) + '%';
    }
    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  /* ---------- Archive Date Formatting & Pager ---------- */
  function hydrateArchiveDatesAndPager() {
    var editionDateEl = document.getElementById('nt-edition-date');
    if (editionDateEl) {
      var iso = editionDateEl.getAttribute('datetime');
      if (iso) editionDateEl.textContent = formatPtDate(iso, 'long');
    }

    document.querySelectorAll('.nt-archive-link[data-iso-date]').forEach(function (link) {
      var dateEl = link.querySelector('.nt-archive-date');
      var iso = link.getAttribute('data-iso-date');
      if (dateEl && iso) {
        dateEl.textContent = formatPtDate(iso, 'short');
      }
    });

    var dataEl = document.getElementById('nt-archive-data');
    var pagerEl = document.getElementById('nt-edition-pager');
    if (!dataEl || !pagerEl) return;

    try {
      var data = JSON.parse(dataEl.textContent);
      var editions = data.editions || [];
      var idx = editions.findIndex(function (e) { return e.date === data.currentDate; });
      if (idx === -1 || editions.length < 2) {
        pagerEl.hidden = true;
        return;
      }
      var prev = editions[idx + 1] || null; // older edition
      var next = editions[idx - 1] || null; // newer edition
      var html = '';
      if (prev) {
        html +=
          '<a class="nt-pager-card is-prev" href="' + escapeHtml(prev.url) + '">' +
            '<span class="nt-pager-dir">← Edição anterior</span>' +
            '<span class="nt-pager-date">' + escapeHtml(formatPtDate(prev.date, 'short')) + '</span>' +
          '</a>';
      }
      if (next) {
        html +=
          '<a class="nt-pager-card is-next" href="' + escapeHtml(next.url) + '">' +
            '<span class="nt-pager-dir">Próxima edição →</span>' +
            '<span class="nt-pager-date">' + escapeHtml(formatPtDate(next.date, 'short')) + '</span>' +
          '</a>';
      }
      pagerEl.innerHTML = html;
    } catch (e) {}
  }

  /* ---------- Parse Horizon Raw HTML into Structured Data ---------- */
  function parseDigest(rawRoot) {
    var fetchedCount = null;
    var selectedCount = null;

    var firstQuote = rawRoot.querySelector('blockquote');
    if (firstQuote) {
      var qt = firstQuote.textContent.trim();
      var m = qt.match(/(\d[\d,.]*)\D+(\d[\d,.]*)/);
      if (m) {
        fetchedCount = parseInt(m[1].replace(/[^\d]/g, ''), 10);
        selectedCount = parseInt(m[2].replace(/[^\d]/g, ''), 10);
      }
    }

    var children = Array.from(rawRoot.children);
    var stories = [];
    var currentSection = 'Destaques';
    var currentSectionKey = 'general';
    var pendingAnchorId = null;
    var currentStory = null;
    var foundFirstH2 = false;

    function pushStory() {
      if (currentStory) {
        stories.push(currentStory);
        currentStory = null;
      }
    }

    var scoreRe = /⭐️\s*(\d+(?:\.\d+)?)\/10/;
    var sourceLineRe = /^(rss|reddit|github|hackernews|hn|telegram|twitter|bluesky|mastodon|openbb|ossinsight|gdelt|google_news)\s*·\s*/i;
    var tagLineRe = /^(Tags|标签|Теги|الوسوم|Étiquettes)\s*:/i;

    for (var i = 0; i < children.length; i++) {
      var el = children[i];
      var tag = el.tagName;

      if (tag === 'H2') {
        pushStory();
        foundFirstH2 = true;
        var rawSec = el.textContent.trim();
        currentSectionKey = rawSec.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'section';
        currentSection = translateSection(rawSec);
        pendingAnchorId = null;
        continue;
      }

      if (!foundFirstH2) {
        // Skip intro blockquote and markdown TOC before first H2
        continue;
      }

      // Anchor paragraph: <p><a id="item-..."></a></p>
      if (tag === 'P' && el.children.length === 1 && el.children[0].tagName === 'A' && el.children[0].id && !el.textContent.trim()) {
        pushStory();
        pendingAnchorId = el.children[0].id;
        continue;
      }

      if (tag === 'H3') {
        pushStory();
        var link = el.querySelector('a');
        var rawText = el.textContent.trim();
        var sm = rawText.match(scoreRe);
        var score = sm ? parseFloat(sm[1]) : 0;
        var title = link ? link.textContent.trim() : rawText.replace(scoreRe, '').trim();
        var url = link ? link.getAttribute('href') : '';
        var id = pendingAnchorId || el.id || ('story-' + (stories.length + 1));
        pendingAnchorId = null;

        currentStory = {
          index: stories.length + 1,
          id: id,
          sectionKey: currentSectionKey,
          sectionLabel: currentSection,
          title: title,
          url: url,
          score: score,
          scoreText: sm ? sm[1] : '—',
          tier: scoreTier(score),
          sourceType: 'rss',
          sourceLabel: 'Fonte',
          sourceAuthor: '',
          sourceTime: '',
          discussionUrl: '',
          leadHtml: '',
          blocks: [],
          references: [],
          tags: [],
          searchBlob: ''
        };
        continue;
      }

      if (tag === 'HR') {
        pushStory();
        continue;
      }

      if (!currentStory) continue;

      if (tag === 'DETAILS') {
        var links = Array.from(el.querySelectorAll('a')).map(function (a) {
          return { text: a.textContent.trim(), href: a.getAttribute('href') };
        });
        currentStory.references = currentStory.references.concat(links);
        continue;
      }

      if (tag === 'P') {
        var text = el.textContent.trim();
        if (!text) continue;

        // Tag line
        if (tagLineRe.test(text)) {
          var codes = Array.from(el.querySelectorAll('code'));
          if (codes.length) {
            currentStory.tags = codes.map(function (c) { return c.textContent.trim(); }).filter(Boolean);
          } else {
            var afterColon = text.replace(tagLineRe, '').trim();
            currentStory.tags = afterColon.split(/,\s*/).map(function (t) { return t.trim(); }).filter(Boolean);
          }
          continue;
        }

        // Source metadata line
        if (sourceLineRe.test(text)) {
          var discLink = el.querySelector('a');
          if (discLink) {
            currentStory.discussionUrl = discLink.getAttribute('href') || '';
          }
          var parts = text.split(/\s*·\s*/).map(function (p) { return p.trim(); }).filter(Boolean);
          var rawSrc = (parts[0] || '').toLowerCase();
          currentStory.sourceType = rawSrc === 'hn' ? 'hackernews' : rawSrc;
          currentStory.sourceLabel = (SOURCE_META[rawSrc] && SOURCE_META[rawSrc].label) || parts[0] || 'Fonte';
          if (parts[1] && !/^discussion$/i.test(parts[1])) currentStory.sourceAuthor = parts[1];
          if (parts[2] && !/^discussion$/i.test(parts[2])) currentStory.sourceTime = parts[2];
          continue;
        }

        // Structured callout block starting with <strong>「Label」</strong> or <strong>Label:</strong>
        var firstEl = el.firstElementChild;
        if (firstEl && firstEl.tagName === 'STRONG') {
          var strongText = firstEl.textContent.trim();
          var bracketMatch = strongText.match(/^[「【\[]([^」】\]]+)[」】\]]$/);
          if (bracketMatch) {
            var cleanLabel = bracketMatch[1].trim();
            var clone = el.cloneNode(true);
            if (clone.firstElementChild) clone.removeChild(clone.firstElementChild);
            var bodyHtml = clone.innerHTML.trim().replace(/^[:：\s]+/, '');
            currentStory.blocks.push({
              label: cleanLabel,
              kind: classifyBlockKind(cleanLabel),
              html: bodyHtml
            });
            continue;
          }
        }

        // Otherwise lead summary paragraph
        if (!currentStory.leadHtml) {
          currentStory.leadHtml = el.innerHTML.trim();
        } else {
          currentStory.leadHtml += '<br><br>' + el.innerHTML.trim();
        }
      }
    }
    pushStory();

    // Precompute search index text + word count
    var totalWords = 0;
    stories.forEach(function (s) {
      var tempText = [s.title, s.sourceAuthor, s.sourceLabel, s.sectionLabel, s.tags.join(' ')].join(' ');
      var div = document.createElement('div');
      div.innerHTML = s.leadHtml + ' ' + s.blocks.map(function (b) { return b.label + ' ' + b.html; }).join(' ');
      var bodyText = div.textContent || '';
      totalWords += bodyText.trim().split(/\s+/).filter(Boolean).length + s.title.split(/\s+/).length;
      s.searchBlob = (tempText + ' ' + bodyText).toLowerCase();
    });

    var avgScore = stories.length
      ? (stories.reduce(function (acc, s) { return acc + s.score; }, 0) / stories.length)
      : 0;

    return {
      fetchedCount: fetchedCount,
      selectedCount: selectedCount || stories.length,
      avgScore: avgScore,
      readMinutes: Math.max(1, Math.round(totalWords / 210)),
      stories: stories
    };
  }

  /* ---------- Render Interactive Reader ---------- */
  function initDigestReader() {
    var rawRoot = document.getElementById('nt-raw-source');
    var appEl = document.getElementById('nt-app');
    var contentEl = document.getElementById('content');
    if (!rawRoot || !appEl || !contentEl) return;

    var editionId = contentEl.getAttribute('data-edition') || 'latest';
    var parsed = parseDigest(rawRoot);
    if (!parsed.stories.length) {
      // Fallback gracefully to raw rendered markdown if unexpected structure
      document.documentElement.classList.remove('js-enabled');
      return;
    }

    // Mark hydrated so raw source hides cleanly
    document.body.classList.add('nt-hydrated');

    // Fill masthead stats
    var setStat = function (key, val) {
      var el = document.querySelector('[data-stat="' + key + '"]');
      if (el) el.textContent = val;
    };
    setStat('fetched', parsed.fetchedCount != null ? String(parsed.fetchedCount) : String(parsed.stories.length));
    setStat('selected', String(parsed.stories.length));
    setStat('avg-score', parsed.avgScore ? parsed.avgScore.toFixed(1) : '—');
    setStat('read-time', parsed.readMinutes + ' min');

    // Persistent user state
    var savedMap = safeGetJson(STORAGE_SAVED, {});
    var readMap = safeGetJson(STORAGE_READ, {});

    function storyKey(story) {
      return editionId + '::' + story.id;
    }

    function isSaved(story) {
      return Boolean(savedMap[storyKey(story)]);
    }

    function isRead(story) {
      return Boolean(readMap[storyKey(story)]);
    }

    // Active filter state
    var state = {
      section: 'all',
      source: 'all',
      minScore: 0,
      tag: null,
      onlySaved: false,
      query: '',
      compact: false
    };

    try {
      state.compact = localStorage.getItem(STORAGE_DENSITY) === '1';
    } catch (e) {}

    // Lead story = highest score (first occurrence)
    var leadId = parsed.stories.reduce(function (best, s) {
      return (!best || s.score > best.score) ? s : best;
    }, null);
    leadId = leadId ? leadId.id : null;

    // Build section & source filter controls
    var toolbar = document.getElementById('nt-toolbar');
    var sectionTabsEl = document.getElementById('nt-section-tabs');
    var sourceFiltersEl = document.getElementById('nt-source-filters');
    var activeFiltersEl = document.getElementById('nt-active-filters');
    var tocListEl = document.getElementById('nt-toc-list');
    var readPillEl = document.getElementById('nt-read-progress-pill');
    var topTagsEl = document.getElementById('nt-top-tags');
    var tagsCardEl = document.getElementById('nt-tags-card');
    var searchInput = document.getElementById('nt-search');
    var bookmarksToggle = document.getElementById('nt-bookmarks-toggle');
    var bookmarksCountEl = document.getElementById('nt-bookmarks-count');
    var densityToggle = document.getElementById('nt-density-toggle');

    function applyDensity() {
      document.body.classList.toggle('is-compact', state.compact);
      if (densityToggle) densityToggle.setAttribute('aria-pressed', String(state.compact));
    }
    applyDensity();

    // Collect sections
    var sectionOrder = [];
    var sectionCounts = {};
    parsed.stories.forEach(function (s) {
      if (!sectionCounts[s.sectionKey]) {
        sectionCounts[s.sectionKey] = { label: s.sectionLabel, count: 0 };
        sectionOrder.push(s.sectionKey);
      }
      sectionCounts[s.sectionKey].count++;
    });

    // Collect sources
    var sourceOrder = [];
    var sourceCounts = {};
    parsed.stories.forEach(function (s) {
      if (!sourceCounts[s.sourceType]) {
        sourceCounts[s.sourceType] = { label: s.sourceLabel, count: 0 };
        sourceOrder.push(s.sourceType);
      }
      sourceCounts[s.sourceType].count++;
    });

    // Collect top tags
    var tagFreq = {};
    parsed.stories.forEach(function (s) {
      s.tags.forEach(function (t) {
        var norm = t.toLowerCase();
        if (!tagFreq[norm]) tagFreq[norm] = { display: t, count: 0 };
        tagFreq[norm].count++;
      });
    });
    var topTags = Object.keys(tagFreq)
      .map(function (k) { return tagFreq[k]; })
      .sort(function (a, b) { return b.count - a.count || a.display.localeCompare(b.display); })
      .slice(0, 14);

    if (toolbar) toolbar.hidden = false;

    function renderFilterControls() {
      if (sectionTabsEl) {
        var tabsHtml =
          '<button type="button" class="nt-pill' + (state.section === 'all' ? ' is-active' : '') + '" data-section="all" role="tab">' +
            'Todas <span class="nt-pill-count">' + parsed.stories.length + '</span>' +
          '</button>';
        sectionOrder.forEach(function (key) {
          tabsHtml +=
            '<button type="button" class="nt-pill' + (state.section === key ? ' is-active' : '') + '" data-section="' + escapeHtml(key) + '" role="tab">' +
              escapeHtml(sectionCounts[key].label) + ' <span class="nt-pill-count">' + sectionCounts[key].count + '</span>' +
            '</button>';
        });
        sectionTabsEl.innerHTML = tabsHtml;
      }

      if (sourceFiltersEl && sourceOrder.length > 1) {
        var srcHtml =
          '<button type="button" class="nt-pill' + (state.source === 'all' ? ' is-active' : '') + '" data-source="all">Todas fontes</button>';
        sourceOrder.forEach(function (key) {
          srcHtml +=
            '<button type="button" class="nt-pill' + (state.source === key ? ' is-active' : '') + '" data-source="' + escapeHtml(key) + '">' +
              escapeHtml(sourceCounts[key].label) +
            '</button>';
        });
        sourceFiltersEl.innerHTML = srcHtml;
      }

      document.querySelectorAll('#nt-score-filters .nt-pill').forEach(function (btn) {
        var val = parseFloat(btn.getAttribute('data-min-score') || '0');
        btn.classList.toggle('is-active', val === state.minScore);
      });

      // Top tags cloud
      if (topTagsEl && tagsCardEl && topTags.length) {
        tagsCardEl.hidden = false;
        topTagsEl.innerHTML = topTags.map(function (t) {
          var active = state.tag && state.tag.toLowerCase() === t.display.toLowerCase();
          return '<button type="button" class="nt-tag' + (active ? ' is-active' : '') + '" data-tag="' + escapeHtml(t.display) + '">' +
            escapeHtml(t.display) + (t.count > 1 ? ' · ' + t.count : '') +
          '</button>';
        }).join('');
      }

      // Active filter chips bar
      if (activeFiltersEl) {
        var chips = [];
        if (state.tag) {
          chips.push('<button type="button" class="nt-filter-chip" data-clear="tag">Tag: ' + escapeHtml(state.tag) + ' ✕</button>');
        }
        if (state.onlySaved) {
          chips.push('<button type="button" class="nt-filter-chip" data-clear="saved">Apenas salvos ✕</button>');
        }
        if (state.query) {
          chips.push('<button type="button" class="nt-filter-chip" data-clear="query">Busca: “' + escapeHtml(state.query) + '” ✕</button>');
        }
        if (chips.length) {
          activeFiltersEl.hidden = false;
          activeFiltersEl.innerHTML =
            '<span>Filtros ativos:</span>' + chips.join('') +
            '<button type="button" class="nt-clear-btn" data-clear="all">Limpar tudo</button>';
        } else {
          activeFiltersEl.hidden = true;
          activeFiltersEl.innerHTML = '';
        }
      }
    }

    function updateCounters() {
      var savedCount = parsed.stories.filter(isSaved).length;
      if (bookmarksCountEl) {
        bookmarksCountEl.textContent = String(savedCount);
        bookmarksCountEl.hidden = savedCount === 0;
      }
      if (bookmarksToggle) {
        bookmarksToggle.setAttribute('aria-pressed', String(state.onlySaved));
      }
      var readCount = parsed.stories.filter(isRead).length;
      if (readPillEl) {
        readPillEl.textContent = readCount + '/' + parsed.stories.length + ' lidos';
      }
    }

    function renderStoryCard(story, showLeadStyle, animIdx) {
      var saved = isSaved(story);
      var read = isRead(story);
      var srcInfo = SOURCE_META[story.sourceType] || { label: story.sourceLabel, icon: SOURCE_META.rss.icon };
      var hasDetails = story.blocks.length > 0 || story.references.length > 0;

      var blocksHtml = story.blocks.map(function (b) {
        return (
          '<div class="nt-block" data-kind="' + escapeHtml(b.kind) + '">' +
            '<span class="nt-block-label">' + escapeHtml(b.label) + '</span>' +
            '<p class="nt-block-body">' + b.html + '</p>' +
          '</div>'
        );
      }).join('');

      var refsHtml = '';
      if (story.references.length) {
        refsHtml =
          '<details class="nt-refs">' +
            '<summary>Referências e fontes (' + story.references.length + ')</summary>' +
            '<ul>' +
              story.references.map(function (r) {
                return '<li><a href="' + escapeHtml(r.href) + '" target="_blank" rel="noopener">' + escapeHtml(r.text || r.href) + '</a></li>';
              }).join('') +
            '</ul>' +
          '</details>';
      }

      var tagsHtml = story.tags.map(function (t) {
        var active = state.tag && state.tag.toLowerCase() === t.toLowerCase();
        return '<button type="button" class="nt-tag' + (active ? ' is-active' : '') + '" data-tag="' + escapeHtml(t) + '">' + escapeHtml(t) + '</button>';
      }).join('');

      var titleHtml = story.url
        ? '<a href="' + escapeHtml(story.url) + '" target="_blank" rel="noopener">' + escapeHtml(story.title) + '<span class="nt-ext-arrow" aria-hidden="true">↗</span></a>'
        : escapeHtml(story.title);

      var classes = ['nt-story'];
      if (showLeadStyle) classes.push('is-lead');
      if (read) classes.push('is-read');
      if (hasDetails) classes.push('has-details');

      return (
        '<article id="' + escapeHtml(story.id) + '" class="' + classes.join(' ') + '" data-story-id="' + escapeHtml(story.id) + '" style="animation-delay:' + Math.min(animIdx * 35, 280) + 'ms">' +
          (showLeadStyle ? '<div class="nt-lead-banner">★ Destaque da Edição</div>' : '') +
          '<div class="nt-story-meta">' +
            '<div class="nt-story-source-row">' +
              '<span class="nt-source-badge" data-source="' + escapeHtml(story.sourceType) + '">' + srcInfo.icon + '<span>' + escapeHtml(srcInfo.label) + '</span></span>' +
              (story.sourceAuthor ? '<span class="nt-meta-dot">·</span><span>' + escapeHtml(story.sourceAuthor) + '</span>' : '') +
              (story.sourceTime ? '<span class="nt-meta-dot">·</span><span>' + escapeHtml(story.sourceTime) + '</span>' : '') +
              (story.discussionUrl ? '<span class="nt-meta-dot">·</span><a class="nt-discussion-link" href="' + escapeHtml(story.discussionUrl) + '" target="_blank" rel="noopener">Discussão ↗</a>' : '') +
            '</div>' +
            '<div class="nt-story-badges">' +
              '<span class="nt-score-pill" data-tier="' + escapeHtml(story.tier) + '" title="Nota de relevância atribuída pela IA">' +
                escapeHtml(story.scoreText) + '<span class="nt-score-denom">/10</span>' +
              '</span>' +
            '</div>' +
          '</div>' +
          '<h3 class="nt-story-title">' + titleHtml + '</h3>' +
          (story.leadHtml ? '<p class="nt-story-lead">' + story.leadHtml + '</p>' : '') +
          (blocksHtml ? '<div class="nt-story-blocks">' + blocksHtml + '</div>' : '') +
          refsHtml +
          '<div class="nt-story-footer">' +
            '<div class="nt-tags">' + tagsHtml + '</div>' +
            '<div class="nt-card-actions">' +
              '<button type="button" class="nt-action-btn nt-expand-btn" data-action="expand">Detalhes</button>' +
              '<button type="button" class="nt-action-btn nt-read-btn is-read-btn' + (read ? ' is-active' : '') + '" data-action="read" title="Marcar como lido">' +
                '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
                '<span>' + (read ? 'Lido' : 'Marcar lido') + '</span>' +
              '</button>' +
              '<button type="button" class="nt-action-btn' + (saved ? ' is-saved' : '') + '" data-action="save" title="Salvar para depois">' +
                '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 2.8h8a.8.8 0 0 1 .8.8v10l-4.8-3-4.8 3v-10a.8.8 0 0 1 .8-.8z" stroke-linejoin="round"/></svg>' +
                '<span>' + (saved ? 'Salvo' : 'Salvar') + '</span>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }

    var activeObserver = null;
    function setupScrollSpy(visibleStories) {
      if (activeObserver) activeObserver.disconnect();
      if (!('IntersectionObserver' in window) || !visibleStories.length) return;

      activeObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.getAttribute('data-story-id');
          document.querySelectorAll('.nt-toc-link').forEach(function (a) {
            a.classList.toggle('is-active', a.getAttribute('data-target') === id);
          });
        });
      }, { rootMargin: '-18% 0px -68% 0px', threshold: 0 });

      visibleStories.forEach(function (s) {
        var el = document.getElementById(s.id);
        if (el) activeObserver.observe(el);
      });
    }

    function renderToc(visibleStories) {
      if (!tocListEl) return;
      tocListEl.innerHTML = visibleStories.map(function (s) {
        return (
          '<li>' +
            '<a class="nt-toc-link' + (isRead(s) ? ' is-read' : '') + '" href="#' + escapeHtml(s.id) + '" data-target="' + escapeHtml(s.id) + '">' +
              '<span class="nt-toc-text">' + escapeHtml(s.title) + '</span>' +
              '<span class="nt-toc-score" data-tier="' + escapeHtml(s.tier) + '">' + escapeHtml(s.scoreText) + '</span>' +
            '</a>' +
          '</li>'
        );
      }).join('');
    }

    function getFilteredStories() {
      var q = state.query.trim().toLowerCase();
      return parsed.stories.filter(function (s) {
        if (state.section !== 'all' && s.sectionKey !== state.section) return false;
        if (state.source !== 'all' && s.sourceType !== state.source) return false;
        if (state.minScore > 0 && s.score < state.minScore) return false;
        if (state.onlySaved && !isSaved(s)) return false;
        if (state.tag) {
          var targetTag = state.tag.toLowerCase();
          if (!s.tags.some(function (t) { return t.toLowerCase() === targetTag; })) return false;
        }
        if (q && s.searchBlob.indexOf(q) === -1) return false;
        return true;
      });
    }

    function renderAll() {
      renderFilterControls();
      updateCounters();

      var visible = getFilteredStories();
      var isUnfiltered = state.section === 'all' && state.source === 'all' && state.minScore === 0 && !state.tag && !state.onlySaved && !state.query;

      if (!visible.length) {
        appEl.innerHTML =
          '<div class="nt-no-results">' +
            '<h3>Nenhuma notícia encontrada com esses filtros</h3>' +
            '<p>Tente remover um filtro ou limpar a busca para ver toda a edição de hoje.</p>' +
            '<button type="button" class="nt-primary-btn" data-clear="all">Mostrar toda a edição</button>' +
          '</div>';
        renderToc([]);
        return;
      }

      // Group by section while preserving editorial order
      var groups = [];
      var groupMap = {};
      visible.forEach(function (s) {
        if (!groupMap[s.sectionKey]) {
          groupMap[s.sectionKey] = { key: s.sectionKey, label: s.sectionLabel, items: [] };
          groups.push(groupMap[s.sectionKey]);
        }
        groupMap[s.sectionKey].items.push(s);
      });

      var html = '';
      var animIdx = 0;
      groups.forEach(function (g) {
        if (groups.length > 1 || state.section !== 'all') {
          html +=
            '<div class="nt-section-heading">' +
              '<h2>' + escapeHtml(g.label) + '</h2>' +
              '<span class="nt-section-count">' + g.items.length + '</span>' +
            '</div>';
        }
        g.items.forEach(function (story) {
          var showLead = isUnfiltered && story.id === leadId;
          html += renderStoryCard(story, showLead, animIdx++);
        });
      });

      appEl.innerHTML = html;
      renderToc(visible);
      setupScrollSpy(visible);
    }

    function resetFilters() {
      state.section = 'all';
      state.source = 'all';
      state.minScore = 0;
      state.tag = null;
      state.onlySaved = false;
      state.query = '';
      if (searchInput) searchInput.value = '';
      renderAll();
    }

    /* ---------- Event Delegation ---------- */
    document.addEventListener('click', function (e) {
      var secBtn = e.target.closest('[data-section]');
      if (secBtn) {
        state.section = secBtn.getAttribute('data-section');
        renderAll();
        return;
      }

      var srcBtn = e.target.closest('[data-source].nt-pill');
      if (srcBtn) {
        state.source = srcBtn.getAttribute('data-source');
        renderAll();
        return;
      }

      var scoreBtn = e.target.closest('[data-min-score]');
      if (scoreBtn) {
        state.minScore = parseFloat(scoreBtn.getAttribute('data-min-score') || '0');
        renderAll();
        return;
      }

      var tagBtn = e.target.closest('[data-tag]');
      if (tagBtn) {
        var clickedTag = tagBtn.getAttribute('data-tag');
        state.tag = (state.tag && state.tag.toLowerCase() === clickedTag.toLowerCase()) ? null : clickedTag;
        renderAll();
        return;
      }

      var clearBtn = e.target.closest('[data-clear]');
      if (clearBtn) {
        var what = clearBtn.getAttribute('data-clear');
        if (what === 'all') { resetFilters(); return; }
        if (what === 'tag') state.tag = null;
        if (what === 'saved') state.onlySaved = false;
        if (what === 'query') { state.query = ''; if (searchInput) searchInput.value = ''; }
        renderAll();
        return;
      }

      var actionBtn = e.target.closest('[data-action]');
      if (actionBtn) {
        var card = actionBtn.closest('.nt-story');
        if (!card) return;
        var sid = card.getAttribute('data-story-id');
        var story = parsed.stories.find(function (s) { return s.id === sid; });
        if (!story) return;

        var action = actionBtn.getAttribute('data-action');
        if (action === 'expand') {
          var expanded = card.classList.toggle('is-expanded');
          actionBtn.textContent = expanded ? 'Ocultar' : 'Detalhes';
          return;
        }
        if (action === 'save') {
          var sk = storyKey(story);
          if (savedMap[sk]) delete savedMap[sk];
          else savedMap[sk] = true;
          safeSetJson(STORAGE_SAVED, savedMap);
          renderAll();
          return;
        }
        if (action === 'read') {
          var rk = storyKey(story);
          if (readMap[rk]) delete readMap[rk];
          else readMap[rk] = true;
          safeSetJson(STORAGE_READ, readMap);
          renderAll();
          return;
        }
      }
    });

    if (searchInput) {
      var debounceTimer = null;
      searchInput.addEventListener('input', function () {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(function () {
          state.query = searchInput.value;
          renderAll();
        }, 120);
      });
    }

    if (bookmarksToggle) {
      bookmarksToggle.addEventListener('click', function () {
        state.onlySaved = !state.onlySaved;
        renderAll();
      });
    }

    if (densityToggle) {
      densityToggle.addEventListener('click', function () {
        state.compact = !state.compact;
        try { localStorage.setItem(STORAGE_DENSITY, state.compact ? '1' : '0'); } catch (e) {}
        applyDensity();
      });
    }

    // Keyboard shortcuts: "/" focuses search, "Escape" blurs/clears drawer
    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && searchInput && document.activeElement !== searchInput && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
      } else if (e.key === 'Escape') {
        var drawer = document.getElementById('nt-mobile-drawer');
        if (drawer && !drawer.hidden) {
          drawer.hidden = true;
        } else if (document.activeElement === searchInput) {
          searchInput.blur();
        }
      }
    });

    // Mobile drawer (clones live TOC & archive into bottom sheet)
    var fabBtn = document.getElementById('nt-mobile-toc-btn');
    var drawer = document.getElementById('nt-mobile-drawer');
    var drawerBody = document.getElementById('nt-drawer-body');
    var drawerClose = document.getElementById('nt-drawer-close');

    if (fabBtn && drawer && drawerBody) {
      fabBtn.addEventListener('click', function () {
        var sidebar = document.querySelector('.nt-sidebar');
        if (sidebar) {
          drawerBody.innerHTML = sidebar.innerHTML;
          drawerBody.querySelectorAll('.nt-toc-link, .nt-archive-link, .nt-tag').forEach(function (a) {
            a.addEventListener('click', function () { drawer.hidden = true; });
          });
        }
        drawer.hidden = false;
      });
      if (drawerClose) {
        drawerClose.addEventListener('click', function () { drawer.hidden = true; });
      }
      drawer.addEventListener('click', function (e) {
        if (e.target === drawer) drawer.hidden = true;
      });
    }

    appEl.classList.add('is-initial');
    renderAll();
    setTimeout(function () { appEl.classList.remove('is-initial'); }, 500);
  }

  document.addEventListener('DOMContentLoaded', function () {
    setupThemeToggle();
    setupReadingProgress();
    hydrateArchiveDatesAndPager();
    initDigestReader();
  });
})();
