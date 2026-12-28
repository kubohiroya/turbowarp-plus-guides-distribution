// SPDX-License-Identifier: MPL-2.0
// 「画面を操作した後」の図の定義。写すのは scripts/render-screen-figures.mjs。
/** 画面の言語に合わせた文字で始まるもの。t は render-screen-figures.mjs が渡す訳。 */
const start=(t,text,rest='')=>new RegExp('^'+t(text)+rest);
const open=async(p,t)=>{await p.getByText(t('ファイル'),{exact:true}).first().click();await p.waitForTimeout(600)};
const item=(p,text)=>p.locator('li:visible',{hasText:text}).last();
/** 保存の画面を開き、名前を入れる。 */
const save=async(p,t,name)=>{await open(p,t);await p.getByRole('button',{name:start(t,'プロジェクトを保存')}).first().click();await p.waitForTimeout(800);const d=p.locator('dialog[open],.ReactModal__Content').last();await d.locator('input:not([type=radio])').first().fill(name);return d};
export const screens={
 'distribution-format':{'practice-1':{caption:'「ファイル」を開いた画面：編集用は「プロジェクトを保存」、遊ぶ人向けは「書き出し…」',alt:'ファイルメニューが開いている。「プロジェクトを保存」と、「書き出し・公開」の中の「書き出し…」が赤い枠で囲まれている。',
  async steps(p,t){await open(p,t);await item(p,start(t,'書き出し・公開')).hover();await p.waitForTimeout(700);const b=item(p,start(t,'書き出し','(…|\\.\\.\\.)'));
   return {clip:[p.getByText(t('ファイル'),{exact:true}).first(),item(p,start(t,'新しいプロジェクト')),item(p,start(t,'復元ポイント')),b],pad:12,marks:[item(p,start(t,'プロジェクトを保存')),b],text:['プロジェクトを保存','書き出し・公開','リリース']}}}},
 'distribution-version':{'practice-1':{caption:'保存の画面：名前に版を入れてから「保存先を選ぶ…」',alt:'「プロジェクトを保存」の画面。名前の欄に「星を並べる-v1」と入り、赤い枠で囲まれている。保存先はSB3ファイル。',
  async steps(p,t){const d=await save(p,t,t('星を並べる-v1'));return {clip:[d],marks:[d.locator('input:not([type=radio])').first()],text:['プロジェクトを保存','星を並べる-v1','SB3 ファイル','保存先を選ぶ']}}}},
};
