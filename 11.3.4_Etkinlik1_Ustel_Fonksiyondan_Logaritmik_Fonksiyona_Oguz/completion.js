function sinyalYolla() {
  var e = { completion: true };
  try {
    if (window.parent && window.parent.frames) {
      for (var a = 0; a < window.parent.frames.length; a++) {
        var i = window.parent.frames[a];
        if (i && typeof i.onCompleted === "function") {
          i.onCompleted(e);
          return true;
        }
      }
    }
  } catch (err) {
    console.warn("[Sinyal Hatası]", err);
  }
  return false;
}
