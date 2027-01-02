// SPDX-License-Identifier: MPL-2.0
// 「操作した後」の図の定義。描くのは `npm run figures:results`（共通テンプレート）。
const run=label=>[['key','g'],['wait',900],['snap',label]],show=['表示した数','最後の間隔'];
const five={expect:{'表示した数':5,'最後の間隔':60},show,stage:true};
export const results={
 'distribution-audience':{'practice-1':{...five,count:5,caption:'基準の動き：Gで星が五つ並ぶ',alt:'Gキーの帽子が赤い枠で囲まれている。ステージに星が五つ並び、表示した数は5、最後の間隔は60。',
  edit(t){t.mark('key');return [{script:'key'}]},do:run('Gを実行した後')}},
 'distribution-format':{'practice-3':{...five,count:5,caption:'出力したものでも、この結果になるか確かめる',alt:'Gを実行した後のステージ。星が五つ並び、表示した数は5、最後の間隔は60。',do:run('出力したものでGを押した後')}},
 'distribution-version':{'practice-0':{...five,count:5,caption:'配布する版の結果：星5個・間隔60',alt:'赤い枠で囲まれた「星を並べる 5 60」と、実行後のステージ。星が五つ並び、表示した数は5、最後の間隔は60。',
  edit(t){t.mark('call');return [{script:'key'}]},do:run('Gを実行した後')}},
 'distribution-fresh-open':{'practice-2':{...five,count:[5,0,5],caption:'一回目・止めた後・二回目：二回目も同じ五つ',alt:'一回目は星が五つ並ぶ。停止すると星は消える。もう一度Gを押すと、また五つ並ぶ。',do:[...run('一回目のG'),['stop'],['wait',300],['snap','停止した後'],...run('二回目のG')]}},
 'distribution-showcase':{'practice-1':{...five,count:5,caption:'最初の操作（G）で見せる画面',alt:'ステージに星が五つ、同じ間隔で横に並ぶ。',do:run('Gを押した後')}},
};
