const form = document.querySelector('form');
const el = id => document.getElementById(id);
const field = name => form.elements.namedItem(name);
const message = () => field('原稿').value.trim() || '次へ';
const advance = el('advance');
const synthesis = window.speechSynthesis;
form.onsubmit = event => event.preventDefault();
function render() {
  const mode = field('媒体').value;
  const icon = advance.querySelector('svg');
  icon.style.display = ['画像','組み合わせ'].includes(mode) ? 'inline-block' : 'none';
  icon.querySelector('path').setAttribute('d',field('画像').selectedIndex ?
    'M12 1L48 16L12 31Z' : 'M2 11H34V1L58 16L34 31V21H2Z');
  advance.classList.toggle('cool',field('青').checked);
  advance.classList.toggle('large',field('大').checked);
  advance.querySelector('span').textContent = ['文字','組み合わせ'].includes(mode) ? message() : mode==='音声' ? '●' : '';
  advance.setAttribute('aria-label',message());
  el('caption').textContent = field('字幕').checked ? message() : '';
  el('listen').disabled = !['音声','組み合わせ'].includes(mode);
  el('audio').textContent = el('listen').disabled ? '' : '「音声を試す」を押してから、案内を試そう。';
}
form.addEventListener('input',event=>{
  if (event.target.closest('article').contains(advance)) {
    synthesis?.cancel();
    render();
  }
});
el('listen').onclick = () => {
  const fallback = () => { el('audio').textContent = '音声を利用できません。原稿をペアで読み上げてください。'; };
  if (!synthesis || !window.SpeechSynthesisUtterance) return fallback();
  synthesis.cancel();
  const speech = new SpeechSynthesisUtterance(message());
  speech.lang = 'ja-JP';
  speech.onerror = fallback;
  synthesis.speak(speech);
};
advance.onclick = () => {
  el('story').textContent = '場面2　箱の中から、海の音が聞こえた。';
  advance.disabled = true;
};
el('reset').onclick = () => {
  el('story').textContent = '場面1　浜辺に小さな箱が流れ着いた。';
  advance.disabled = false;
};
for (const [id,name] of [['before','改善前'],['after','改善後']]) {
  el(id).onclick = () => {
    const options = ['媒体','原稿','画像'].map(k=>k+'＝'+field(k).value);
    options.push(field('青').checked?'青':'黄',field('大').checked?'拡大':'標準',field('字幕').checked?'字幕あり':'字幕なし');
    field(name).value += options.join(' ／ ')+'\n';
    field(name).focus();
  };
}
el('save').onclick = () => {
  const record = [...new FormData(form)].map(([k,v])=>'【'+k+'】\n'+v).join('\n\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([record],{type:'text/plain;charset=utf-8'}));
  a.download = 'media-review.txt';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
render();
