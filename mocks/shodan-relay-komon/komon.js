// 顧問ナビ案：案件カードの目利きノートと、チャット型ナビゲーター（台本どおりに動くモック）
(() => {
  const NAME = "鶴岡顧問";

  const CASES = {
    system: {
      tag: "業務システム開発",
      title: "見積書の作成を自動化したい",
      attr: "製造業・関東・30〜99名",
      budget: "100万円前後（承認前）",
      timing: "年内に候補企業と面談希望",
      fit: "mid",
      points: ["温度感：中〜高", "勝ち筋：事例2つ", "注意：予算は承認前"],
      note: "予算100万は承認前。年内に「候補と会いたい」段階なので、事例を2つ持ってくる会社が勝ちます。最初に見積ルールの例外パターンを聞くと刺さります。",
      deep: [
        "【温度感】業務改善の相談を受けた取引先が把握した案件です。年内に候補と会いたいと明言しているので、温度は中〜高です。",
        "【勝ち筋】製造業の見積は「例外ルール」が肝。似た業界の事例を2つ、画面イメージ付きで持っていけると一気に前に進みます。",
        "【注意点】予算は承認前。初回でいきなり見積額を出すより、社内承認を通す材料（削減時間の試算）を一緒に作る姿勢が効きます。",
      ],
      offer: "見積ルールを整理し、商品と数量の入力で見積書を出せる仕組みを構築",
      bring: "削減時間の試算と画面イメージ",
    },
    hiring: {
      tag: "採用支援",
      title: "中途採用の応募を増やしたい",
      attr: "サービス業・関西",
      budget: "30万円前後",
      timing: "今期中を想定",
      fit: "small",
      points: ["温度感：中", "勝ち筋：原稿改善の実績", "注意：媒体費は別枠か"],
      note: "30万円だと媒体費は別で考えるべき。原稿の改善だけで応募が増えた事例があれば強い。現場スタッフの定着まで話せると単価が上がります。",
      deep: [
        "【温度感】顧客の採用相談で把握した案件です。今期中の想定なので温度は中。急ぎではないぶん、比較検討されやすいです。",
        "【勝ち筋】求人原稿の改善だけで応募数が伸びた事例が最強のカード。媒体を増やす提案より先に見せましょう。",
        "【注意点】30万円に媒体費が含まれるのかを最初に確認。ここがずれると、2回目の商談がなくなります。",
      ],
      offer: "現場スタッフ向け求人原稿の改善と、募集チャネルの見直し",
      bring: "原稿の改善前後で応募数を比べた事例",
    },
    sales: {
      tag: "営業支援",
      title: "法人の新規開拓を外部に任せたい",
      attr: "法人向けIT・関東",
      budget: "月30万円前後",
      timing: "3か月以内を想定",
      fit: "monthly",
      points: ["温度感：高", "勝ち筋：ターゲット設計", "注意：3か月の試行前提"],
      note: "本音は「既存顧客に偏った営業」からの脱却。アポ数より、どの業界を開拓するかの設計から入る会社が選ばれます。月30万は3か月の試行前提で提案を。",
      deep: [
        "【温度感】3か月以内に動きたい案件で、温度は高め。自社だけでは回らない痛みがはっきりしています。",
        "【勝ち筋】「既存顧客に偏った」が本音。アポ件数の約束より、狙う業界とリストの設計から入る会社が選ばれます。",
        "【注意点】月30万円は試行の予算です。3か月で何を検証するかを示し、成果が出たら拡大する二段構えで。",
      ],
      offer: "狙う業界とリストの設計から、アポ獲得までの立ち上げ支援",
      bring: "3か月の検証計画（狙う業界・目標の商談数）",
    },
  };

  const BUDGETS = { "〜50万円": "small", "50〜150万円": "mid", "月額で継続": "monthly", "規模は問わない": "any" };
  const EXP = {
    many: "事例が2つあれば十分戦えます。依頼文に必ず添えてください。紹介元も「この会社なら」と先方に言いやすくなります。",
    one: "1つでも、数字（削減時間・応募数など）が入っていれば戦えます。依頼文では数字を先頭に置きましょう。",
    none: "実績がない場合は、初回を「無料診断」の形にするのが定石です。先方の負担が下がり、紹介元の顔も立ちます。",
  };

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---- 案件カードの目利きノート ----
  document.querySelectorAll("[data-case-note]").forEach((el) => {
    const c = CASES[el.dataset.caseNote];
    if (!c) return;
    el.innerHTML =
      `<div class="komon-note-head"><span class="komon-avatar" aria-hidden="true">鶴</span>${NAME}の目利き<small>AI解説</small></div>` +
      `<p>${esc(c.note)}</p>` +
      `<ul class="komon-points">${c.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` +
      `<button type="button" class="komon-ask" data-komon-case="${el.dataset.caseNote}">顧問に詳しく聞く →</button>`;
  });

  // ---- チャット ----
  const panel = document.getElementById("komon-panel");
  const log = panel.querySelector(".komon-log");
  const chips = panel.querySelector(".komon-chips");
  const form = panel.querySelector(".komon-form");
  const input = panel.querySelector("#komon-input");
  const fabs = document.querySelectorAll(".komon-fab");
  let lastOpener = null;
  let queue = Promise.resolve();
  const state = { stage: "start", cat: null, budget: null, exp: null };

  const scroll = () => { log.scrollTop = log.scrollHeight; };
  const add = (cls, html) => {
    const d = document.createElement("div");
    d.className = cls;
    d.innerHTML = html;
    log.appendChild(d);
    scroll();
    return d;
  };
  const wait = (ms) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));

  // 顧問の発言を順番に出す（入力中の表示つき）
  function say(...items) {
    queue = queue.then(async () => {
      for (const it of items) {
        const t = add("msg bot typing", "入力中…");
        await wait(420);
        t.remove();
        if (typeof it === "string") add("msg bot", esc(it));
        else it();
      }
    });
    return queue;
  }
  const user = (text) => add("msg user", esc(text));
  function setChips(list) {
    chips.innerHTML = "";
    queue.then(() => {
      list.forEach((label) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = label;
        b.addEventListener("click", () => handle(label));
        chips.appendChild(b);
      });
    });
  }
  function caseCard(key) {
    const c = CASES[key];
    return () => add("msg-case",
      `<span class="tag">${esc(c.tag)}</span><h4>${esc(c.title)}</h4>` +
      `<dl><dt>企業属性</dt><dd>${esc(c.attr)}</dd><dt>予算目安</dt><dd>${esc(c.budget)}</dd><dt>検討時期</dt><dd>${esc(c.timing)}</dd></dl>` +
      `<p style="margin-top:8px"><b>${NAME}：</b>${esc(c.note)}</p>`);
  }
  function draft(key) {
    const c = CASES[key];
    const exp = state.exp === "none" ? "（実績なし → 初回は無料診断として提案）" : state.exp === "one" ? "（事例1つ・数字入り）" : "（事例を2つ添付）";
    return () => add("msg-draft",
      `<b>紹介依頼の下書き（顧問ナビ作成）</b>` +
      esc(`案件：${c.title}\nご提供できること：${c.offer}\n類似実績：${exp}\n初回にお持ちするもの：${c.bring}\n\n※この内容をもとに、顧問ナビが紹介元と先方へ伝える要点を3行にまとめます。`));
  }

  const CAT_CHIPS = ["業務システム開発", "採用支援", "営業支援", "まだ決めていない"];
  const CAT_MAP = { 業務システム開発: "system", 採用支援: "hiring", 営業支援: "sales" };

  function start() {
    state.stage = "cat"; state.cat = state.budget = state.exp = null;
    say(`${NAME}（AIナビ）です。商談リレーの案件選び、一緒に見ていきましょう。`, "まず、御社の商材の分野を教えてください。");
    setChips(CAT_CHIPS);
  }

  function result() {
    state.stage = "result";
    const c = CASES[state.cat];
    const off = state.budget && state.budget !== "any" && state.budget !== c.fit;
    say(
      off ? "ご希望の規模とは少しずれますが、いま御社に一番合いそうなのはこの案件です。" : "いま御社に一番合いそうなのは、この案件です。",
      caseCard(state.cat),
      EXP[state.exp || "one"]
    );
    setChips(["依頼文を作って", "攻め方を詳しく", "ほかの案件も見る"]);
  }

  function deepDive(key) {
    state.cat = key;
    state.stage = "result";
    say(...CASES[key].deep);
    setChips(["依頼文を作って", "ほかの案件も見る"]);
  }

  function guessCat(t) {
    if (/システム|開発|DX|IT|見積|業務/.test(t)) return "system";
    if (/採用|求人|人材|応募/.test(t)) return "hiring";
    if (/営業|アポ|開拓|リード/.test(t)) return "sales";
    return null;
  }

  function handle(text) {
    chips.innerHTML = "";
    user(text);
    const t = text.trim();

    if (t === "最初からやり直す") return start();
    if (t === "ほかの案件も見る") {
      state.stage = "cat";
      say("ほかの分野の案件もご覧になれます。どれを見ますか？");
      return setChips(["業務システム開発", "採用支援", "営業支援"]);
    }
    if (t === "攻め方を詳しく" && state.cat) return deepDive(state.cat);
    if (t === "依頼文を作って" && state.cat) {
      state.stage = "draft";
      say("承知しました。依頼文の下書きを作ります。", draft(state.cat),
        "この下書きで依頼すると、紹介元には「なぜこの会社なのか」を3行で伝えます。先方が了承したら直接商談です。");
      return setChips(["依頼する（モック）", "ほかの案件も見る"]);
    }
    if (t === "依頼する（モック）") {
      say("（モック）依頼を受け付けました。", "実際のサービスでは、紹介元の確認 → 先方の了承 → 日程調整の順に進みます。費用がかかるのは、初回商談を実施したときだけです。");
      return setChips(["ほかの案件も見る", "最初からやり直す"]);
    }

    if (state.stage === "cat" || state.stage === "start") {
      if (t === "まだ決めていない") {
        state.cat = "sales"; state.exp = "one";
        say("では、いま一番温度が高い案件からお見せします。");
        return result();
      }
      const key = CAT_MAP[t] || guessCat(t);
      if (!key) {
        say("すみません、モックのため分野は選択肢からお選びください。");
        return setChips(CAT_CHIPS);
      }
      state.cat = key; state.stage = "budget";
      say("ありがとうございます。1件あたり、どのくらいの規模なら受けやすいですか？");
      return setChips(Object.keys(BUDGETS));
    }
    if (state.stage === "budget") {
      state.budget = BUDGETS[t] || (/月/.test(t) ? "monthly" : "any");
      state.stage = "exp";
      say("その分野で、似た実績はありますか？ 依頼文の勝ち筋が変わります。");
      return setChips(["事例が2つ以上ある", "1つある", "まだない"]);
    }
    if (state.stage === "exp") {
      state.exp = /ない/.test(t) ? "none" : /2|２|複数|いくつ|以上/.test(t) ? "many" : "one";
      return result();
    }
    // それ以外の自由入力
    const key = guessCat(t);
    if (key) {
      state.cat = key;
      say("その分野の案件をお見せします。", caseCard(key));
      return setChips(["攻め方を詳しく", "依頼文を作って", "ほかの案件も見る"]);
    }
    say("モックのため、下の選択肢からお選びください。");
    setChips(["ほかの案件も見る", "最初からやり直す"]);
  }

  function open(opener, caseKey) {
    lastOpener = opener;
    panel.hidden = false;
    fabs.forEach((f) => f.setAttribute("aria-expanded", "true"));
    if (caseKey) {
      chips.innerHTML = "";
      if (!log.children.length) say(`${NAME}（AIナビ）です。`);
      user(`この案件について教えて：${CASES[caseKey].title}`);
      deepDive(caseKey);
    } else if (!log.children.length) {
      start();
    }
    input.focus({ preventScroll: true });
  }
  function close() {
    panel.hidden = true;
    fabs.forEach((f) => f.setAttribute("aria-expanded", "false"));
    if (lastOpener) lastOpener.focus();
  }

  document.addEventListener("click", (e) => {
    const ask = e.target.closest("[data-komon-case]");
    if (ask) return open(ask, ask.dataset.komonCase);
    const op = e.target.closest("[data-komon-open]");
    if (op) open(op);
  });
  panel.querySelector(".komon-close").addEventListener("click", close);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) close(); });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value.trim();
    if (!v) return;
    input.value = "";
    handle(v);
  });
})();
