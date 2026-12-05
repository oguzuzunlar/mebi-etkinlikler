/* ==========================================================================
   SCORM 1.2, SCORM 2004 & MEBİ V2 LMS Entegrasyon Motoru (Tam Çevrimdışı)
   MAT.11.3.3 · 1. Basamak Değerlendirme (Toplam 10 Puan)
   ========================================================================== */
(function (global) {
  "use strict";

  const MAX_SCORE = 10;

  const SCORM = {
    api: null,
    version: null,
    isInit: false,
    isTerminated: false,

    findAPI: function (win) {
      try {
        let attempts = 0;
        while (
          win.API == null &&
          win.API_1484_11 == null &&
          win.parent != null &&
          win.parent !== win &&
          attempts < 10
        ) {
          attempts++;
          win = win.parent;
        }
        if (win.API_1484_11) {
          this.version = "2004";
          return win.API_1484_11;
        }
        if (win.API) {
          this.version = "1.2";
          return win.API;
        }
      } catch (e) {}
      return null;
    },

    init: function () {
      if (this.isInit) return true;
      try {
        this.api = this.findAPI(global);
        if (!this.api && global.opener) {
          try {
            this.api = this.findAPI(global.opener);
          } catch (e) {}
        }
      } catch (e) {}

      if (this.api) {
        try {
          if (this.version === "1.2") {
            const res = this.api.LMSInitialize("");
            this.isInit = res === "true" || res === true;
          } else if (this.version === "2004") {
            const res = this.api.Initialize("");
            this.isInit = res === "true" || res === true;
          }
        } catch (e) {}
      }
      return this.isInit;
    },

    terminate: function () {
      if (!this.isInit || this.isTerminated || !this.api) return;
      this.isTerminated = true;
      try {
        if (this.version === "1.2") {
          this.api.LMSCommit("");
          this.api.LMSFinish("");
        } else if (this.version === "2004") {
          this.api.Commit("");
          this.api.Terminate("");
        }
      } catch (e) {}
    }
  };

  let finalResultSent = false;
  const sessionStartMs = Date.now();

  function formatIsoDuration(ms) {
    const totalSec = Math.max(1, Math.round(ms / 1000));
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    let out = "PT";
    if (h > 0) out += h + "H";
    if (m > 0) out += m + "M";
    out += s + "S";
    return out;
  }

  function formatScorm12Time(ms) {
    const totalSec = Math.max(1, Math.round(ms / 1000));
    const h = String(Math.floor(totalSec / 3600)).padStart(2, "0");
    const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
    const s = String(totalSec % 60).padStart(2, "0");
    return h + ":" + m + ":" + s;
  }

  function sendFinalResultOnce(ogrenciPuani, breakdown) {
    if (finalResultSent) return false;
    finalResultSent = true;

    const puan = Math.max(0, Math.min(MAX_SCORE, Number(ogrenciPuani) || 0));
    const scoreText = String(puan);
    const scaled = Number((puan / MAX_SCORE).toFixed(2));
    const passed = puan >= MAX_SCORE * 0.5;
    const elapsedMs = Math.max(1000, Date.now() - sessionStartMs);
    const isoDuration = formatIsoDuration(elapsedMs);
    const scorm12Time = formatScorm12Time(elapsedMs);

    // 1. SCORM 1.2 / SCORM 2004
    if (SCORM.isInit && SCORM.api) {
      try {
        if (SCORM.version === "1.2") {
          SCORM.api.LMSSetValue("cmi.core.score.min", "0");
          SCORM.api.LMSSetValue("cmi.core.score.max", String(MAX_SCORE));
          SCORM.api.LMSSetValue("cmi.core.score.raw", scoreText);
          SCORM.api.LMSSetValue("cmi.core.lesson_status", passed ? "passed" : "completed");
          SCORM.api.LMSSetValue("cmi.core.session_time", scorm12Time);
          SCORM.api.LMSCommit("");
        } else if (SCORM.version === "2004") {
          SCORM.api.SetValue("cmi.score.min", "0");
          SCORM.api.SetValue("cmi.score.max", String(MAX_SCORE));
          SCORM.api.SetValue("cmi.score.raw", scoreText);
          SCORM.api.SetValue("cmi.score.scaled", scaled.toFixed(2));
          SCORM.api.SetValue("cmi.completion_status", "completed");
          SCORM.api.SetValue("cmi.success_status", passed ? "passed" : "failed");
          SCORM.api.SetValue("cmi.session_time", isoDuration);
          SCORM.api.Commit("");
        }
      } catch (e) {}
    }

    // 2. MEBİ V2 LMS Direct Callback (frmApp-0 -> onCompleted)
    const result = {
      score: {
        max: MAX_SCORE,
        min: 0,
        raw: puan,
        scaled: puan / MAX_SCORE
      },
      completion: true,
      success: true,
      duration: isoDuration,
      response: [puan]
    };

    try {
      const frm = global.parent && global.parent.document
        ? global.parent.document.getElementById("frmApp-0")
        : null;
      const lmsWindow = frm && frm.contentWindow ? frm.contentWindow : null;
      if (lmsWindow && typeof lmsWindow.onCompleted === "function") {
        lmsWindow.onCompleted(result);
      }
    } catch (err) {}

    // 3. Safe postMessage fallback for generic LMS / iframe hosts
    try {
      if (global.parent && global.parent !== global) {
        global.parent.postMessage(
          {
            type: "MEBI_QUIZ_RESULT",
            code: "MAT.11.3.3",
            level: 1,
            score: puan,
            maxScore: MAX_SCORE,
            scaled: scaled,
            passed: passed,
            breakdown: breakdown || null,
            result: result
          },
          "*"
        );
      }
    } catch (err) {}

    return true;
  }

  function resetResultLock() {
    finalResultSent = false;
  }

  // Auto-init & clean termination
  SCORM.init();
  global.addEventListener("beforeunload", function () {
    SCORM.terminate();
  });

  global.sendScoreToLMS = sendFinalResultOnce;

  global.MEBI_SCORM = {
    SCORM: SCORM,
    init: function () { return SCORM.init(); },
    sendFinalResultOnce: sendFinalResultOnce,
    terminate: function () { SCORM.terminate(); }
  };
})(window);
