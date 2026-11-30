import type {Figure} from '../scripts/visual.ts';

export const figures = {
  "audience": {title: "相手から形式を選ぶ", type: "merge",
    cards: [["遊ぶ人", "開いてすぐ操作"], ["編集する人", "ブロックと素材を開く"], ["渡すもの", "遊び方と必要な形式"]]},
  "format": {title: "形式と使い道", type: "compare",
    cards: [["SB3", "Editor で開いて編集"], ["単一 HTML", "対応ブラウザーで遊ぶ"], ["確認すること", "拡張・通信・機器の条件"]]},
  "version": {title: "いつの作品を渡すか", type: "compare",
    cards: [["作業中", "次の修正を続ける"], ["配布版", "確認した SB3 を固定"], ["記録", "版・ファイル名・試した環境"]]},
  "instructions": {title: "起動直後に必要な説明", type: "flow",
    cards: [["開始", "緑の旗を押す"], ["最初の操作", "G を 1 回押す"], ["見える結果", "星が並ぶ"]]},
  "fresh-open": {title: "渡すファイルを試す", type: "flow",
    cards: [["配布用の SB3", "保存した版を選ぶ"], ["別の状態で開く", "必要な拡張や素材を確認"], ["動作確認", "案内どおりに遊べるか"]]},
  "showcase": {title: "反応を次につなぐ", type: "flow",
    cards: [["見せる", "最初の操作を伝える"], ["観察する", "相手が迷った場所を記録"], ["次の版へ", "一つ変えてもう一度確認"]]},
} satisfies Record<string, Figure>;
