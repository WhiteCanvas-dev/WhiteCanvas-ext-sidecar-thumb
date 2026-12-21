// sidecar-thumb: 動画と同じ名前の画像を、その動画のサムネイルに使う（T343）
//
// 動画のサムネイルを作る番が来るたびに本体から呼ばれ、同じフォルダに画像があればそれをサムネイルにする。
// 無ければ { fallback: true } を返して本体の作り方（ffmpeg）に任せるので、画像の無い動画は今までどおり作られる。
// 画像はソースの除外パターンで取り込んでいなくてよい（本体の app.media.sidecarImages が同じフォルダだけを見る）

// 設定の「カンマ区切り」を配列にする
function parseList(value) {
  return String(value || '')
    .split(',')
    .map(function (s) { return s.trim(); })
    .filter(function (s) { return s.length > 0; });
}

// 設定は動画 1 本ごとに読まず、変わったときだけ読み直す（サムネイルの生成は何万回も続けて呼ばれる）
var options = null;
function loadOptions() {
  options = {
    suffixes: parseList(app.settings.get('suffixes')),
    folderNames: parseList(app.settings.get('folder_names')),
  };
  return options;
}

app.hooks.register('settings-changed', function () {
  loadOptions();
});

app.thumb.registerThumbnailer('thumbnailer:video/*', function (payload) {
  var images = [];
  try {
    images = app.media.sidecarImages(payload.mediaId, options || loadOptions());
  } catch (e) {
    console.warn('[sidecar-thumb] ' + payload.mediaId + ': ' + (e && e.message ? e.message : e));
  }
  // 並びは 同じ名前 → 名前のあとに付く形 → フォルダの画像。読めない画像（壊れている・途中まで書かれている）は
  // 飛ばして次を試す
  for (var i = 0; i < images.length; i++) {
    try {
      app.thumb.setFromSidecar(payload.mediaId, images[i].name);
      return { sidecar: images[i].name };
    } catch (e) {
      console.warn('[sidecar-thumb] ' + images[i].name + ': ' + (e && e.message ? e.message : e));
    }
  }
  // 使える画像が無ければ、本体の作り方に任せる
  return { fallback: true };
});
