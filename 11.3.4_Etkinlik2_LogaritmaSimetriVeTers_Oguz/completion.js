function sinyalYolla() {
  var e = { completion: true };
  try {
    if (window.parent && window.parent.frames) {
      for (var a = 0; a < window.parent.frames.length; a++) {
        var i = window.parent.frames[a];
        if (i && typeof i.onCompleted === "function") {
          i.onCompleted(e);
          console.log(
            "%c[Sinyal Başarıyla İletildi] parent.frames[" + a + "].onCompleted",
            "background: #27ae60; color: #fff; padding: 4px 8px; border-radius: 4px; font-weight: bold;"
          );
          return true;
        }
      }
    }
  } catch (err) {
    console.warn("[Sinyal Hatası]", err);
  }
  return false;
}
