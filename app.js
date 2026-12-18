/**
 * Shift Schedule 2026+ Web Application & PWA (v1.3)
 * Modular 5-Shift Generator (А, Б, В, Г, Д) with Multi-Year Support,
 * Persistent Shift Filter, Offline SVG Icons, Mobile Month Modal,
 * Notes Persistence, Auto-Focus Today, and Hardened Feedback API.
 */

(function () {
  'use strict';

  // --- 0. Local Inline SVG Icons (100% Offline Ready) ---
  const Icons = {
    calendar: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`,
    editNote: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
    arrowOutward: `<svg class="icon open-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>`,
    trash: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
    stepForward: `<svg class="icon step-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>`,
    stepReturn: `<svg class="icon step-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>`,
    swapArrows: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 16V4m0 0L3 8m4-4 4 4M17 8v12m0 0 4-4m-4 4-4-4"/></svg>`,
    shiftNight: `<svg class="icon shift-mini-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    shiftMorning: `<svg class="icon shift-mini-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    shiftEvening: `<svg class="icon shift-mini-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 18a5 5 0 0 0-10 0"/><line x1="12" y1="9" x2="12" y2="3"/><line x1="4.22" y1="10.22" x2="5.64" y2="11.64"/><line x1="1" y1="18" x2="3" y2="18"/><line x1="21" y1="18" x2="23" y2="18"/><line x1="18.36" y1="11.64" x2="19.78" y2="10.22"/></svg>`,
    closeX: `<svg class="icon action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    bell: `<svg class="icon action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
    bookmarkPlus: `<svg class="icon action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/><line x1="12" y1="7" x2="12" y2="13"/><line x1="9" y1="10" x2="15" y2="10"/></svg>`,
    linkChain: `<svg class="icon action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
    shareIos: `<svg class="icon action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>`
  };

  // --- 1. PWA Service Worker Registration (Auto-Refresh on Controller Upgrade) ---
  if ('serviceWorker' in navigator) {
    let refreshingSw = false;
    const hadController = Boolean(navigator.serviceWorker.controller);

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController || refreshingSw) return;
      refreshingSw = true;
      window.location.reload();
    });

    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch((err) => {
        console.warn('Service Worker registration failed:', err);
      });
    });
  }

  // --- 2. Constants & Configuration ---
  const CONFIG = {
    CANONICAL_URL: "https://sunpp-shift-schedule.vercel.app/",
    REF_DATE_UTC: Date.UTC(2026, 0, 1),
    CYCLE_PATTERN: [1, 1, 1, null, null, 3, 3, 3, null, null, 2, 2, 2, null, null],
    SHIFTS_LIST: ["А", "Б", "В", "Г", "Д"],
    SHIFT_BASE_INDICES: { "А": 2, "Б": 11, "В": 8, "Г": 5, "Д": 14 },
    MONTH_NAMES: [
      "Січень", "Лютий", "Березень", "Квітень", "Травень", "Червень",
      "Липень", "Серпень", "Вересень", "Жовтень", "Листопад", "Грудень"
    ],
    DAY_NAMES: ["нд", "пн", "вт", "ср", "чт", "пт", "сб"],
    STORAGE_KEYS: {
      NOTES: "shift_schedule_notes_v2",
      THEME: "shift_schedule_theme",
      FEEDBACKS: "shift_schedule_feedbacks",
      USAGE_STATS: "shift_schedule_usage_stats_v1",
      OUTBOX: "shift_schedule_outbox_v2",
      ACTIVE_FILTER: "shift_schedule_active_filter_v1",
      FEATURE_DISCOVERY: "shift_schedule_feature_discovery_v1"
    },
    MOBILE_BREAKPOINT_QUERY: "(max-width: 768px)"
  };

  // --- 3. Application State ---
  const State = {
    today: new Date(),
    todayKey: "",
    currentYear: new Date().getFullYear() || 2026,
    activeFilter: "all",
    activeNoteTarget: null,
    selectedRating: 5,
    currentModalMonthIdx: 0,
    isMonthModalOpen: false
  };

  // --- 4. Storage & Utility Helpers ---
  const Utils = {
    _toastTimer: null,

    getShiftName(shift) {
      switch (shift) {
        case 1: return "Нічна";
        case 2: return "Ранкова";
        case 3: return "Вечірня";
        default: return "";
      }
    },

    pluralizeDays(n) {
      const abs = Math.abs(n) % 100;
      const last = abs % 10;
      if (abs >= 11 && abs <= 19) return `${n} днів`;
      if (last === 1) return `${n} день`;
      if (last >= 2 && last <= 4) return `${n} дні`;
      return `${n} днів`;
    },

    getStatusIcon(statusTag) {
      if (!statusTag || statusTag === "normal") return "";
      if (statusTag.includes("Підміна")) return "⇄";
      if (statusTag.includes("Лікарняний")) return "✚";
      if (statusTag.includes("Відпустка")) return "⛱︎";
      return "✎";
    },

    safeGetItem(key, defaultValue = null) {
      try {
        const raw = localStorage.getItem(key);
        return raw !== null ? raw : defaultValue;
      } catch (e) {
        console.warn("localStorage read failed:", e);
        return defaultValue;
      }
    },

    safeSetItem(key, value) {
      try {
        localStorage.setItem(key, value);
      } catch (e) {
        console.warn("localStorage write failed:", e);
      }
    },

    escapeHtml(str) {
      const text = str == null ? "" : String(str);
      return text.replace(/[&<>"']/g, function (m) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
      });
    },

    formatDateKey(year, monthIdx, day) {
      const mm = String(monthIdx + 1).padStart(2, '0');
      const dd = String(day).padStart(2, '0');
      return `${year}-${mm}-${dd}`;
    },

    makeNoteKey(dateStr, shiftGroup) {
      return `${dateStr}_${shiftGroup}`;
    },

    isMobileView() {
      return window.matchMedia(CONFIG.MOBILE_BREAKPOINT_QUERY).matches;
    },

    showToast(message, duration = 3500) {
      const toast = document.getElementById("toastNotification");
      if (!toast) return;
      if (this._toastTimer) {
        clearTimeout(this._toastTimer);
      }
      toast.textContent = message;
      toast.classList.add("active");
      this._toastTimer = setTimeout(() => {
        toast.classList.remove("active");
        this._toastTimer = null;
      }, duration);
    },

    updateModalScrollLock() {
      const activeModals = document.querySelectorAll(".modal-backdrop.active");
      if (activeModals.length > 0) {
        document.body.classList.add("modal-open");
      } else {
        document.body.classList.remove("modal-open");
      }
    }
  };

  // --- 4.5. Anonymous Event Counters (no user identifiers) ---
  const Analytics = {
    track(eventName) {
      try {
        if (!navigator.onLine) return;
        fetch('/api/track-event', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ event: eventName }),
          keepalive: true
        }).catch(() => {});
      } catch (e) {
        // Counters must never break the app
      }
    },

    trackOncePerSession(eventName) {
      try {
        const key = `shift_schedule_evt_${eventName}`;
        if (sessionStorage.getItem(key)) return;
        sessionStorage.setItem(key, '1');
      } catch (e) {
        // sessionStorage unavailable: fall through and just track
      }
      this.track(eventName);
    }
  };

  // --- 5. Storage Service ---
  const StorageService = {
    getUsageStats() {
      try {
        const raw = Utils.safeGetItem(CONFIG.STORAGE_KEYS.USAGE_STATS);
        return raw ? JSON.parse(raw) : {
          visitCount: 1,
          firstVisit: new Date().toISOString(),
          lastVisit: new Date().toISOString()
        };
      } catch (e) {
        return { visitCount: 1, firstVisit: new Date().toISOString(), lastVisit: new Date().toISOString() };
      }
    },

    trackUsage() {
      try {
        const raw = Utils.safeGetItem(CONFIG.STORAGE_KEYS.USAGE_STATS);
        const stats = raw ? JSON.parse(raw) : {
          visitCount: 0,
          firstVisit: new Date().toISOString(),
          lastVisit: new Date().toISOString()
        };
        stats.visitCount = (stats.visitCount || 0) + 1;
        stats.lastVisit = new Date().toISOString();
        Utils.safeSetItem(CONFIG.STORAGE_KEYS.USAGE_STATS, JSON.stringify(stats));

        setTimeout(() => {
          if (navigator.onLine) {
            fetch(`/api/track-visit`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                isFirstVisit: stats.visitCount === 1,
                visitCount: stats.visitCount
              })
            }).catch(() => {});
          }
        }, 2000);

        return stats;
      } catch (e) {
        return { visitCount: 1, firstVisit: new Date().toISOString(), lastVisit: new Date().toISOString() };
      }
    },

    getStoredNotes() {
      try {
        const raw = Utils.safeGetItem(CONFIG.STORAGE_KEYS.NOTES);
        let notes = raw ? JSON.parse(raw) : {};
        if (!notes || typeof notes !== 'object' || Array.isArray(notes)) {
          notes = {};
        }
        let modified = false;
        const emojiMap = {
          "🏖️ Відпустка": "⛱︎ Відпустка",
          "🤒 Лікарняний": "✚ Лікарняний",
          "⚡ Понаднормово": "✎ Інше",
          "🔄 Заміна": "⇄ Підміна",
          "📝 Особисте": "✎ Інше",
          "⚡︎ Понаднормово": "✎ Інше",
          "⇄ Заміна": "⇄ Підміна",
          "✎ Особисте": "✎ Інше"
        };
        Object.keys(notes).forEach(key => {
          if (notes[key] && emojiMap[notes[key].statusTag]) {
            notes[key].statusTag = emojiMap[notes[key].statusTag];
            modified = true;
          }
        });
        if (modified) {
          Utils.safeSetItem(CONFIG.STORAGE_KEYS.NOTES, JSON.stringify(notes));
        }
        return notes;
      } catch (e) {
        return {};
      }
    },

    saveStoredNotes(notes) {
      Utils.safeSetItem(CONFIG.STORAGE_KEYS.NOTES, JSON.stringify(notes));
    },

    setNote(dateStr, shiftGroup, noteData) {
      const notes = this.getStoredNotes();
      const key = Utils.makeNoteKey(dateStr, shiftGroup);
      if (!noteData || (!noteData.text && (!noteData.statusTag || noteData.statusTag === "normal"))) {
        delete notes[key];
      } else {
        notes[key] = noteData;
      }
      this.saveStoredNotes(notes);
    }
  };

  // --- 6. Shift Calculation Engine ---
  const ShiftEngine = {
    calculateShift(shiftGroup, year, monthIdx, day) {
      const targetUtc = Date.UTC(year, monthIdx, day);
      const diffDays = Math.round((targetUtc - CONFIG.REF_DATE_UTC) / (86400 * 1000));
      const baseIdx = CONFIG.SHIFT_BASE_INDICES[shiftGroup];
      if (baseIdx === undefined) return null;

      const cycleIdx = ((baseIdx + diffDays) % 15 + 15) % 15;
      return CONFIG.CYCLE_PATTERN[cycleIdx];
    },

    calculateMonthStats(shiftGroup, year, monthIdx) {
      const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
      let workDays = 0;
      let shift1 = 0;
      let shift2 = 0;
      let shift3 = 0;
      let offDays = 0;

      for (let d = 1; d <= daysInMonth; d++) {
        const val = this.calculateShift(shiftGroup, year, monthIdx, d);
        if (val === 1) { shift1++; workDays++; }
        else if (val === 2) { shift2++; workDays++; }
        else if (val === 3) { shift3++; workDays++; }
        else { offDays++; }
      }

      return { daysInMonth, workDays, shift1, shift2, shift3, offDays };
    }
  };

  // --- 7. Theme Service ---
  const ThemeService = {
    init() {
      const rawTheme = Utils.safeGetItem(CONFIG.STORAGE_KEYS.THEME, "dark");
      const savedTheme = (rawTheme === "light" || rawTheme === "dark") ? rawTheme : "dark";
      document.documentElement.setAttribute("data-theme", savedTheme);
      this.updateIcon(savedTheme);
    },

    toggle() {
      const current = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", current);
      Utils.safeSetItem(CONFIG.STORAGE_KEYS.THEME, current);
      this.updateIcon(current);
      Analytics.track("theme_toggle");
    },

    updateIcon(theme) {
      const btnThemeToggle = document.getElementById("btnThemeToggle");
      if (btnThemeToggle) {
        btnThemeToggle.setAttribute("aria-checked", theme === "light" ? "true" : "false");
        btnThemeToggle.setAttribute("title", theme === "light" ? "Увімкнути темну тему" : "Увімкнути світлу тему");
      }
      const metaThemeColor = document.querySelector('meta[name="theme-color"]');
      if (metaThemeColor) {
        metaThemeColor.setAttribute("content", theme === "light" ? "#f2f4f8" : "#090d16");
      }
    }
  };

  // --- 7.5. New Feature Discovery Spotlight (7-Day Window or Until First Action) ---
  const FeatureDiscovery = {
    TTL_MS: 7 * 24 * 60 * 60 * 1000,

    getState() {
      try {
        const raw = Utils.safeGetItem(CONFIG.STORAGE_KEYS.FEATURE_DISCOVERY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === "object" && typeof parsed.firstSeenAt === "number") {
            return parsed;
          }
        }
      } catch {
        // Ignore parse error and re-seed
      }
      const initial = {
        firstSeenAt: Date.now(),
        swapSeen: false,
        remindSeen: false
      };
      Utils.safeSetItem(CONFIG.STORAGE_KEYS.FEATURE_DISCOVERY, JSON.stringify(initial));
      return initial;
    },

    isWithinWindow(state) {
      return (Date.now() - state.firstSeenAt) < this.TTL_MS;
    },

    shouldHighlightSwap() {
      const st = this.getState();
      return !st.swapSeen && this.isWithinWindow(st);
    },

    shouldHighlightRemind() {
      const st = this.getState();
      return !st.remindSeen && this.isWithinWindow(st);
    },

    markSwapUsed() {
      const st = this.getState();
      if (!st.swapSeen) {
        st.swapSeen = true;
        Utils.safeSetItem(CONFIG.STORAGE_KEYS.FEATURE_DISCOVERY, JSON.stringify(st));
      }
      this.syncUI();
    },

    markRemindUsed() {
      const st = this.getState();
      if (!st.remindSeen) {
        st.remindSeen = true;
        Utils.safeSetItem(CONFIG.STORAGE_KEYS.FEATURE_DISCOVERY, JSON.stringify(st));
      }
      this.syncUI();
    },

    syncUI() {
      const showSwap = this.shouldHighlightSwap();
      const showRemind = this.shouldHighlightRemind();

      document.querySelectorAll(".btn-swap-open, #btnMonthModalSwap, #btnStartSwapFromNote").forEach((el) => {
        el.classList.toggle("is-feature-new", showSwap);
      });

      document.querySelectorAll("#btnRemindSwap, #btnRemindFromNote").forEach((el) => {
        el.classList.toggle("is-feature-new-bell", showRemind);
      });
    }
  };

  // --- 8. Telegram & Outbox Service ---
  const TelegramService = {
    _flushPromise: null,

    _getOutboxItemKey(item) {
      if (item && item.id) return String(item.id);
      const ts = (item && item.timestamp) ? item.timestamp : 0;
      const body = item ? (item.payload || item.text || "") : "";
      return `legacy-${ts}-${JSON.stringify(body)}`;
    },

    queueOutboxItem(payload, successToast) {
      try {
        let outbox = [];
        try {
          const parsed = JSON.parse(Utils.safeGetItem(CONFIG.STORAGE_KEYS.OUTBOX, "[]"));
          if (Array.isArray(parsed)) outbox = parsed;
        } catch {
          outbox = [];
        }
        const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        outbox.push({ id, payload, successToast, timestamp: Date.now() });
        Utils.safeSetItem(CONFIG.STORAGE_KEYS.OUTBOX, JSON.stringify(outbox));
      } catch (e) {
        console.warn("Outbox queue error:", e);
      }
    },

    flushOutbox() {
      if (!navigator.onLine) return Promise.resolve();
      if (this._flushPromise) return this._flushPromise;

      this._flushPromise = (async () => {
        try {
          let outbox = [];
          try {
            const parsed = JSON.parse(Utils.safeGetItem(CONFIG.STORAGE_KEYS.OUTBOX, "[]"));
            if (Array.isArray(parsed)) outbox = parsed;
          } catch {
            outbox = [];
          }
          if (outbox.length === 0) return;

          const doneKeys = new Set();
          for (const item of outbox) {
            try {
              const bodyPayload = item.payload || { text: item.text };
              const res = await fetch(`/api/send-message`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(bodyPayload)
              });
              const data = await res.json().catch(() => ({}));
              if (res.ok && data.ok) {
                doneKeys.add(this._getOutboxItemKey(item));
                if (item.successToast) {
                  Utils.showToast(item.successToast);
                }
              } else if (res.status === 429 || res.status >= 500) {
                // Keep item in outbox for subsequent retry
              } else {
                doneKeys.add(this._getOutboxItemKey(item));
              }
            } catch {
              // Network error: keep item in outbox for retry
            }
          }

          let latestOutbox = [];
          try {
            const parsed = JSON.parse(Utils.safeGetItem(CONFIG.STORAGE_KEYS.OUTBOX, "[]"));
            if (Array.isArray(parsed)) latestOutbox = parsed;
          } catch {
            latestOutbox = [];
          }
          const remaining = latestOutbox.filter(entry => !doneKeys.has(this._getOutboxItemKey(entry)));
          Utils.safeSetItem(CONFIG.STORAGE_KEYS.OUTBOX, JSON.stringify(remaining));
        } catch (e) {
          console.warn("Outbox flush failed:", e);
        }
      })().finally(() => {
        this._flushPromise = null;
      });

      return this._flushPromise;
    },

    sendOrQueue(payload, successMsg, offlineMsg) {
      if (!navigator.onLine) {
        this.queueOutboxItem(payload, successMsg);
        Utils.showToast(offlineMsg);
        return;
      }

      fetch(`/api/send-message`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.ok) {
          Utils.showToast(successMsg);
        } else if (res.status === 429) {
          Utils.showToast("Забагато запитів. Спробуйте пізніше.");
        } else {
          this.queueOutboxItem(payload, successMsg);
          Utils.showToast(offlineMsg);
        }
      }).catch(() => {
        this.queueOutboxItem(payload, successMsg);
        Utils.showToast(offlineMsg);
      });
    }
  };

  // --- 9. Table DOM Generator Module ---
  const TableBuilder = {
    buildMonthTable(year, monthIdx, notes, activeFilter, onCellClick, swapOptions = null) {
      const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
      const tableWrapper = document.createElement("div");
      tableWrapper.className = "table-wrapper";

      const table = document.createElement("table");
      table.className = "calendar-table";
      if (swapOptions) {
        table.classList.add("calendar-table-swap");
      }

      const s1 = swapOptions ? swapOptions.swap1 : null;
      const s2 = swapOptions ? swapOptions.swap2 : null;
      const p1 = swapOptions ? swapOptions.payback1 : null;
      const p2 = swapOptions ? swapOptions.payback2 : null;

      const thead = document.createElement("thead");
      const trHead1 = document.createElement("tr");

      const thEmpty = document.createElement("th");
      thEmpty.textContent = "Зміна";
      trHead1.appendChild(thEmpty);

      const isTodayMonth = year === State.today.getFullYear() && monthIdx === State.today.getMonth();
      const todayDateNum = State.today.getDate();

      for (let d = 1; d <= daysInMonth; d++) {
        const dateObj = new Date(year, monthIdx, d);
        const dayOfWeek = dateObj.getDay();
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

        const th = document.createElement("th");
        th.textContent = d;
        th.dataset.day = String(d);
        if (isWeekend) th.classList.add("is-weekend");
        if (isTodayMonth && d === todayDateNum) th.classList.add("is-today-head");
        trHead1.appendChild(th);
      }
      thead.appendChild(trHead1);

      const trHead2 = document.createElement("tr");
      const thSubEmpty = document.createElement("th");
      thSubEmpty.textContent = "";
      trHead2.appendChild(thSubEmpty);

      for (let d = 1; d <= daysInMonth; d++) {
        const dateObj = new Date(year, monthIdx, d);
        const dayOfWeek = dateObj.getDay();
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

        const th = document.createElement("th");
        th.textContent = CONFIG.DAY_NAMES[dayOfWeek];
        if (isWeekend) th.classList.add("is-weekend");
        if (isTodayMonth && d === todayDateNum) th.classList.add("is-today-head");
        if (s1 && s1.year === year && s1.monthIdx === monthIdx && s1.day === d) {
          th.classList.add("swap-col-1");
        }
        if (s2 && s2.year === year && s2.monthIdx === monthIdx && s2.day === d) {
          th.classList.add("swap-col-2");
        }
        if (p1 && p1.year === year && p1.monthIdx === monthIdx && p1.day === d) {
          th.classList.add("payback-col-1");
        }
        if (p2 && p2.year === year && p2.monthIdx === monthIdx && p2.day === d) {
          th.classList.add("payback-col-2");
        }
        trHead2.appendChild(th);
      }
      thead.appendChild(trHead2);
      table.appendChild(thead);

      const tbody = document.createElement("tbody");
      const visibleShifts = (swapOptions || activeFilter === "all") ? CONFIG.SHIFTS_LIST : [activeFilter];
      const involvedShifts = new Set([s1, s2, p1, p2].filter(Boolean).map(item => item.shiftGroup));
      const lead1 = (swapOptions && swapOptions.activeStep === "payback" && p1) ? p1 : s1;
      const lead2 = (swapOptions && swapOptions.activeStep === "payback" && p2) ? p2 : s2;

      visibleShifts.forEach(shiftGroup => {
        const tr = document.createElement("tr");
        const isRow1 = Boolean(lead1 && lead1.shiftGroup === shiftGroup);
        const isRow2 = Boolean(lead2 && lead2.shiftGroup === shiftGroup);

        if (swapOptions && swapOptions.openedFromLink && involvedShifts.size >= 2 && !involvedShifts.has(shiftGroup)) {
          tr.classList.add("swap-row-dimmed");
        }

        const tdLabel = document.createElement("td");
        tdLabel.textContent = shiftGroup;
        if (isRow1) {
          tdLabel.classList.add("swap-row-1");
        } else if (swapOptions && !s1 && !p1 && swapOptions.preferredMyShift === shiftGroup) {
          tdLabel.classList.add("swap-row-my-hint");
        }
        if (isRow2) {
          tdLabel.classList.add("swap-row-2");
        }
        tr.appendChild(tdLabel);

        for (let d = 1; d <= daysInMonth; d++) {
          const dateObj = new Date(year, monthIdx, d);
          const dayOfWeek = dateObj.getDay();
          const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
          const dateStr = Utils.formatDateKey(year, monthIdx, d);

          const shiftVal = ShiftEngine.calculateShift(shiftGroup, year, monthIdx, d);
          const td = document.createElement("td");
          td.className = "cell-day";
          td.dataset.date = dateStr;
          td.dataset.shift = shiftGroup;
          td.dataset.day = String(d);

          if (shiftVal === 1) td.classList.add("cell-shift-1");
          else if (shiftVal === 2) td.classList.add("cell-shift-2");
          else if (shiftVal === 3) td.classList.add("cell-shift-3");
          else td.classList.add("cell-shift-off");

          if (isWeekend) td.classList.add("cell-is-weekend");

          if (year === State.today.getFullYear() && monthIdx === State.today.getMonth() && d === State.today.getDate()) {
            td.classList.add("cell-today");
          }

          td.textContent = shiftVal !== null ? shiftVal : "";

          const isSwap1 = Boolean(s1 && s1.shiftGroup === shiftGroup && s1.dateStr === dateStr);
          const isSwap2 = Boolean(s2 && s2.shiftGroup === shiftGroup && s2.dateStr === dateStr);
          const isPayback1 = Boolean(p1 && p1.shiftGroup === shiftGroup && p1.dateStr === dateStr);
          const isPayback2 = Boolean(p2 && p2.shiftGroup === shiftGroup && p2.dateStr === dateStr);

          if (isSwap1) {
            td.classList.add("cell-swap-1");
            const swapBadge = document.createElement("span");
            swapBadge.className = "swap-cell-badge swap-badge-1";
            swapBadge.textContent = "1";
            td.appendChild(swapBadge);
          } else if (isSwap2) {
            td.classList.add("cell-swap-2");
            const swapBadge = document.createElement("span");
            swapBadge.className = "swap-cell-badge swap-badge-2";
            swapBadge.textContent = "2";
            td.appendChild(swapBadge);
          } else if (isPayback1) {
            td.classList.add("cell-payback-1");
            const paybackBadge = document.createElement("span");
            paybackBadge.className = "swap-cell-badge swap-badge-payback-1";
            paybackBadge.textContent = "1";
            td.appendChild(paybackBadge);
          } else if (isPayback2) {
            td.classList.add("cell-payback-2");
            const paybackBadge = document.createElement("span");
            paybackBadge.className = "swap-cell-badge swap-badge-payback-2";
            paybackBadge.textContent = "2";
            td.appendChild(paybackBadge);
          }

          const noteKey = Utils.makeNoteKey(dateStr, shiftGroup);
          const note = notes[noteKey];

          if (note) {
            const dot = document.createElement("span");
            dot.className = "note-dot";
            td.appendChild(dot);

            if (note.statusTag && note.statusTag !== "normal") {
              const badge = document.createElement("span");
              badge.className = "custom-status-badge";
              badge.textContent = Utils.getStatusIcon(note.statusTag);
              td.appendChild(badge);
            }

            const shiftName = Utils.getShiftName(shiftVal) || "Вихідний";
            let tooltip = `${dateStr} [${shiftName}]: `;
            if (note.statusTag && note.statusTag !== "normal") tooltip += `[${note.statusTag}] `;
            if (note.text) tooltip += note.text;
            td.title = tooltip.trim();
          } else {
            const shiftName = Utils.getShiftName(shiftVal) || "Вихідний";
            td.title = `${CONFIG.MONTH_NAMES[monthIdx]} ${d}, ${year} — ${shiftName}`;
          }

          if (onCellClick) {
            td.addEventListener("click", () => {
              onCellClick({
                dateStr,
                shiftGroup,
                year,
                monthIdx,
                day: d,
                shift: shiftVal,
                note
              });
            });
          }

          tr.appendChild(td);
        }

        tbody.appendChild(tr);
      });

      table.appendChild(tbody);
      tableWrapper.appendChild(table);
      return tableWrapper;
    }
  };

  // --- 9.5. Shift Filter Controller ---
  const FilterController = {
    setFilter(filterValue, clickedBtn = null) {
      if (filterValue === "all" || (filterValue === State.activeFilter && filterValue !== "all")) {
        State.activeFilter = "all";
      } else {
        State.activeFilter = filterValue;
      }

      Utils.safeSetItem(CONFIG.STORAGE_KEYS.ACTIVE_FILTER, State.activeFilter);
      if (State.activeFilter !== "all") Analytics.track("filter_set");

      if (clickedBtn && typeof clickedBtn.blur === "function") {
        clickedBtn.blur();
      }

      this.syncUI();
      CalendarRenderer.render();
      if (State.isMonthModalOpen) {
        MonthModalController.renderCurrentMonth();
      }

      const filterAccordion = document.getElementById("filterAccordion");
      if (filterAccordion && filterAccordion.hasAttribute("open")) {
        filterAccordion.removeAttribute("open");
      }
    },

    syncUI() {
      const allFilterBtns = document.querySelectorAll(".btn-filter");
      allFilterBtns.forEach(btn => {
        const isMatch = btn.dataset.filter === State.activeFilter;
        btn.classList.toggle("active", isMatch);
        btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
      });

      const activeFilterBadge = document.getElementById("activeFilterBadge");
      const filterAccordion = document.getElementById("filterAccordion");
      if (activeFilterBadge) {
        activeFilterBadge.textContent = State.activeFilter === "all" ? "Всі" : `Зміна ${State.activeFilter}`;
      }
      if (filterAccordion) {
        filterAccordion.classList.toggle("has-active-filter", State.activeFilter !== "all");
      }
    }
  };

  // --- 10. Calendar & Mobile Cards Renderer ---
  const CalendarRenderer = {
    render() {
      const yearInput = document.getElementById("yearInput");
      const calendarContainer = document.getElementById("calendarContainer");
      if (!yearInput || !calendarContainer) return;

      yearInput.value = State.currentYear;
      calendarContainer.innerHTML = "";
      const notes = StorageService.getStoredNotes();
      const isMobile = Utils.isMobileView();

      for (let monthIdx = 0; monthIdx < 12; monthIdx++) {
        let cardElement;
        if (isMobile) {
          cardElement = this.renderMobileMonthTile(State.currentYear, monthIdx, notes);
        } else {
          cardElement = this.renderDesktopMonthCard(State.currentYear, monthIdx, notes);
        }
        calendarContainer.appendChild(cardElement);
      }

      if (typeof ReminderService !== "undefined") {
        ReminderService.renderUpcomingIndicators();
      }
    },

    renderDesktopMonthCard(year, monthIdx, notes) {
      const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
      const monthCard = document.createElement("div");
      monthCard.className = "month-card";

      let metaText = Utils.pluralizeDays(daysInMonth);
      if (State.activeFilter !== "all") {
        const stats = ShiftEngine.calculateMonthStats(State.activeFilter, year, monthIdx);
        metaText = `${daysInMonth} дн. • Зміна ${State.activeFilter}: ${stats.workDays} роб. / ${stats.offDays} вих.`;
      }

      const header = document.createElement("div");
      header.className = "month-header";
      header.innerHTML = `
        <div class="month-title">${CONFIG.MONTH_NAMES[monthIdx]} ${year}</div>
        <div class="month-meta">${metaText}</div>
      `;
      monthCard.appendChild(header);

      const tableWrapper = TableBuilder.buildMonthTable(year, monthIdx, notes, State.activeFilter, (cellData) => {
        NoteModalController.open(cellData);
      });
      monthCard.appendChild(tableWrapper);

      return monthCard;
    },

    renderMobileMonthTile(year, monthIdx, notes) {
      const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
      const monthCard = document.createElement("div");
      monthCard.className = "month-card month-card-mobile";
      monthCard.setAttribute("tabindex", "0");
      monthCard.setAttribute("role", "button");
      monthCard.setAttribute("aria-label", `Відкрити графік: ${CONFIG.MONTH_NAMES[monthIdx]} ${year}`);

      const monthPrefix = `${year}-${String(monthIdx + 1).padStart(2, '0')}-`;
      let noteCount = 0;
      Object.keys(notes).forEach(key => {
        if (key.startsWith(monthPrefix)) {
          if (State.activeFilter === "all" || key.endsWith(`_${State.activeFilter}`)) {
            noteCount++;
          }
        }
      });

      const noteBtnClass = noteCount > 0 ? "btn-month-note has-notes" : "btn-month-note";
      const noteCountText = noteCount > 0 ? `<span class="note-count-badge">${noteCount}</span>` : ``;

      let metaText = Utils.pluralizeDays(daysInMonth);
      if (State.activeFilter !== "all") {
        const stats = ShiftEngine.calculateMonthStats(State.activeFilter, year, monthIdx);
        metaText = `Зміна ${State.activeFilter}: ${stats.workDays} роб.`;
      }

      monthCard.innerHTML = `
        <div class="month-header">
          <div class="month-title" style="display:flex; align-items:center; gap:8px;">
            ${Icons.calendar}
            <span>${CONFIG.MONTH_NAMES[monthIdx]} ${year}</span>
          </div>
          <div class="month-meta">${metaText}</div>
        </div>
        <div class="month-card-preview">
          <div class="${noteBtnClass}">
            ${Icons.editNote}
            <span>Нотатки</span>
            ${noteCountText}
          </div>
          ${Icons.arrowOutward}
        </div>
      `;

      const triggerOpen = () => {
        Analytics.track("month_open");
        MonthModalController.open(year, monthIdx);
      };

      monthCard.addEventListener("click", triggerOpen);

      monthCard.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          triggerOpen();
        }
      });

      return monthCard;
    },

    scrollToToday() {
      setTimeout(() => {
        const calendarContainer = document.getElementById("calendarContainer");
        const todayCell = calendarContainer ? calendarContainer.querySelector(".cell-today") : null;
        if (todayCell && !State.isMonthModalOpen) {
          todayCell.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
        }
      }, 300);
    }
  };

  // --- 11. Month Modal Controller ---
  const MonthModalController = {
    open(year, monthIdx, options = {}) {
      if (typeof year === "number" && year >= 1900 && year <= 2100 && year !== State.currentYear) {
        State.currentYear = year;
        const yearInput = document.getElementById("yearInput");
        if (yearInput) yearInput.value = State.currentYear;
        CalendarRenderer.render();
      }
      if (typeof monthIdx === "number" && monthIdx >= 0 && monthIdx <= 11) {
        State.currentModalMonthIdx = monthIdx;
      }

      const wasOpen = State.isMonthModalOpen;
      State.isMonthModalOpen = true;

      this.renderCurrentMonth({ preserveScroll: Boolean(options.preserveScroll && wasOpen) });

      const monthModal = document.getElementById("monthModal");
      if (monthModal && !wasOpen) {
        monthModal.classList.add("active");
        Utils.updateModalScrollLock();
      }
    },

    close() {
      this.closeSwapHelp();
      if (!State.isMonthModalOpen) return;
      State.isMonthModalOpen = false;
      SwapController.onModalClosed();

      const monthModal = document.getElementById("monthModal");
      if (monthModal) {
        monthModal.classList.remove("active");
        Utils.updateModalScrollLock();
      }
    },

    isSwapHelpOpen() {
      const popover = document.getElementById("swapHelpPopover");
      return Boolean(popover && !popover.hidden);
    },

    openSwapHelp() {
      const popover = document.getElementById("swapHelpPopover");
      const btn = document.getElementById("btnSwapHelp");
      if (!popover) return;
      popover.hidden = false;
      if (btn) {
        btn.setAttribute("aria-expanded", "true");
        btn.classList.add("is-open");
      }
    },

    closeSwapHelp() {
      const popover = document.getElementById("swapHelpPopover");
      const btn = document.getElementById("btnSwapHelp");
      if (popover) popover.hidden = true;
      if (btn) {
        btn.setAttribute("aria-expanded", "false");
        btn.classList.remove("is-open");
      }
    },

    toggleSwapHelp() {
      if (this.isSwapHelpOpen()) {
        this.closeSwapHelp();
      } else {
        this.openSwapHelp();
      }
    },

    renderCurrentMonth(options = {}) {
      const monthModalTitle = document.getElementById("monthModalTitle");
      const monthModalSubtitle = document.getElementById("monthModalSubtitle");
      const monthModalTableContainer = document.getElementById("monthModalTableContainer");
      const monthModalFilters = document.getElementById("monthModalFilters");
      const monthModalStatsBar = document.getElementById("monthModalStatsBar");
      const modalUpcomingReminderBar = document.getElementById("modalUpcomingReminderBar");
      const monthModalNormalFooter = document.getElementById("monthModalNormalFooter");
      const monthModalSwapTray = document.getElementById("monthModalSwapTray");
      const btnPrevMonthModal = document.getElementById("btnPrevMonthModal");
      const btnNextMonthModal = document.getElementById("btnNextMonthModal");

      if (!monthModalTableContainer) return;

      const prevWrapper = monthModalTableContainer.querySelector(".table-wrapper");
      const prevScrollLeft = prevWrapper ? prevWrapper.scrollLeft : 0;

      const year = State.currentYear;
      const monthIdx = State.currentModalMonthIdx;
      const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
      const daysText = Utils.pluralizeDays(daysInMonth);
      const inSwap = SwapController.isActive();

      if (monthModalTitle) monthModalTitle.textContent = `${CONFIG.MONTH_NAMES[monthIdx]} ${year}`;

      if (inSwap) {
        if (monthModalFilters) monthModalFilters.hidden = true;
        if (monthModalStatsBar) monthModalStatsBar.style.display = "none";
        if (modalUpcomingReminderBar) modalUpcomingReminderBar.hidden = true;
        if (monthModalNormalFooter) monthModalNormalFooter.hidden = true;
        if (monthModalSwapTray) {
          monthModalSwapTray.hidden = false;
          SwapController.renderTray(monthModalSwapTray);
        }
        if (monthModalSubtitle) {
          monthModalSubtitle.textContent = daysText;
          monthModalSubtitle.className = "month-meta";
        }
      } else {
        if (monthModalFilters) monthModalFilters.hidden = false;
        if (monthModalNormalFooter) monthModalNormalFooter.hidden = false;
        if (monthModalSwapTray) monthModalSwapTray.hidden = true;
        if (typeof ReminderService !== "undefined") {
          ReminderService.renderUpcomingIndicators();
        }

        if (monthModalSubtitle) {
          monthModalSubtitle.className = "month-meta";
          monthModalSubtitle.textContent = State.activeFilter === "all"
            ? `${daysText} • Загальний графік`
            : `${daysText} • Зміна ${State.activeFilter}`;
        }

        if (monthModalStatsBar) {
          monthModalStatsBar.style.display = "flex";
          if (State.activeFilter !== "all") {
            const stats = ShiftEngine.calculateMonthStats(State.activeFilter, year, monthIdx);
            monthModalStatsBar.innerHTML = `
              <span>Зміна <b>${State.activeFilter}</b>: роб. днів <b>${stats.workDays}</b> (<b>1</b>:${stats.shift1} • <b>2</b>:${stats.shift2} • <b>3</b>:${stats.shift3})</span>
              <span>Вихідних: <b>${stats.offDays}</b></span>
            `;
          } else {
            monthModalStatsBar.innerHTML = `
              <span><b>1</b> — Нічна</span>
              <span><b>2</b> — Ранкова</span>
              <span><b>3</b> — Вечірня</span>
              <span>Порожньо — Вихідний</span>
            `;
          }
        }
      }

      monthModalTableContainer.innerHTML = "";
      const notes = StorageService.getStoredNotes();

      const tableWrapper = inSwap
        ? TableBuilder.buildMonthTable(
            year,
            monthIdx,
            notes,
            "all",
            (cellData) => SwapController.handleCellTap(cellData),
            SwapController.getTableOptions()
          )
        : TableBuilder.buildMonthTable(year, monthIdx, notes, State.activeFilter, (cellData) => {
            NoteModalController.open(cellData);
          });

      monthModalTableContainer.appendChild(tableWrapper);

      if (options.preserveScroll && prevWrapper) {
        tableWrapper.style.scrollBehavior = "auto";
        tableWrapper.scrollLeft = prevScrollLeft;
        tableWrapper.style.scrollBehavior = "";
      }

      if (btnPrevMonthModal) {
        btnPrevMonthModal.disabled = (monthIdx === 0 && year <= 1900);
      }
      if (btnNextMonthModal) {
        btnNextMonthModal.disabled = (monthIdx === 11 && year >= 2100);
      }
    },

    nextMonth() {
      if (State.currentModalMonthIdx < 11) {
        State.currentModalMonthIdx++;
      } else if (State.currentYear < 2100) {
        State.currentYear++;
        State.currentModalMonthIdx = 0;
        const yearInput = document.getElementById("yearInput");
        if (yearInput) yearInput.value = State.currentYear;
        CalendarRenderer.render();
      }
      this.renderCurrentMonth();
    },

    prevMonth() {
      if (State.currentModalMonthIdx > 0) {
        State.currentModalMonthIdx--;
      } else if (State.currentYear > 1900) {
        State.currentYear--;
        State.currentModalMonthIdx = 11;
        const yearInput = document.getElementById("yearInput");
        if (yearInput) yearInput.value = State.currentYear;
        CalendarRenderer.render();
      }
      this.renderCurrentMonth();
    },

    goToToday() {
      const now = new Date();
      State.today = now;
      State.todayKey = Utils.formatDateKey(now.getFullYear(), now.getMonth(), now.getDate());
      const targetYear = now.getFullYear();
      const targetMonth = now.getMonth();

      if (State.currentYear !== targetYear) {
        State.currentYear = targetYear;
        const yearInput = document.getElementById("yearInput");
        if (yearInput) yearInput.value = State.currentYear;
        CalendarRenderer.render();
      }

      if (State.isMonthModalOpen) {
        State.currentModalMonthIdx = targetMonth;
        this.renderCurrentMonth();
        this.scrollToToday();
      } else {
        this.open(targetYear, targetMonth);
        this.scrollToToday();
      }
    },

    _scrollTimer: null,

    scrollToDay(dayNum, smooth = true) {
      if (this._scrollTimer) {
        clearTimeout(this._scrollTimer);
      }
      this._scrollTimer = setTimeout(() => {
        this._scrollTimer = null;
        const container = document.getElementById("monthModalTableContainer");
        const wrapper = container ? container.querySelector(".table-wrapper") : null;
        if (!wrapper) return;
        const targetCell = wrapper.querySelector(`th[data-day="${dayNum}"]`) || wrapper.querySelector(`td[data-day="${dayNum}"]`);
        const stickyCell = wrapper.querySelector("th:first-child");
        if (!targetCell) return;

        const stickyWidth = stickyCell ? stickyCell.offsetWidth : 48;
        const visibleWidth = Math.max(0, wrapper.clientWidth - stickyWidth);
        const targetLeft = Math.max(0, Math.round(targetCell.offsetLeft - stickyWidth - (visibleWidth - targetCell.offsetWidth) / 2));

        if (typeof wrapper.scrollTo === "function") {
          wrapper.scrollTo({ left: targetLeft, behavior: smooth ? "smooth" : "auto" });
        } else {
          wrapper.scrollLeft = targetLeft;
        }
      }, 75);
    },

    scrollToToday() {
      if (State.currentYear === State.today.getFullYear() && State.currentModalMonthIdx === State.today.getMonth()) {
        this.scrollToDay(State.today.getDate(), true);
        return;
      }
      setTimeout(() => {
        const modalContainer = document.getElementById("monthModalTableContainer");
        const todayCell = modalContainer ? modalContainer.querySelector(".cell-today") : document.querySelector(".cell-today");
        if (todayCell && typeof todayCell.scrollIntoView === "function") {
          todayCell.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
        }
      }, 200);
    }
  };

  // --- 12. Note Modal Controller ---
  const NoteModalController = {
    open(data) {
      State.activeNoteTarget = data;
      const modalDateTitle = document.getElementById("modalDateTitle");
      const noteStatusSelect = document.getElementById("noteStatusSelect");
      const noteTextInput = document.getElementById("noteTextInput");
      const btnDeleteNote = document.getElementById("btnDeleteNote");
      const btnStartSwapFromNote = document.getElementById("btnStartSwapFromNote");
      const noteModal = document.getElementById("noteModal");

      const shiftTypeName = Utils.getShiftName(data.shift);
      const shiftText = data.shift ? shiftTypeName : "Вихідний";
      if (modalDateTitle) {
        modalDateTitle.textContent = `${data.dateStr} (${data.shiftGroup}) — ${shiftText}`;
      }

      if (data.note) {
        if (noteStatusSelect) noteStatusSelect.value = data.note.statusTag || "normal";
        if (noteTextInput) noteTextInput.value = data.note.text || "";
        if (btnDeleteNote) btnDeleteNote.style.display = "inline-flex";
      } else {
        if (noteStatusSelect) noteStatusSelect.value = "normal";
        if (noteTextInput) noteTextInput.value = "";
        if (btnDeleteNote) btnDeleteNote.style.display = "none";
      }

      if (noteModal) {
        FeatureDiscovery.syncUI();
        noteModal.classList.add("active");
        Utils.updateModalScrollLock();
      }
    },

    close() {
      const noteModal = document.getElementById("noteModal");
      if (noteModal) {
        noteModal.classList.remove("active");
        State.activeNoteTarget = null;
        Utils.updateModalScrollLock();
      }
    },

    save() {
      if (!State.activeNoteTarget) return;

      const noteStatusSelect = document.getElementById("noteStatusSelect");
      const noteTextInput = document.getElementById("noteTextInput");
      const statusTag = noteStatusSelect ? noteStatusSelect.value : "normal";
      const text = noteTextInput ? noteTextInput.value.trim() : "";

      if (statusTag === "normal" && !text) {
        StorageService.setNote(State.activeNoteTarget.dateStr, State.activeNoteTarget.shiftGroup, null);
      } else {
        Analytics.track("note_saved");
        StorageService.setNote(State.activeNoteTarget.dateStr, State.activeNoteTarget.shiftGroup, {
          statusTag,
          text,
          updatedAt: new Date().toISOString()
        });
      }

      this.close();
      CalendarRenderer.render();
      if (State.isMonthModalOpen) {
        MonthModalController.renderCurrentMonth();
      }
      Utils.showToast("Нотатку збережено");
    },

    delete() {
      if (!State.activeNoteTarget) return;
      Analytics.track("note_deleted");
      StorageService.setNote(State.activeNoteTarget.dateStr, State.activeNoteTarget.shiftGroup, null);
      this.close();
      CalendarRenderer.render();
      if (State.isMonthModalOpen) {
        MonthModalController.renderCurrentMonth();
      }
      Utils.showToast("Нотатку видалено");
    }
  };

  // --- 13. Notes List Drawer Controller ---
  const NotesListController = {
    open() {
      this.renderList();
      const notesListModal = document.getElementById("notesListModal");
      if (notesListModal) {
        notesListModal.classList.add("active");
        Utils.updateModalScrollLock();
      }
    },

    close() {
      const notesListModal = document.getElementById("notesListModal");
      if (notesListModal) {
        notesListModal.classList.remove("active");
        Utils.updateModalScrollLock();
      }
    },

    renderList() {
      const notesSearchInput = document.getElementById("notesSearchInput");
      const notesListContainer = document.getElementById("notesListContainer");
      if (!notesListContainer) return;

      const notes = StorageService.getStoredNotes();
      const query = (notesSearchInput && notesSearchInput.value ? notesSearchInput.value : "").toLowerCase().trim();
      notesListContainer.innerHTML = "";

      const keys = Object.keys(notes).sort();

      if (keys.length === 0) {
        notesListContainer.innerHTML = `<div style="text-align: center; color: var(--text-secondary); padding: 24px;">Нотатки відсутні</div>`;
        return;
      }

      let count = 0;
      keys.forEach(key => {
        const note = notes[key];
        const sepIdx = key.lastIndexOf("_");
        if (sepIdx === -1) return;
        const dateStr = key.slice(0, sepIdx);
        const shiftGroup = key.slice(sepIdx + 1);
        const statusDisplay = (note.statusTag && note.statusTag !== "normal") ? note.statusTag : "Зміна";

        const fullText = `${dateStr} ${shiftGroup} ${statusDisplay} ${note.text || ''}`.toLowerCase();
        if (query && !fullText.includes(query)) return;

        count++;
        const item = document.createElement("div");
        item.className = "note-item";
        item.setAttribute("role", "button");
        item.setAttribute("tabindex", "0");
        item.title = "Натисніть, щоб редагувати нотатку";
        item.innerHTML = `
          <div>
            <div class="note-meta">${Utils.escapeHtml(dateStr)} • Зміна ${Utils.escapeHtml(shiftGroup)} [${Utils.escapeHtml(statusDisplay)}]</div>
            <div class="note-text">${Utils.escapeHtml(note.text || 'Без тексту')}</div>
          </div>
          <button type="button" class="btn-delete-note" title="Видалити" aria-label="Видалити">${Icons.trash}</button>
        `;

        const openNoteEditor = () => {
          const dateParts = dateStr.split("-").map(Number);
          const y = dateParts[0];
          const mIdx = (dateParts[1] || 1) - 1;
          const d = dateParts[2] || 1;
          const shiftVal = ShiftEngine.calculateShift(shiftGroup, y, mIdx, d);
          this.close();
          NoteModalController.open({
            dateStr,
            shiftGroup,
            year: y,
            monthIdx: mIdx,
            day: d,
            shift: shiftVal,
            note
          });
        };

        item.addEventListener("click", openNoteEditor);
        item.addEventListener("keydown", (e) => {
          if (e.target !== item) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openNoteEditor();
          }
        });

        item.querySelector(".btn-delete-note").addEventListener("click", (e) => {
          e.stopPropagation();
          StorageService.setNote(dateStr, shiftGroup, null);
          Analytics.track("note_deleted");
          this.renderList();
          CalendarRenderer.render();
          if (State.isMonthModalOpen) {
            MonthModalController.renderCurrentMonth();
          }
          Utils.showToast("Нотатку видалено");
        });

        notesListContainer.appendChild(item);
      });

      if (count === 0) {
        notesListContainer.innerHTML = `<div style="text-align: center; color: var(--text-secondary); padding: 24px;">Нічого не знайдено за запитом "${Utils.escapeHtml(query)}"</div>`;
      }
    }
  };

  // --- 14. QR Code Modal Controller (100% Offline Asset) ---
  const QrController = {
    getShareUrl() {
      const origin = window.location.origin;
      if (origin && origin.startsWith("http") && !origin.includes("localhost") && !origin.includes("127.0.0.1")) {
        return `${origin}/`;
      }
      return CONFIG.CANONICAL_URL;
    },

    open() {
      Analytics.track("qr_open");
      const qrImage = document.getElementById("qrImage");
      const qrModal = document.getElementById("qrModal");

      if (qrImage && !qrImage.getAttribute("src")) {
        qrImage.src = "./icons/qr-code.png";
      }

      if (qrModal) {
        qrModal.classList.add("active");
        Utils.updateModalScrollLock();
      }
    },

    close() {
      const qrModal = document.getElementById("qrModal");
      if (qrModal) {
        qrModal.classList.remove("active");
        Utils.updateModalScrollLock();
      }
    },

    copyUrl() {
      Analytics.track("copy_link");
      const url = this.getShareUrl();

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => {
          Utils.showToast("Посилання скопійовано в буфер обміну!");
        }).catch(() => {
          this.fallbackCopy(url);
        });
      } else {
        this.fallbackCopy(url);
      }
    },

    fallbackCopy(text) {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.top = "0";
      textArea.style.left = "0";
      textArea.style.position = "fixed";

      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();

      try {
        document.execCommand('copy');
        Utils.showToast("Посилання скопійовано!");
      } catch (err) {
        console.error('Fallback copy error:', err);
      }

      document.body.removeChild(textArea);
    },

    shareNative() {
      const url = this.getShareUrl();
      if (navigator.share) {
        Analytics.track("share_native");
        navigator.share({
          title: "Графік змін ВП ПАЕС",
          text: "Графік змін ВП ПАЕС — 5 змін (А, Б, В, Г, Д)",
          url: url
        }).catch(() => {});
      } else {
        this.copyUrl();
      }
    }
  };

  // --- 15. Feedback Controller ---
  const FeedbackController = {
    open() {
      const feedbackText = document.getElementById("feedbackText");
      const feedbackContact = document.getElementById("feedbackContact");
      const feedbackModal = document.getElementById("feedbackModal");

      if (feedbackText) feedbackText.value = "";
      if (feedbackContact) feedbackContact.value = "";
      State.selectedRating = 5;
      this.updateStarUI(5);

      if (feedbackModal) {
        feedbackModal.classList.add("active");
        Utils.updateModalScrollLock();
      }
    },

    close() {
      const feedbackModal = document.getElementById("feedbackModal");
      if (feedbackModal) {
        feedbackModal.classList.remove("active");
        Utils.updateModalScrollLock();
      }
    },

    updateStarUI(rating) {
      const starRating = document.getElementById("starRating");
      if (!starRating) return;
      const stars = starRating.querySelectorAll("span");
      stars.forEach(s => {
        const val = parseInt(s.dataset.star, 10);
        const isActive = val <= rating;
        s.classList.toggle("active", isActive);
        s.setAttribute("aria-checked", val === rating ? "true" : "false");
      });
    },

    submit() {
      const feedbackContact = document.getElementById("feedbackContact");
      const feedbackText = document.getElementById("feedbackText");

      const contact = feedbackContact ? feedbackContact.value.trim() : "";
      const text = feedbackText ? feedbackText.value.trim() : "";

      if (!text) {
        Utils.showToast("Будь ласка, введіть текст вашого повідомлення");
        return;
      }

      Analytics.track("feedback_sent");
      const feedbackData = {
        date: new Date().toISOString(),
        rating: State.selectedRating,
        contact,
        text
      };

      let feedbacks = [];
      try {
        const parsed = JSON.parse(Utils.safeGetItem(CONFIG.STORAGE_KEYS.FEEDBACKS, "[]"));
        if (Array.isArray(parsed)) feedbacks = parsed;
      } catch {
        feedbacks = [];
      }
      feedbacks.push(feedbackData);
      Utils.safeSetItem(CONFIG.STORAGE_KEYS.FEEDBACKS, JSON.stringify(feedbacks));

      TelegramService.sendOrQueue(
        { rating: feedbackData.rating, contact: feedbackData.contact, text: feedbackData.text },
        "Відгук успішно надіслано!",
        "Відгук збережено в офлайн-чергу"
      );
      this.close();
    }
  };

  // --- 16. Install App Controller ---
  const InstallAppController = {
    init() {
      const installAppModal = document.getElementById("installAppModal");
      const appHeaderTitle = document.getElementById("appHeaderTitle");

      if (appHeaderTitle) {
        appHeaderTitle.addEventListener("click", () => {
          Analytics.track("install_modal_open");
          if (installAppModal) {
            installAppModal.classList.add("active");
            Utils.updateModalScrollLock();
          }
        });
      }

      const btnCloseInstallModal = document.getElementById("btnCloseInstallModal");
      const btnGotItInstall = document.getElementById("btnGotItInstall");

      [btnCloseInstallModal, btnGotItInstall].forEach(btn => {
        if (btn) {
          btn.addEventListener("click", () => this.close());
        }
      });
    },

    close() {
      const installAppModal = document.getElementById("installAppModal");
      if (installAppModal) {
        installAppModal.classList.remove("active");
        Utils.updateModalScrollLock();
      }
    }
  };

  // --- 16.4. Native System Calendar (.ics + VALARM) & Upcoming Reminder Service ---
  const ReminderService = {
    escapeIcsText(str) {
      return String(str || "")
        .replace(/\\/g, "\\\\")
        .replace(/;/g, "\\;")
        .replace(/,/g, "\\,")
        .replace(/\r?\n/g, "\\n");
    },

    formatUtcStamp(dateObj = new Date()) {
      const y = dateObj.getUTCFullYear();
      const m = String(dateObj.getUTCMonth() + 1).padStart(2, "0");
      const d = String(dateObj.getUTCDate()).padStart(2, "0");
      const hh = String(dateObj.getUTCHours()).padStart(2, "0");
      const mm = String(dateObj.getUTCMinutes()).padStart(2, "0");
      const ss = String(dateObj.getUTCSeconds()).padStart(2, "0");
      return `${y}${m}${d}T${hh}${mm}${ss}Z`;
    },

    getShiftWindow(dateStr, shiftVal) {
      const p = SwapEngine.parseDateStr(dateStr);
      if (!p) return null;

      const nextDate = new Date(p.year, p.monthIdx, p.day + 1);
      const nextCompact = `${nextDate.getFullYear()}${String(nextDate.getMonth() + 1).padStart(2, "0")}${String(nextDate.getDate()).padStart(2, "0")}`;

      if (shiftVal === 1) {
        return {
          dtStart: `${p.compact}T000000`,
          dtEnd: `${p.compact}T080000`,
          triggers: ["-PT12H", "-PT2H"],
          transparent: false
        };
      }
      if (shiftVal === 2) {
        return {
          dtStart: `${p.compact}T080000`,
          dtEnd: `${p.compact}T160000`,
          triggers: ["-PT12H", "-PT2H"],
          transparent: false
        };
      }
      if (shiftVal === 3) {
        return {
          dtStart: `${p.compact}T160000`,
          dtEnd: `${nextCompact}T000000`,
          triggers: ["-PT6H", "-PT2H"],
          transparent: false
        };
      }
      return {
        dtStart: `${p.compact}T090000`,
        dtEnd: `${p.compact}T100000`,
        triggers: ["-PT12H"],
        transparent: true
      };
    },

    buildVcalendar(events) {
      if (!Array.isArray(events) || events.length === 0) return null;
      const stamp = this.formatUtcStamp();
      const lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//SUNPP Shift Schedule//UA",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH"
      ];

      let addedCount = 0;
      events.forEach((ev, idx) => {
        const win = this.getShiftWindow(ev.dateStr, ev.shiftVal);
        if (!win) return;
        addedCount++;
        const rand = Math.random().toString(36).slice(2, 8);
        const uid = `paes-${win.dtStart}-${idx}-${Date.now()}-${rand}@sunpp-shift-schedule`;
        lines.push("BEGIN:VEVENT");
        lines.push(`UID:${uid}`);
        lines.push(`DTSTAMP:${stamp}`);
        lines.push(`DTSTART:${win.dtStart}`);
        lines.push(`DTEND:${win.dtEnd}`);
        lines.push(`SUMMARY:${this.escapeIcsText(ev.summary)}`);
        if (ev.description) {
          lines.push(`DESCRIPTION:${this.escapeIcsText(ev.description)}`);
        }
        lines.push(`TRANSP:${win.transparent ? "TRANSPARENT" : "OPAQUE"}`);

        win.triggers.forEach((trig) => {
          lines.push("BEGIN:VALARM");
          lines.push(`TRIGGER:${trig}`);
          lines.push("ACTION:DISPLAY");
          lines.push(`DESCRIPTION:${this.escapeIcsText(ev.summary)}`);
          lines.push("END:VALARM");
        });

        lines.push("END:VEVENT");
      });

      if (addedCount === 0) return null;
      lines.push("END:VCALENDAR");
      return `${lines.join("\r\n")}\r\n`;
    },

    encodeBase64Url(str) {
      try {
        let bytes;
        if (typeof TextEncoder !== "undefined") {
          bytes = new TextEncoder().encode(str);
        } else {
          const utf8 = unescape(encodeURIComponent(str));
          bytes = new Uint8Array(utf8.length);
          for (let i = 0; i < utf8.length; i++) bytes[i] = utf8.charCodeAt(i);
        }
        let binary = "";
        for (let i = 0; i < bytes.length; i++) {
          binary += String.fromCharCode(bytes[i]);
        }
        const b64 = typeof btoa === "function"
          ? btoa(binary)
          : Buffer.from(str, "utf8").toString("base64");
        return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
      } catch {
        return "";
      }
    },

    isAppleDevice() {
      const ua = (navigator && navigator.userAgent) ? navigator.userAgent : "";
      if (/iPad|iPhone|iPod/.test(ua)) return true;
      if (navigator && navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) return true;
      return false;
    },

    triggerHref(href, downloadName = "") {
      const a = document.createElement("a");
      a.href = href;
      if (downloadName) {
        a.setAttribute("download", downloadName);
      }
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    },

    openIcs(icsContent) {
      if (!icsContent) return false;
      FeatureDiscovery.markRemindUsed();
      Analytics.track("reminder_created");

      const encoded = this.encodeBase64Url(icsContent);
      const hasSwController = Boolean(navigator && navigator.serviceWorker && navigator.serviceWorker.controller);
      const host = (window.location && window.location.hostname) ? window.location.hostname : "";

      if (hasSwController && encoded && encoded.length <= 7500) {
        this.triggerHref(`./paes-reminder.ics?d=${encoded}`);
        return true;
      }

      if (host.endsWith("vercel.app") && encoded && encoded.length <= 7500) {
        this.triggerHref(`/api/ics?d=${encoded}`);
        return true;
      }

      if (this.isAppleDevice()) {
        this.triggerHref(`data:text/calendar;charset=utf-8,${encodeURIComponent(icsContent)}`);
        return true;
      }

      if (typeof Blob !== "undefined" && typeof URL !== "undefined" && typeof URL.createObjectURL === "function") {
        const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
        const blobUrl = URL.createObjectURL(blob);
        this.triggerHref(blobUrl, "paes-shift.ics");
        setTimeout(() => URL.revokeObjectURL(blobUrl), 4000);
        return true;
      }

      this.triggerHref(`data:text/calendar;charset=utf-8,${encodeURIComponent(icsContent)}`);
      return true;
    },

    buildLegEventForCrew(slotA, slotB, targetCrew, url) {
      if (!slotA || !slotB) return [];
      const mySlot = slotA.shiftGroup === targetCrew ? slotA : (slotB.shiftGroup === targetCrew ? slotB : slotA);
      const partnerSlot = mySlot === slotA ? slotB : slotA;
      const myOrig = SwapEngine.getShiftOnDate(mySlot.shiftGroup, mySlot.dateStr);
      const partnerOrig = SwapEngine.getShiftOnDate(partnerSlot.shiftGroup, partnerSlot.dateStr);

      if (mySlot.dateStr === partnerSlot.dateStr) {
        if (partnerOrig !== null) {
          return [{
            dateStr: partnerSlot.dateStr,
            shiftVal: partnerOrig,
            summary: `⇄ Зміна ${targetCrew} за ${partnerSlot.shiftGroup} (${SwapEngine.formatShiftLabel(partnerOrig)})`,
            description: `Графік змін ВП ПАЕС\n${url || ""}`.trim()
          }];
        }
        return [{
          dateStr: mySlot.dateStr,
          shiftVal: null,
          summary: `⇄ За мене зміна ${partnerSlot.shiftGroup} (${SwapEngine.formatShiftLabel(myOrig)})`,
          description: `Графік змін ВП ПАЕС\n${url || ""}`.trim()
        }];
      }

      // Two-date single-step swap
      return [
        {
          dateStr: mySlot.dateStr,
          shiftVal: null,
          summary: `⇄ За мене зміна ${partnerSlot.shiftGroup} (${SwapEngine.formatShiftLabel(myOrig)})`,
          description: `Графік змін ВП ПАЕС\n${url || ""}`.trim()
        },
        {
          dateStr: partnerSlot.dateStr,
          shiftVal: partnerOrig,
          summary: `⇄ Зміна ${targetCrew} за ${partnerSlot.shiftGroup} (${SwapEngine.formatShiftLabel(partnerOrig)})`,
          description: `Графік змін ВП ПАЕС\n${url || ""}`.trim()
        }
      ];
    },

    remindForSwapDeal(deal, targetCrew, shareUrl = "") {
      if (!deal || !deal.swap1 || !deal.swap2) return false;
      const crew = CONFIG.SHIFTS_LIST.includes(targetCrew) ? targetCrew : deal.swap1.shiftGroup;
      const events = [...this.buildLegEventForCrew(deal.swap1, deal.swap2, crew, shareUrl)];
      if (deal.payback1 && deal.payback2) {
        events.push(...this.buildLegEventForCrew(deal.payback1, deal.payback2, crew, shareUrl));
      }
      const ics = this.buildVcalendar(events);
      return this.openIcs(ics);
    },

    remindForNoteTarget(target, statusTag, noteText) {
      if (!target || !target.dateStr || !target.shiftGroup) return false;
      const shiftLabel = SwapEngine.formatShiftLabel(target.shift);
      const tagPrefix = (statusTag && statusTag !== "normal") ? `${statusTag} • ` : "";
      const summary = `${tagPrefix}Зміна ${target.shiftGroup} (${shiftLabel})`;
      const desc = [noteText ? noteText.trim() : "", "Графік змін ВП ПАЕС"].filter(Boolean).join("\n");
      const ics = this.buildVcalendar([{
        dateStr: target.dateStr,
        shiftVal: target.shift,
        summary,
        description: desc
      }]);
      return this.openIcs(ics);
    },

    findNextUpcomingNote() {
      const notes = StorageService.getStoredNotes();
      const keys = Object.keys(notes);
      if (keys.length === 0) return null;

      const now = State.today || new Date();
      const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
      const candidates = [];

      keys.forEach((key) => {
        const note = notes[key];
        if (!note) return;
        const idx = key.lastIndexOf("_");
        if (idx <= 0) return;
        const dateStr = key.slice(0, idx);
        const shiftGroup = key.slice(idx + 1);
        if (State.activeFilter !== "all" && shiftGroup !== State.activeFilter) return;

        const p = SwapEngine.parseDateStr(dateStr);
        if (!p) return;
        const targetUtc = Date.UTC(p.year, p.monthIdx, p.day);
        const diffDays = Math.round((targetUtc - todayUtc) / 86400000);
        if (diffDays < 0 || diffDays > 2) return;

        const isSwap = Boolean(note.statusTag && note.statusTag.includes("Підміна"));
        candidates.push({
          dateStr,
          shiftGroup,
          year: p.year,
          monthIdx: p.monthIdx,
          day: p.day,
          diffDays,
          isSwap,
          note
        });
      });

      if (candidates.length === 0) return null;
      candidates.sort((a, b) => (a.diffDays - b.diffDays) || (Number(b.isSwap) - Number(a.isSwap)));
      return candidates[0];
    },

    renderUpcomingIndicators() {
      const mainBar = document.getElementById("upcomingReminderBar");
      const modalBar = document.getElementById("modalUpcomingReminderBar");
      const upcoming = this.findNextUpcomingNote();

      const applyToBar = (bar, hideForSwapMode = false) => {
        if (!bar) return;
        if (!upcoming || hideForSwapMode) {
          bar.hidden = true;
          bar.innerHTML = "";
          bar.onclick = null;
          return;
        }

        const whenText = upcoming.diffDays === 0
          ? "Сьогодні"
          : (upcoming.diffDays === 1 ? "Завтра" : "За 2 дні");
        const dayMonth = SwapEngine.formatDayMonth(upcoming.dateStr);
        const statusLabel = (upcoming.note.statusTag && upcoming.note.statusTag !== "normal")
          ? upcoming.note.statusTag
          : `Зміна ${upcoming.shiftGroup}`;
        const detail = upcoming.note.text
          ? `${upcoming.shiftGroup}: ${upcoming.note.text}`
          : `${statusLabel} (${upcoming.shiftGroup})`;

        bar.hidden = false;
        bar.innerHTML = `
          <span class="upcoming-reminder-main">
            <span class="upcoming-reminder-icon">${Icons.bell}</span>
            <span class="upcoming-reminder-text">${Utils.escapeHtml(detail)}</span>
          </span>
          <span class="upcoming-reminder-when">${Utils.escapeHtml(`${whenText} • ${dayMonth}`)}</span>
        `;

        bar.onclick = () => {
          const shiftVal = ShiftEngine.calculateShift(upcoming.shiftGroup, upcoming.year, upcoming.monthIdx, upcoming.day);
          MonthModalController.open(upcoming.year, upcoming.monthIdx);
          MonthModalController.scrollToDay(upcoming.day, true);
          NoteModalController.open({
            dateStr: upcoming.dateStr,
            shiftGroup: upcoming.shiftGroup,
            year: upcoming.year,
            monthIdx: upcoming.monthIdx,
            day: upcoming.day,
            shift: shiftVal,
            note: upcoming.note
          });
        };
      };

      applyToBar(mainBar, false);
      applyToBar(modalBar, SwapController.isActive());
    }
  };

  // --- 16.5. Shift Swap Engine & Controller (Direct 2-Cell Full Table Mode) ---
  const SwapEngine = {
    SHIFT_TO_CODE: { "А": "A", "Б": "B", "В": "V", "Г": "G", "Д": "D" },
    CODE_TO_SHIFT: { "A": "А", "B": "Б", "V": "В", "G": "Г", "D": "Д" },

    getBaseUrl() {
      const origin = window.location.origin;
      if (origin && origin.startsWith("http")) {
        return `${origin}/`;
      }
      return CONFIG.CANONICAL_URL;
    },

    parseDateStr(raw) {
      if (typeof raw !== "string") return null;
      const clean = raw.trim();
      let y, m, d;
      if (/^\d{4}-\d{2}-\d{2}$/.test(clean)) {
        const parts = clean.split("-").map(Number);
        y = parts[0]; m = parts[1]; d = parts[2];
      } else if (/^\d{8}$/.test(clean)) {
        y = Number(clean.slice(0, 4));
        m = Number(clean.slice(4, 6));
        d = Number(clean.slice(6, 8));
      } else {
        return null;
      }
      if (y < 1900 || y > 2100 || m < 1 || m > 12) return null;
      const maxDay = new Date(y, m, 0).getDate();
      if (d < 1 || d > maxDay) return null;
      const monthIdx = m - 1;
      const dateStr = Utils.formatDateKey(y, monthIdx, d);
      const compact = `${y}${String(m).padStart(2, "0")}${String(d).padStart(2, "0")}`;
      const dayOfWeek = new Date(y, monthIdx, d).getDay();
      return { year: y, monthIdx, day: d, dateStr, compact, dayOfWeek };
    },

    getShiftOnDate(shiftGroup, dateStr) {
      const p = this.parseDateStr(dateStr);
      if (!p || !CONFIG.SHIFTS_LIST.includes(shiftGroup)) return null;
      return ShiftEngine.calculateShift(shiftGroup, p.year, p.monthIdx, p.day);
    },

    formatShiftLabel(shiftVal) {
      return shiftVal ? `${shiftVal} • ${Utils.getShiftName(shiftVal)}` : "Вихідний";
    },

    formatShortDate(dateStr) {
      const p = this.parseDateStr(dateStr);
      if (!p) return dateStr;
      const dd = String(p.day).padStart(2, "0");
      const mm = String(p.monthIdx + 1).padStart(2, "0");
      return `${dd}.${mm}.${p.year} (${CONFIG.DAY_NAMES[p.dayOfWeek]})`;
    },

    formatCompactDate(dateStr) {
      const p = this.parseDateStr(dateStr);
      if (!p) return dateStr;
      const dd = String(p.day).padStart(2, "0");
      const mm = String(p.monthIdx + 1).padStart(2, "0");
      const yySuffix = p.year !== State.currentYear ? `.${String(p.year).slice(-2)}` : "";
      return `${dd}.${mm}${yySuffix} (${CONFIG.DAY_NAMES[p.dayOfWeek]})`;
    },

    formatDayMonth(dateStr) {
      const p = this.parseDateStr(dateStr);
      if (!p) return "";
      const dd = String(p.day).padStart(2, "0");
      const mm = String(p.monthIdx + 1).padStart(2, "0");
      return `${dd}.${mm}`;
    },

    encodeSwapUrl(deal) {
      if (!deal || !deal.swap1 || !deal.swap2) return null;
      const s1Code = this.SHIFT_TO_CODE[deal.swap1.shiftGroup];
      const s2Code = this.SHIFT_TO_CODE[deal.swap2.shiftGroup];
      const s1Date = this.parseDateStr(deal.swap1.dateStr);
      const s2Date = this.parseDateStr(deal.swap2.dateStr);
      if (!s1Code || !s2Code || !s1Date || !s2Date) return null;

      const segments = ["v3", s1Code, s1Date.compact, s2Code, s2Date.compact];

      if (deal.payback1 && deal.payback2) {
        const p1Code = this.SHIFT_TO_CODE[deal.payback1.shiftGroup];
        const p2Code = this.SHIFT_TO_CODE[deal.payback2.shiftGroup];
        const p1Date = this.parseDateStr(deal.payback1.dateStr);
        const p2Date = this.parseDateStr(deal.payback2.dateStr);
        if (!p1Code || !p2Code || !p1Date || !p2Date) return null;
        segments.push(p1Code, p1Date.compact, p2Code, p2Date.compact);
      }

      const url = new URL(this.getBaseUrl());
      url.searchParams.set("swap", segments.join("."));
      return url.toString();
    },

    decodeFromSearch(searchStr) {
      if (!searchStr) return null;
      let params;
      try {
        params = new URLSearchParams(searchStr);
      } catch {
        return null;
      }

      const raw = params.get("swap") || params.get("swap_ok");
      if (!raw) return null;

      const parts = raw.split(".");
      const ver = parts[0];
      if (!["v1", "v2", "v3"].includes(ver)) return null;
      if (parts.length !== 5 && parts.length !== 9) return null;

      const s1Shift = this.CODE_TO_SHIFT[parts[1]];
      const s1Date = this.parseDateStr(parts[2]);
      const s2Shift = this.CODE_TO_SHIFT[parts[3]];
      const s2Date = this.parseDateStr(parts[4]);
      if (!s1Shift || !s2Shift || !s1Date || !s2Date) return null;
      if (s1Shift === s2Shift && s1Date.dateStr === s2Date.dateStr) return null;

      let payback1 = null;
      let payback2 = null;

      if (parts.length === 9) {
        const p1Shift = this.CODE_TO_SHIFT[parts[5]];
        const p1Date = this.parseDateStr(parts[6]);
        const p2Shift = this.CODE_TO_SHIFT[parts[7]];
        const p2Date = this.parseDateStr(parts[8]);
        if (!p1Shift || !p2Shift || !p1Date || !p2Date) return null;
        const samePayCells = p1Shift === p2Shift && p1Date.dateStr === p2Date.dateStr;
        const collidesWithSwap =
          (p1Shift === s1Shift && p1Date.dateStr === s1Date.dateStr) ||
          (p1Shift === s2Shift && p1Date.dateStr === s2Date.dateStr) ||
          (p2Shift === s1Shift && p2Date.dateStr === s1Date.dateStr) ||
          (p2Shift === s2Shift && p2Date.dateStr === s2Date.dateStr);
        if (!samePayCells && !collidesWithSwap) {
          payback1 = { shiftGroup: p1Shift, dateStr: p1Date.dateStr };
          payback2 = { shiftGroup: p2Shift, dateStr: p2Date.dateStr };
        }
      }

      return {
        swap1: { shiftGroup: s1Shift, dateStr: s1Date.dateStr },
        swap2: { shiftGroup: s2Shift, dateStr: s2Date.dateStr },
        payback1,
        payback2
      };
    },

    saveSwapToNotes({ targetCrew, swap1, swap2, payback1, payback2 }) {
      if (!swap1 || !swap2) return;
      const crew = CONFIG.SHIFTS_LIST.includes(targetCrew) ? targetCrew : swap1.shiftGroup;
      const partnerCrew = crew === swap1.shiftGroup ? swap2.shiftGroup : swap1.shiftGroup;
      const hasSecondStep = Boolean(payback1 && payback2);
      const nowIso = new Date().toISOString();

      if (hasSecondStep) {
        const firstSlot = [swap1, swap2].find(s => s.shiftGroup === crew) || swap1;
        const secondSlot = [payback1, payback2].find(s => s.shiftGroup === crew) || payback1;
        const firstShort = this.formatShortDate(firstSlot.dateStr);
        const secondShort = this.formatShortDate(secondSlot.dateStr);

        StorageService.setNote(firstSlot.dateStr, crew, {
          statusTag: "⇄ Підміна",
          text: `⇄ Зміна ${partnerCrew} (${secondShort})`,
          updatedAt: nowIso
        });
        StorageService.setNote(secondSlot.dateStr, crew, {
          statusTag: "⇄ Підміна",
          text: `⇄ Зміна ${partnerCrew} (${firstShort})`,
          updatedAt: nowIso
        });
        return;
      }

      if (swap1.dateStr === swap2.dateStr) {
        StorageService.setNote(swap1.dateStr, crew, {
          statusTag: "⇄ Підміна",
          text: `⇄ Зміна ${partnerCrew}`,
          updatedAt: nowIso
        });
        return;
      }

      const d1Short = this.formatShortDate(swap1.dateStr);
      const d2Short = this.formatShortDate(swap2.dateStr);
      StorageService.setNote(swap1.dateStr, crew, {
        statusTag: "⇄ Підміна",
        text: `⇄ Зміна ${partnerCrew} (${d2Short})`,
        updatedAt: nowIso
      });
      StorageService.setNote(swap2.dateStr, crew, {
        statusTag: "⇄ Підміна",
        text: `⇄ Зміна ${partnerCrew} (${d1Short})`,
        updatedAt: nowIso
      });
    }
  };

  const SwapController = {
    active: false,
    openedFromLink: false,
    activeStep: "swap", // "swap" (➔) | "payback" (↩)
    swap: { slot1: null, slot2: null },
    payback: { slot1: null, slot2: null },
    activeSlot: 1,
    manualSlotFocus: false,
    preferredMyShift: null,
    returnToMonthModal: false,

    isActive() {
      return this.active;
    },

    makeSlot(shiftGroup, dateStr) {
      if (!CONFIG.SHIFTS_LIST.includes(shiftGroup)) return null;
      const p = SwapEngine.parseDateStr(dateStr);
      if (!p) return null;
      return {
        shiftGroup,
        dateStr: p.dateStr,
        year: p.year,
        monthIdx: p.monthIdx,
        day: p.day
      };
    },

    sameCell(a, b) {
      return Boolean(a && b && a.shiftGroup === b.shiftGroup && a.dateStr === b.dateStr);
    },

    getStepPair(stepName = this.activeStep) {
      return stepName === "payback" ? this.payback : this.swap;
    },

    getOtherStepName(stepName = this.activeStep) {
      return stepName === "payback" ? "swap" : "payback";
    },

    getTableOptions() {
      if (!this.active) return null;
      return {
        openedFromLink: this.openedFromLink,
        activeStep: this.activeStep,
        preferredMyShift: this.preferredMyShift,
        swap1: this.swap.slot1,
        swap2: this.swap.slot2,
        payback1: this.payback.slot1,
        payback2: this.payback.slot2
      };
    },

    resetState() {
      this.active = false;
      this.openedFromLink = false;
      this.activeStep = "swap";
      this.swap = { slot1: null, slot2: null };
      this.payback = { slot1: null, slot2: null };
      this.activeSlot = 1;
      this.manualSlotFocus = false;
      this.returnToMonthModal = false;
    },

    cleanUrlParams() {
      if (
        window.history &&
        window.history.replaceState &&
        (window.location.search.includes("swap=") || window.location.search.includes("swap_ok="))
      ) {
        try {
          const url = new URL(window.location.href || `${this.getFallbackOrigin()}${window.location.pathname}${window.location.search}`);
          url.searchParams.delete("swap");
          url.searchParams.delete("swap_ok");
          const nextRelative = `${url.pathname}${url.search}${url.hash || ""}`;
          window.history.replaceState({}, document.title, nextRelative);
        } catch {
          window.history.replaceState({}, document.title, window.location.pathname);
        }
      }
    },

    getFallbackOrigin() {
      return (window.location && window.location.origin && window.location.origin.startsWith("http"))
        ? window.location.origin
        : "https://sunpp-shift-schedule.vercel.app";
    },

    open(prefill = null) {
      FeatureDiscovery.markSwapUsed();
      Analytics.track("swap_open");
      const wasModalOpen = State.isMonthModalOpen;
      if (!this.active) {
        this.returnToMonthModal = wasModalOpen;
      }

      this.active = true;
      this.openedFromLink = false;
      this.activeStep = "swap";
      this.preferredMyShift = (State.activeFilter !== "all" && CONFIG.SHIFTS_LIST.includes(State.activeFilter))
        ? State.activeFilter
        : null;
      this.manualSlotFocus = false;
      this.payback = { slot1: null, slot2: null };
      this.cleanUrlParams();

      if (prefill && prefill.shiftGroup && prefill.dateStr) {
        const s1 = this.makeSlot(prefill.shiftGroup, prefill.dateStr);
        this.swap = { slot1: s1, slot2: null };
        this.activeSlot = s1 ? 2 : 1;

        if (s1) {
          const sameMonth = wasModalOpen && State.currentYear === s1.year && State.currentModalMonthIdx === s1.monthIdx;
          MonthModalController.open(s1.year, s1.monthIdx, { preserveScroll: sameMonth });
          MonthModalController.scrollToDay(s1.day, true);
          return;
        }
      }

      this.swap = { slot1: null, slot2: null };
      this.activeSlot = 1;

      if (wasModalOpen) {
        MonthModalController.renderCurrentMonth({ preserveScroll: true });
      } else {
        const y = State.today.getFullYear();
        const m = State.today.getMonth();
        MonthModalController.open(y, m);
        MonthModalController.scrollToDay(State.today.getDate(), false);
      }
    },

    exit() {
      const keepModal = this.returnToMonthModal;
      this.resetState();
      this.cleanUrlParams();

      if (keepModal && State.isMonthModalOpen) {
        MonthModalController.renderCurrentMonth({ preserveScroll: true });
      } else {
        MonthModalController.close();
      }
    },

    onModalClosed() {
      if (!this.active) return;
      this.resetState();
      this.cleanUrlParams();
    },

    setStep(stepName) {
      if (!this.active || (stepName !== "swap" && stepName !== "payback")) return;
      this.activeStep = stepName;
      const pair = this.getStepPair(stepName);
      this.manualSlotFocus = false;
      this.activeSlot = !pair.slot1 ? 1 : 2;

      const anchor = pair.slot1 || pair.slot2;
      if (anchor) {
        let focusDay = anchor.day;
        if (
          pair.slot1 &&
          pair.slot2 &&
          pair.slot1.year === pair.slot2.year &&
          pair.slot1.monthIdx === pair.slot2.monthIdx &&
          Math.abs(pair.slot1.day - pair.slot2.day) <= 6
        ) {
          focusDay = Math.round((pair.slot1.day + pair.slot2.day) / 2);
        }

        const diffMonth = anchor.year !== State.currentYear || anchor.monthIdx !== State.currentModalMonthIdx;
        if (diffMonth) {
          MonthModalController.open(anchor.year, anchor.monthIdx);
          MonthModalController.scrollToDay(focusDay, false);
          return;
        }
        MonthModalController.renderCurrentMonth({ preserveScroll: true });
        MonthModalController.scrollToDay(focusDay, true);
      } else {
        MonthModalController.renderCurrentMonth({ preserveScroll: true });
      }
    },

    handleCellTap(cellData) {
      if (!this.active) return;

      const picked = this.makeSlot(cellData.shiftGroup, cellData.dateStr);
      if (!picked) return;

      // Any manual tap turns link preview into unrestricted live selection
      this.openedFromLink = false;

      const cur = this.getStepPair(this.activeStep);
      const otherStep = this.getOtherStepName(this.activeStep);
      const other = this.getStepPair(otherStep);

      if (this.sameCell(cur.slot1, picked)) {
        cur.slot1 = null;
        this.activeSlot = 1;
        this.manualSlotFocus = false;
        MonthModalController.renderCurrentMonth({ preserveScroll: true });
        return;
      }

      if (this.sameCell(cur.slot2, picked)) {
        cur.slot2 = null;
        this.activeSlot = 2;
        this.manualSlotFocus = false;
        MonthModalController.renderCurrentMonth({ preserveScroll: true });
        return;
      }

      if (this.sameCell(other.slot1, picked)) {
        this.activeStep = otherStep;
        other.slot1 = null;
        this.activeSlot = 1;
        this.manualSlotFocus = false;
        MonthModalController.renderCurrentMonth({ preserveScroll: true });
        return;
      }

      if (this.sameCell(other.slot2, picked)) {
        this.activeStep = otherStep;
        other.slot2 = null;
        this.activeSlot = 2;
        this.manualSlotFocus = false;
        MonthModalController.renderCurrentMonth({ preserveScroll: true });
        return;
      }

      const wasCompleteBefore = Boolean(cur.slot1 && cur.slot2);

      if (!cur.slot1 || (this.activeSlot === 1 && this.manualSlotFocus)) {
        cur.slot1 = picked;
        if (cur.slot2 && cur.slot2.shiftGroup === picked.shiftGroup) {
          cur.slot2 = null;
        }
        this.activeSlot = 2;
        this.manualSlotFocus = false;
      } else if (this.activeSlot === 2 && this.manualSlotFocus) {
        cur.slot2 = picked;
        this.manualSlotFocus = false;
      } else if (picked.shiftGroup === cur.slot1.shiftGroup) {
        cur.slot1 = picked;
        this.activeSlot = 2;
      } else {
        cur.slot2 = picked;
        this.activeSlot = 2;
      }

      if (
        this.activeStep === "swap" &&
        !wasCompleteBefore &&
        cur.slot1 &&
        cur.slot2 &&
        !this.payback.slot1 &&
        !this.payback.slot2
      ) {
        this.activeStep = "payback";
        this.activeSlot = 1;
        this.manualSlotFocus = false;
      }

      MonthModalController.renderCurrentMonth({ preserveScroll: true });
    },

    focusSlot(slotNum) {
      if (!this.active) return;
      const cur = this.getStepPair(this.activeStep);
      const target = slotNum === 1 ? cur.slot1 : cur.slot2;

      this.activeSlot = slotNum;
      this.manualSlotFocus = true;

      if (target) {
        const diffMonth = target.year !== State.currentYear || target.monthIdx !== State.currentModalMonthIdx;
        if (diffMonth) {
          MonthModalController.open(target.year, target.monthIdx);
          MonthModalController.scrollToDay(target.day, false);
          return;
        }
        MonthModalController.renderCurrentMonth({ preserveScroll: true });
        MonthModalController.scrollToDay(target.day, true);
      } else {
        MonthModalController.renderCurrentMonth({ preserveScroll: true });
      }
    },

    isReadyToShare() {
      const hasSwap = Boolean(this.swap.slot1 && this.swap.slot2);
      const hasPartialPayback = Boolean(this.payback.slot1) !== Boolean(this.payback.slot2);
      return hasSwap && !hasPartialPayback;
    },

    getCurrentDeal() {
      if (!this.isReadyToShare()) return null;
      return {
        swap1: this.swap.slot1,
        swap2: this.swap.slot2,
        payback1: (this.payback.slot1 && this.payback.slot2) ? this.payback.slot1 : null,
        payback2: (this.payback.slot1 && this.payback.slot2) ? this.payback.slot2 : null
      };
    },

    buildShareUrl() {
      const deal = this.getCurrentDeal();
      if (!deal) return null;
      return SwapEngine.encodeSwapUrl(deal);
    },

    copyTextWithToast(text, successMsg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          Utils.showToast(successMsg);
        }).catch(() => {
          QrController.fallbackCopy(text);
          Utils.showToast(successMsg);
        });
      } else {
        QrController.fallbackCopy(text);
        Utils.showToast(successMsg);
      }
    },

    copyLink() {
      const url = this.buildShareUrl();
      if (!url) return;
      Analytics.track("swap_shared");
      this.copyTextWithToast(url, "Посилання скопійовано!");
    },

    shareLink() {
      const url = this.buildShareUrl();
      if (!url) return;
      Analytics.track("swap_shared");
      if (navigator.share) {
        navigator.share({
          title: "Графік змін ВП ПАЕС",
          url
        }).catch(() => {});
      } else {
        this.copyTextWithToast(url, "Посилання скопійовано!");
      }
    },

    resolveTargetCrew(deal) {
      const involved = [deal.swap1.shiftGroup, deal.swap2.shiftGroup];
      if (State.activeFilter !== "all" && involved.includes(State.activeFilter)) {
        return State.activeFilter;
      }
      if (this.openedFromLink) {
        return deal.swap2.shiftGroup;
      }
      return deal.swap1.shiftGroup;
    },

    saveCurrentToNotes() {
      const deal = this.getCurrentDeal();
      if (!deal) return;
      Analytics.track("swap_accepted");

      const targetCrew = this.resolveTargetCrew(deal);
      SwapEngine.saveSwapToNotes({ targetCrew, ...deal });
      this.applyFilterAfterSave(targetCrew);
      this.returnToMonthModal = true;
      this.exit();
      Utils.showToast(`Збережено в нотатки (${targetCrew})`);
    },

    remindCurrentSwap() {
      const deal = this.getCurrentDeal();
      if (!deal) return;
      const targetCrew = this.resolveTargetCrew(deal);
      const url = this.buildShareUrl() || "";

      // Also persist to local notes so upcoming banner & calendar dot stay in sync
      SwapEngine.saveSwapToNotes({ targetCrew, ...deal });
      CalendarRenderer.render();
      if (State.isMonthModalOpen) {
        MonthModalController.renderCurrentMonth();
      }
      ReminderService.renderUpcomingIndicators();

      ReminderService.remindForSwapDeal(deal, targetCrew, url);
    },

    checkIncomingUrl() {
      const parsed = SwapEngine.decodeFromSearch(window.location.search);
      if (!parsed) return false;

      Analytics.track("swap_link_opened");
      FeatureDiscovery.markSwapUsed();
      this.returnToMonthModal = false;
      this.active = true;
      this.openedFromLink = true;
      this.activeStep = "swap";
      this.swap = {
        slot1: this.makeSlot(parsed.swap1.shiftGroup, parsed.swap1.dateStr),
        slot2: this.makeSlot(parsed.swap2.shiftGroup, parsed.swap2.dateStr)
      };
      this.payback = {
        slot1: parsed.payback1 ? this.makeSlot(parsed.payback1.shiftGroup, parsed.payback1.dateStr) : null,
        slot2: parsed.payback2 ? this.makeSlot(parsed.payback2.shiftGroup, parsed.payback2.dateStr) : null
      };
      this.activeSlot = 1;
      this.manualSlotFocus = false;

      if (!this.swap.slot1 || !this.swap.slot2) {
        this.resetState();
        return false;
      }

      const s1 = this.swap.slot1;
      const sameMonthDays = [this.swap.slot1, this.swap.slot2, this.payback.slot1, this.payback.slot2]
        .filter(s => s && s.year === s1.year && s.monthIdx === s1.monthIdx)
        .map(s => s.day);

      const minDay = Math.min(...sameMonthDays);
      const maxDay = Math.max(...sameMonthDays);
      const focusDay = (maxDay - minDay <= 6) ? Math.round((minDay + maxDay) / 2) : s1.day;

      MonthModalController.open(s1.year, s1.monthIdx);
      MonthModalController.scrollToDay(focusDay, false);
      return true;
    },

    applyFilterAfterSave(shiftGroup) {
      State.activeFilter = shiftGroup;
      Utils.safeSetItem(CONFIG.STORAGE_KEYS.ACTIVE_FILTER, State.activeFilter);
      FilterController.syncUI();
      CalendarRenderer.render();
    },

    flipCurrentSlots() {
      if (!this.active) return;
      const cur = this.getStepPair(this.activeStep);
      if (!cur.slot1 && !cur.slot2) return;
      this.openedFromLink = false;
      const tmp = cur.slot1;
      cur.slot1 = cur.slot2;
      cur.slot2 = tmp;
      this.activeSlot = !cur.slot1 ? 1 : (!cur.slot2 ? 2 : this.activeSlot);
      this.manualSlotFocus = false;
      MonthModalController.renderCurrentMonth({ preserveScroll: true });
    },

    formatStepMetaHtml(pair, isSquare = false) {
      const sqClass = isSquare ? " is-sq" : "";
      const d1Lit = pair.slot1 ? " is-lit-1" : "";
      const d2Lit = pair.slot2 ? " is-lit-2" : "";
      const dotsHtml = `<span class="step-dots" aria-hidden="true"><span class="step-dot${sqClass}${d1Lit}"></span><span class="step-dot${sqClass}${d2Lit}"></span></span>`;

      if (!pair.slot1 || !pair.slot2) {
        return dotsHtml;
      }
      const d1 = SwapEngine.formatDayMonth(pair.slot1.dateStr);
      const d2 = SwapEngine.formatDayMonth(pair.slot2.dateStr);
      const label = d1 === d2 ? d1 : `${d1}·${d2}`;
      return `${dotsHtml}<span class="swap-step-meta">${Utils.escapeHtml(label)}</span>`;
    },

    renderShiftIconPill(shiftVal) {
      if (shiftVal === 1) {
        return `<span class="swap-shift-mini-pill swap-pill-1">${Icons.shiftNight}<span>1</span></span>`;
      }
      if (shiftVal === 2) {
        return `<span class="swap-shift-mini-pill swap-pill-2">${Icons.shiftMorning}<span>2</span></span>`;
      }
      if (shiftVal === 3) {
        return `<span class="swap-shift-mini-pill swap-pill-3">${Icons.shiftEvening}<span>3</span></span>`;
      }
      return `<span class="swap-shift-mini-pill swap-pill-off">—</span>`;
    },

    renderChipHtml(slotNum, slot, isPaybackStep) {
      const cur = this.getStepPair(this.activeStep);
      const isFocused = !this.openedFromLink && (
        (slotNum === 1 && (!cur.slot1 || (this.activeSlot === 1 && this.manualSlotFocus))) ||
        (slotNum === 2 && cur.slot1 && !(this.activeSlot === 1 && this.manualSlotFocus) && (!cur.slot2 || this.manualSlotFocus))
      );
      const focusClass = isFocused ? ` is-active-${slotNum}` : "";
      const filledClass = slot ? ` is-filled-${slotNum}` : "";
      const numExtraClass = isPaybackStep ? " is-payback-num" : "";

      if (!slot) {
        return `
          <button type="button" id="btnSwapChip${slotNum}" class="swap-chip${focusClass}" aria-label="${slotNum}">
            <span class="swap-chip-top">
              <span class="swap-chip-num${numExtraClass} num-${slotNum}">${slotNum}</span>
              <span class="swap-chip-empty">—</span>
            </span>
          </button>
        `;
      }

      const shiftVal = SwapEngine.getShiftOnDate(slot.shiftGroup, slot.dateStr);
      const titleText = `${slot.shiftGroup} • ${SwapEngine.formatDayMonth(slot.dateStr)}`;

      return `
        <button type="button" id="btnSwapChip${slotNum}" class="swap-chip${filledClass}${focusClass}" aria-label="${slotNum}">
          <span class="swap-chip-top">
            <span class="swap-chip-num${numExtraClass} num-${slotNum}">${slotNum}</span>
            <span class="swap-chip-title">${Utils.escapeHtml(titleText)}</span>
          </span>
          ${this.renderShiftIconPill(shiftVal)}
        </button>
      `;
    },

    renderTray(trayEl) {
      if (!trayEl || !this.active) return;

      const isPaybackStep = this.activeStep === "payback";
      const cur = isPaybackStep ? this.payback : this.swap;
      const swapDoneClass = (this.swap.slot1 && this.swap.slot2) ? " is-done" : "";
      const paybackDoneClass = (this.payback.slot1 && this.payback.slot2) ? " is-done" : "";
      const disabledAttr = this.isReadyToShare() ? "" : " disabled";
      const flipDisabledAttr = (cur.slot1 || cur.slot2) ? "" : " disabled";
      const centerIcon = isPaybackStep ? Icons.stepReturn : Icons.swapArrows;
      const bellSpotlightClass = FeatureDiscovery.shouldHighlightRemind() ? " is-feature-new-bell" : "";

      trayEl.innerHTML = `
        <div class="swap-step-tabs" role="tablist">
          <button type="button" id="btnStepSwap" class="swap-step-tab${!isPaybackStep ? " is-active" : ""}${swapDoneClass}" role="tab" aria-selected="${!isPaybackStep}" aria-label="1" title="1">
            ${Icons.stepForward}
            ${this.formatStepMetaHtml(this.swap, false)}
          </button>
          <button type="button" id="btnStepPayback" class="swap-step-tab${isPaybackStep ? " is-active" : ""}${paybackDoneClass}" role="tab" aria-selected="${isPaybackStep}" aria-label="2" title="2">
            ${Icons.stepReturn}
            ${this.formatStepMetaHtml(this.payback, true)}
          </button>
        </div>
        <div class="swap-chips-row">
          ${this.renderChipHtml(1, cur.slot1, isPaybackStep)}
          <button type="button" id="btnSwapFlipSlots" class="swap-vs-orb" aria-label="1 ⇄ 2" title="1 ⇄ 2"${flipDisabledAttr}>${centerIcon}</button>
          ${this.renderChipHtml(2, cur.slot2, isPaybackStep)}
        </div>
        <div class="swap-tray-actions">
          <button type="button" id="btnCancelSwap" class="btn-action btn-icon-only" aria-label="Закрити" title="Закрити">${Icons.closeX}</button>
          <button type="button" id="btnRemindSwap" class="btn-action btn-icon-only${bellSpotlightClass}" aria-label="Нагадування в календар" title="Нагадування в календар"${disabledAttr}>${Icons.bell}</button>
          <button type="button" id="btnSaveSwapNotes" class="btn-action btn-icon-only" aria-label="В нотатки" title="В нотатки"${disabledAttr}>${Icons.bookmarkPlus}</button>
          <button type="button" id="btnCopySwapMessage" class="btn-action btn-icon-only" aria-label="Копіювати посилання" title="Копіювати посилання"${disabledAttr}>${Icons.linkChain}</button>
          <button type="button" id="btnShareSwap" class="btn-action btn-primary btn-icon-only" aria-label="Поділитися" title="Поділитися"${disabledAttr}>${Icons.shareIos}</button>
        </div>
      `;

      const btnStepSwap = document.getElementById("btnStepSwap");
      const btnStepPayback = document.getElementById("btnStepPayback");
      const btnFlip = document.getElementById("btnSwapFlipSlots");
      if (btnStepSwap) btnStepSwap.addEventListener("click", () => this.setStep("swap"));
      if (btnStepPayback) btnStepPayback.addEventListener("click", () => this.setStep("payback"));
      if (btnFlip) btnFlip.addEventListener("click", () => this.flipCurrentSlots());

      const chip1Btn = document.getElementById("btnSwapChip1");
      const chip2Btn = document.getElementById("btnSwapChip2");
      if (chip1Btn) chip1Btn.addEventListener("click", () => this.focusSlot(1));
      if (chip2Btn) chip2Btn.addEventListener("click", () => this.focusSlot(2));

      const btnCancel = document.getElementById("btnCancelSwap");
      const btnRemind = document.getElementById("btnRemindSwap");
      const btnSaveNotes = document.getElementById("btnSaveSwapNotes");
      const btnCopy = document.getElementById("btnCopySwapMessage");
      const btnShare = document.getElementById("btnShareSwap");

      if (btnCancel) btnCancel.addEventListener("click", () => this.exit());
      if (btnRemind) btnRemind.addEventListener("click", () => this.remindCurrentSwap());
      if (btnSaveNotes) btnSaveNotes.addEventListener("click", () => this.saveCurrentToNotes());
      if (btnCopy) btnCopy.addEventListener("click", () => this.copyLink());
      if (btnShare) btnShare.addEventListener("click", () => this.shareLink());
    }
  };

  // --- 17. App Orchestrator & Event Handlers ---
  const App = {
    init() {
      const now = new Date();
      State.today = now;
      State.todayKey = Utils.formatDateKey(now.getFullYear(), now.getMonth(), now.getDate());
      State.currentYear = now.getFullYear() || 2026;

      // Restore persisted shift filter
      const savedFilter = Utils.safeGetItem(CONFIG.STORAGE_KEYS.ACTIVE_FILTER, "all");
      if (savedFilter === "all" || CONFIG.SHIFTS_LIST.includes(savedFilter)) {
        State.activeFilter = savedFilter;
      }

      StorageService.trackUsage();
      ThemeService.init();
      FilterController.syncUI();
      this.setupEventListeners();
      CalendarRenderer.render();
      FeatureDiscovery.syncUI();
      TelegramService.flushOutbox();
      InstallAppController.init();

      const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
      if (isStandalone) {
        Analytics.trackOncePerSession("app_open_standalone");
      }

      const openedIncomingSwap = SwapController.checkIncomingUrl();

      if (!openedIncomingSwap && State.currentYear === now.getFullYear()) {
        if (Utils.isMobileView()) {
          MonthModalController.open(State.currentYear, now.getMonth());
          MonthModalController.scrollToToday();
        } else {
          CalendarRenderer.scrollToToday();
        }
      }
    },

    refreshIfDateChanged() {
      const now = new Date();
      const newKey = Utils.formatDateKey(now.getFullYear(), now.getMonth(), now.getDate());
      if (newKey !== State.todayKey) {
        State.today = now;
        State.todayKey = newKey;
        CalendarRenderer.render();
        if (State.isMonthModalOpen) {
          MonthModalController.renderCurrentMonth();
        }
      }
    },

    setupEventListeners() {
      const btnPrevYear = document.getElementById("btnPrevYear");
      const btnNextYear = document.getElementById("btnNextYear");
      const yearInput = document.getElementById("yearInput");
      const btnTodayHeader = document.getElementById("btnTodayHeader");
      const btnTodayModal = document.getElementById("btnTodayModal");
      const btnThemeToggle = document.getElementById("btnThemeToggle");
      const shiftFilterButtons = document.querySelectorAll(".btn-filter");
      const filterAccordion = document.getElementById("filterAccordion");

      if (btnPrevYear) {
        btnPrevYear.addEventListener("click", () => {
          if (State.currentYear > 1900) {
            State.currentYear--;
            if (yearInput) yearInput.value = State.currentYear;
            CalendarRenderer.render();
            if (State.isMonthModalOpen) MonthModalController.renderCurrentMonth();
          }
        });
      }

      if (btnNextYear) {
        btnNextYear.addEventListener("click", () => {
          if (State.currentYear < 2100) {
            State.currentYear++;
            if (yearInput) yearInput.value = State.currentYear;
            CalendarRenderer.render();
            if (State.isMonthModalOpen) MonthModalController.renderCurrentMonth();
          }
        });
      }

      if (yearInput) {
        yearInput.addEventListener("change", () => {
          const val = parseInt(yearInput.value, 10);
          if (!isNaN(val) && val >= 1900 && val <= 2100) {
            State.currentYear = val;
            CalendarRenderer.render();
            if (State.isMonthModalOpen) MonthModalController.renderCurrentMonth();
          } else {
            yearInput.value = State.currentYear;
          }
        });
      }

      if (btnTodayHeader) {
        btnTodayHeader.addEventListener("click", () => MonthModalController.goToToday());
      }
      if (btnTodayModal) {
        btnTodayModal.addEventListener("click", () => MonthModalController.goToToday());
      }

      shiftFilterButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          FilterController.setFilter(btn.dataset.filter, btn);
        });
      });

      document.addEventListener("click", (e) => {
        if (filterAccordion && filterAccordion.hasAttribute("open") && !filterAccordion.contains(e.target)) {
          filterAccordion.removeAttribute("open");
        }
      });

      if (btnThemeToggle) btnThemeToggle.addEventListener("click", () => ThemeService.toggle());

      // Note Modal Listeners
      const btnCloseNoteModal = document.getElementById("btnCloseNoteModal");
      const btnCancelNote = document.getElementById("btnCancelNote");
      const btnSaveNote = document.getElementById("btnSaveNote");
      const btnDeleteNote = document.getElementById("btnDeleteNote");
      const btnStartSwapFromNote = document.getElementById("btnStartSwapFromNote");
      const btnRemindFromNote = document.getElementById("btnRemindFromNote");
      if (btnCloseNoteModal) btnCloseNoteModal.addEventListener("click", () => NoteModalController.close());
      if (btnCancelNote) btnCancelNote.addEventListener("click", () => NoteModalController.close());
      if (btnSaveNote) btnSaveNote.addEventListener("click", () => NoteModalController.save());
      if (btnDeleteNote) btnDeleteNote.addEventListener("click", () => NoteModalController.delete());
      if (btnRemindFromNote) {
        btnRemindFromNote.addEventListener("click", () => {
          const target = State.activeNoteTarget;
          if (!target) return;
          const noteStatusSelect = document.getElementById("noteStatusSelect");
          const noteTextInput = document.getElementById("noteTextInput");
          const statusTag = noteStatusSelect ? noteStatusSelect.value : "normal";
          const noteText = noteTextInput ? noteTextInput.value : "";
          ReminderService.remindForNoteTarget(target, statusTag, noteText);
        });
      }
      if (btnStartSwapFromNote) {
        btnStartSwapFromNote.addEventListener("click", () => {
          const target = State.activeNoteTarget;
          NoteModalController.close();
          if (target) {
            SwapController.open({ shiftGroup: target.shiftGroup, dateStr: target.dateStr });
          } else {
            SwapController.open();
          }
        });
      }

      // Month Modal Listeners
      const btnCloseMonthModal = document.getElementById("btnCloseMonthModal");
      const btnDoneMonthModal = document.getElementById("btnDoneMonthModal");
      const btnPrevMonthModal = document.getElementById("btnPrevMonthModal");
      const btnNextMonthModal = document.getElementById("btnNextMonthModal");
      const btnSwapHelp = document.getElementById("btnSwapHelp");
      const btnCloseSwapHelp = document.getElementById("btnCloseSwapHelp");
      if (btnCloseMonthModal) btnCloseMonthModal.addEventListener("click", () => MonthModalController.close());
      if (btnDoneMonthModal) btnDoneMonthModal.addEventListener("click", () => MonthModalController.close());
      if (btnPrevMonthModal) btnPrevMonthModal.addEventListener("click", () => MonthModalController.prevMonth());
      if (btnNextMonthModal) btnNextMonthModal.addEventListener("click", () => MonthModalController.nextMonth());
      if (btnSwapHelp) {
        btnSwapHelp.addEventListener("click", (e) => {
          e.stopPropagation();
          MonthModalController.toggleSwapHelp();
        });
      }
      if (btnCloseSwapHelp) {
        btnCloseSwapHelp.addEventListener("click", (e) => {
          e.stopPropagation();
          MonthModalController.closeSwapHelp();
        });
      }

      // Notes List Listeners
      const btnCloseNotesListModal = document.getElementById("btnCloseNotesListModal");
      const notesSearchInput = document.getElementById("notesSearchInput");
      const btnsNotesList = document.querySelectorAll(".btn-notes-list, #btnNotesList");
      btnsNotesList.forEach(btn => btn.addEventListener("click", () => NotesListController.open()));
      if (btnCloseNotesListModal) btnCloseNotesListModal.addEventListener("click", () => NotesListController.close());
      if (notesSearchInput) notesSearchInput.addEventListener("input", () => NotesListController.renderList());

      // QR Code Listeners
      const btnCloseQrModal = document.getElementById("btnCloseQrModal");
      const btnCopyUrl = document.getElementById("btnCopyUrl");
      const btnShareNative = document.getElementById("btnShareNative");
      const btnsQrCode = document.querySelectorAll(".btn-qr-code, #btnQrCode");
      btnsQrCode.forEach(btn => btn.addEventListener("click", () => QrController.open()));
      if (btnCloseQrModal) btnCloseQrModal.addEventListener("click", () => QrController.close());
      if (btnCopyUrl) btnCopyUrl.addEventListener("click", () => QrController.copyUrl());
      if (btnShareNative) btnShareNative.addEventListener("click", () => QrController.shareNative());

      // Feedback Listeners
      const btnCloseFeedbackModal = document.getElementById("btnCloseFeedbackModal");
      const btnCancelFeedback = document.getElementById("btnCancelFeedback");
      const btnSubmitFeedback = document.getElementById("btnSubmitFeedback");
      const starRating = document.getElementById("starRating");
      const btnsFeedback = document.querySelectorAll(".btn-feedback, #btnFeedback");
      btnsFeedback.forEach(btn => btn.addEventListener("click", () => FeedbackController.open()));
      if (btnCloseFeedbackModal) btnCloseFeedbackModal.addEventListener("click", () => FeedbackController.close());
      if (btnCancelFeedback) btnCancelFeedback.addEventListener("click", () => FeedbackController.close());
      if (btnSubmitFeedback) btnSubmitFeedback.addEventListener("click", () => FeedbackController.submit());

      if (starRating) {
        const stars = starRating.querySelectorAll("span");
        stars.forEach(star => {
          star.addEventListener("click", () => {
            State.selectedRating = parseInt(star.dataset.star, 10);
            FeedbackController.updateStarUI(State.selectedRating);
          });
        });
      }

      // Shift Swap Direct Table Mode Listeners
      const btnsSwapOpen = document.querySelectorAll(".btn-swap-open, #btnSwapOpen, #btnMonthModalSwap");
      btnsSwapOpen.forEach((btn) => btn.addEventListener("click", () => SwapController.open()));

      window.addEventListener("popstate", () => {
        SwapController.checkIncomingUrl();
      });

      // Backdrop Click & Mobile Drawer Handle Swipe-to-Close for all modals
      const modalMap = [
        { id: "noteModal", close: () => NoteModalController.close() },
        { id: "notesListModal", close: () => NotesListController.close() },
        { id: "qrModal", close: () => QrController.close() },
        { id: "feedbackModal", close: () => FeedbackController.close() },
        { id: "installAppModal", close: () => InstallAppController.close() },
        { id: "monthModal", close: () => MonthModalController.close() }
      ];

      modalMap.forEach(item => {
        const modalEl = document.getElementById(item.id);
        if (modalEl) {
          modalEl.addEventListener("click", (e) => {
            if (e.target === modalEl) {
              item.close();
            } else if (item.id === "monthModal" && MonthModalController.isSwapHelpOpen()) {
              const popoverEl = document.getElementById("swapHelpPopover");
              const helpBtn = document.getElementById("btnSwapHelp");
              if (
                !(popoverEl && popoverEl.contains(e.target)) &&
                !(helpBtn && helpBtn.contains(e.target))
              ) {
                MonthModalController.closeSwapHelp();
              }
            }
          });

          const handle = modalEl.querySelector(".drawer-handle");
          if (handle) {
            let touchStartY = 0;
            handle.addEventListener("touchstart", (e) => {
              touchStartY = e.touches[0].clientY;
            }, { passive: true });
            handle.addEventListener("touchend", (e) => {
              if (e.changedTouches[0].clientY - touchStartY > 45) {
                item.close();
              }
            }, { passive: true });
          }
        }
      });

      // Global Escape Key Listener for Closing Modals in Z-Index Priority Order
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          for (const item of modalMap) {
            const modalEl = document.getElementById(item.id);
            if (modalEl && modalEl.classList.contains("active")) {
              if (item.id === "monthModal") {
                if (MonthModalController.isSwapHelpOpen()) {
                  MonthModalController.closeSwapHelp();
                } else if (SwapController.isActive() && SwapController.returnToMonthModal) {
                  SwapController.exit();
                } else {
                  item.close();
                }
              } else {
                item.close();
              }
              return;
            }
          }
          if (filterAccordion && filterAccordion.hasAttribute("open")) {
            filterAccordion.removeAttribute("open");
          }
        }
      });

      // Online status change auto-flush outbox
      window.addEventListener("online", () => TelegramService.flushOutbox());

      // Count successful PWA installs
      window.addEventListener("appinstalled", () => Analytics.track("pwa_installed"));

      // Refresh if midnight rolled over while app was backgrounded
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") {
          this.refreshIfDateChanged();
        }
      });

      // Responsive media query listener
      const mediaQuery = window.matchMedia(CONFIG.MOBILE_BREAKPOINT_QUERY);
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener("change", () => CalendarRenderer.render());
      } else if (mediaQuery.addListener) {
        mediaQuery.addListener(() => CalendarRenderer.render());
      }
    }
  };

  // --- 18. DOMContentLoaded Launch ---
  document.addEventListener("DOMContentLoaded", () => {
    App.init();
  });

})();
