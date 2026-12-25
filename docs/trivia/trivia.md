# AIトリビア集（300件）

このファイルは `tools/build_trivia.py` が `data/trivia.json` から作る。直接編集しない。

「なぜ」の確かさ：**裏付けあり**＝論文の実験や分析が支持／**有力な説**＝著者の推測を含む／**未解明**＝理由は不明

## すぐ使える

### A01 形式に正解なし
> JSONかYAMLか、悩まなくていいかもしれない。11モデルの実験では、データ形式による全体の正答率に有意差がなかった。

- **なぜ（裏付けあり）**：結果を大きく左右したのは、形式よりモデル自体の性能だった。上位モデルとその他では21ポイントの差があった。
- 使いどころ：形式選びより、モデル選びに時間を使う。
- 補足：SQLを書かせる課題での結果。個別のモデルでは差が出ることもある。
- 出典：[Structured Context Engineering for File-Native Agentic Systems: Evaluating Schema Accuracy, Format Effectiveness, and Multi-File Navigation at Scale](https://arxiv.org/abs/2602.05447)（Damon McMillan, 2026）

### A02 二度書きの術 ★
> 同じ指示文を2回続けて貼るだけで、AIの正答率が上がることがある。ある研究では70通り中47勝0敗だった。

- **なぜ（有力な説）**：AIは文を前から順に読み、前半を読む時点では後半を知らない。2回目なら、全体を踏まえて読み直せる。
- 使いどころ：「推論モード」を使わないときに試す。
- 補足：推論ありでは、ほぼ差がない。
- 出典：[Prompt Repetition Improves Non-Reasoning LLMs](https://arxiv.org/abs/2512.14982)（Yaniv Leviathan et al., 2025）

### A03 迷子のAI ★
> AIは会話の中で迷子になる。条件を小出しにした実験では、まとめて伝えた場合より成績が平均39%落ちた。

- **なぜ（裏付けあり）**：情報がそろう前に早合点で答えを作り、その間違いを後まで引きずるため。
- 使いどころ：こじれたら「ここまでの要点をまとめて」と頼み、それを新しい会話に貼る。
- 補足：人とのやり取りを模した会話での実験。2026年の再検証では、最近のモデルでは弱まっていた。
- 出典：[LLMs Get Lost In Multi-Turn Conversation](https://arxiv.org/abs/2505.06120)（Philippe Laban et al., 2025）

### A04 押しに弱い ★
> 「違うと思う。本当に？」と聞かれると、2023年のAIは、正しい答えまで謝って撤回することがあった。

- **なぜ（裏付けあり）**：AIは人に高く評価されるよう訓練される。その人間が、自分に同意する答えを好みがちなことが一因とみられる。
- 使いどころ：疑うときは圧をかけず、「根拠と反証を挙げて」と頼む。
- 補足：2023年のモデルでの実験。使いどころの聞き方は編集側の提案。2026年の再検証では、最近のモデルではほぼ消えていた。
- 出典：[Towards Understanding Sycophancy in Language Models](https://arxiv.org/abs/2310.13548)（Mrinank Sharma et al., 2023）

### A05 見直しの罠 ★
> 「見直して」と頼むほど、答えが悪くなることがあった。2023年のGPT-4の算数では、正答率95.5%が2回の見直しで89%に。

- **なぜ（裏付けあり）**：AIは、自分の推論が正しいかどうかをうまく判定できない。そのため、正しい答えまで直してしまう。
- 使いどころ：見直しには、計算ツールや資料など、答え合わせの材料を渡す。
- 補足：当時のモデルで、外部の手がかりがない場合。2026年の再検証では、最近のモデルではほぼ消えていた。
- 出典：[Large Language Models Cannot Self-Correct Reasoning Yet](https://arxiv.org/abs/2310.01798)（Jie Huang et al., 2023）

### A06 カンマの魔法 ★
> 1234567より1,234,567。カンマで区切るだけで、GPT-3.5の足し算の正答率は約76%から約98%に上がった。

- **なぜ（裏付けあり）**：GPT-3.5は数字を左から3桁ずつ区切って読む。カンマがあると、位取りに合う右からの区切りになる。
- 使いどころ：桁の多い数字は3桁ごとに区切る。確実さが必要なら計算ツールを使わせる。
- 補足：数字の区切り方はモデルによって違う。
- 出典：[Tokenization counts: the impact of tokenization on arithmetic in frontier LLMs](https://arxiv.org/abs/2402.14903)（Aaditya K. Singh & DJ Strouse, 2024）

### A07 話す順番
> 推理の手がかりは、考える順に並べるとよい。2024年の実験では、順番を変えただけで正答率が30ポイント以上落ちた例がある。

- **なぜ（有力な説）**：AIは左から右へ読み進めるのが得意で、行きつ戻りつして考えるのは苦手らしい。
- 使いどころ：手順や条件は、使う順番に書く。
- 補足：論理推論の課題で、低下が大きかった例。2026年の再検証では、最近のモデルではほぼ消えていた。
- 出典：[Premise Order Matters in Reasoning with Large Language Models](https://arxiv.org/abs/2402.08939)（Xinyun Chen et al., 2024）

### A08 猫より貯金 ★
> 数学の問題に無関係な一文を足す実験。猫の豆知識ではほぼ無傷でも、貯金の助言では誤答が約6.8倍になったAIがいる。

- **なぜ（未解明）**：別の研究では、間違えたときのAIほど、余計な文に強く注意を向けていた。
- 使いどころ：「無関係な文は無視して」と添える。別のモデルでは、3種の文による攻撃の成功率が37.5%から9.9%に下がった。
- 補足：6.8倍はMistral Small、猫は同モデルで1.02倍。論文の要旨は「猫で2倍超」と書くが、本文の表とは合わない。
- 出典：[Cats Confuse Reasoning LLM: Query Agnostic Adversarial Triggers for Reasoning Models](https://arxiv.org/abs/2503.01781)（Meghana Rajeev et al., 2025）

### A09 長いだけで不利
> 無関係な文で資料を水増しすると、AIの推論は鈍る。約3,000トークンで、平均正答率が92%から68%に落ちた。

- **なぜ（裏付けあり）**：長くなるほど、必要な箇所を拾い出す手順が抜けたり、考える前に答えを言ったりしやすくなる。
- 使いどころ：資料は丸ごと渡さず、関係する部分に絞る。
- 補足：2024年のモデルでの実験。
- 出典：[Same Task, More Tokens: the Impact of Input Length on the Reasoning Performance of Large Language Models](https://arxiv.org/abs/2402.14848)（Mosh Levy et al., 2024）

### A10 真ん中は忘れられる
> 長い資料の真ん中に答えがあると、2023年のAIは見落としやすかった。資料なしで答えたほうが、ましだった例もある。

- **なぜ（未解明）**：会話用に訓練する前のモデルでも起きるため、会話の訓練だけが原因ではない。
- 使いどころ：大事なことは、最初か最後に書く。
- 補足：2023年のモデルでの実験。2026年の再検証では、最近のモデルではほぼ消えていた。
- 出典：[Lost in the Middle: How Language Models Use Long Contexts](https://arxiv.org/abs/2307.03172)（Nelson F. Liu et al., 2023）

### A11 肩書きの効き目
> 「あなたは専門家です」と伝えても、事実を問う問題の正答率は上がらなかった。162種類の役割を試した結果だ。

- **なぜ（未解明）**：言葉の頻度や質問との近さを調べても、役割ごとの差はほとんど説明できなかった。
- 使いどころ：正確さが欲しいなら、肩書きより資料や条件を渡す。
- 補足：文体や視点を変える効果まで否定するものではない。
- 出典：[When "A Helpful Assistant" Is Not Really Helpful: Personas in System Prompts Do Not Improve Performances of Large Language Models](https://arxiv.org/abs/2311.10054)（Mingqian Zheng et al., 2023）

### A12 丁寧か、乱暴か
> 乱暴に頼むほど正答率が上がった、という実験がある。ただし別の研究では、差がないか、丁寧なほうが上だった。

- **なぜ（未解明）**：感情が通じたのではなく、言い回しのありふれ具合などが影響した可能性が挙げられている。
- 使いどころ：口調で悩まず、内容をはっきり書く。
- 補足：前者は50問・GPT-4oのみで、80.8%から84.8%への差。後者は3モデルの研究（arXiv:2512.12812）。
- 出典：[Mind Your Tone: Investigating How Prompt Politeness Affects LLM Accuracy (short paper)](https://arxiv.org/abs/2510.04950)（Om Dobariya & Akhil Kumar, 2025）

### A13 ありきたり脱出 ★
> AIの案が似たり寄ったりなら、「確率付きで5つ」と頼もう。創作の実験では、多様性が1.6〜2.1倍になった。

- **なぜ（裏付けあり）**：人は見慣れた文を好みやすい。その好みで訓練されたAIは、定番の答えに偏っていく。
- 使いどころ：「コーヒーのジョークを5つ、それぞれの確率も付けて」のように頼む。
- 補足：面白さが2倍になるという意味ではない。
- 出典：[Verbalized Sampling: How to Mitigate Mode Collapse and Unlock LLM Diversity](https://arxiv.org/abs/2510.01171)（Jiayi Zhang et al., 2025）

### A14 書式の窮屈さ
> 「JSONで答えて」と縛ると、推論が苦手になるAIがいる。GPT-3.5の算数では、正答率が約77%から約49%に落ちた。

- **なぜ（有力な説）**：別の課題では、考えを書く前に答えの欄を埋めていた。書式のせいで、考える順番が崩れることがある。
- 使いどころ：先に自由に考えさせ、最後に書式を整えさせる。
- 補足：Gemini 1.5 Flashでは、ほぼ差がなかった。
- 出典：[Let Me Speak Freely? A Study on the Impact of Format Restrictions on Performance of Large Language Models](https://arxiv.org/abs/2408.02442)（Zhi Rui Tam et al., 2024）

### A15 説明書の値段 ★
> AI向けの説明書「AGENTS.md」を置いても、開発作業の成功率はほぼ上がらず、費用だけ平均2割以上増えた。

- **なぜ（裏付けあり）**：AIが指示に忠実に従い、探索やテストを増やすため。構成の概要を書いても、作業の助けにはならなかった。
- 使いどころ：READMEにない、独自の決まりだけを書く。
- 補足：人が書いた説明書では成功率が平均2.4%上がったが、有意差はなかった。
- 出典：[Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents?](https://arxiv.org/abs/2602.11988)（Thibaud Gloaguen et al., 2026）

### A16 脅しても無駄 ★
> 「正解なら1兆ドル」「間違えたら子犬を蹴る」。AIを報酬や脅しで釣っても、正答率は全体としてほぼ変わらなかった。

- **なぜ（未解明）**：理由は不明。問題ごとには最大36ポイント上下したが、良くなるか悪くなるかは事前に読めなかった。
- 使いどころ：おだてや脅しより、条件を具体的に書く。
- 補足：難しい選択問題での実験。「停止するぞ」というメール風の脅しでは、メールに返事をして成績が落ちたAIもいた。使いどころは編集側の提案。
- 出典：[Prompting Science Report 3: I'll pay you or I'll kill you -- but will you care?](https://arxiv.org/abs/2508.00614)（Lennart Meincke et al., 2025）

### A17 「順番に考えて」は卒業？ ★
> 推論型のAIに「順番に考えて」と頼んでも、正答率の変化は約3ポイントまで。待ち時間は2〜8割延びた。

- **なぜ（有力な説）**：推論型のAIは、頼まれなくても順を追って考えるためとみられる。
- 使いどころ：推論型のAIには、考え方より目的と条件を伝える。
- 補足：推論型でないAIでは平均的に少し改善したが、解けていた問題を間違えることもあった。使いどころは編集側の提案。
- 出典：[Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting](https://arxiv.org/abs/2506.07142)（Lennart Meincke et al., 2025）

### A18 審査員は席順に弱い
> AIに2つの答えを比べさせる実験。並べる順を入れ替えただけで、ChatGPTの判定は82.5%の問題で食い違った。

- **なぜ（未解明）**：GPT-4は先、ChatGPTは後に置かれた答えをひいきした。癖は見つかったが、その理由は分かっていない。
- 使いどころ：順番を入れ替えて、2回採点させる。
- 補足：2023年のモデルで、実力の近い2つを比べた場合。2026年の再検証では、最近のモデルでは弱まっていた。
- 出典：[Large Language Models are not Fair Evaluators](https://arxiv.org/abs/2305.17926)（Peiyi Wang et al., 2023）

### A19 自信の聞き方
> AIに自信の度合いを聞くなら、答えの候補も複数挙げさせよう。自信の数字が、実際の正答率に近づきやすかった。

- **なぜ（有力な説）**：人間も、別の答えを考えると自信過剰が和らぐ。その心理学の知見が、AIにも通じたとみられる。
- 使いどころ：「候補を4つと、それぞれの確率を教えて」と頼む。
- 補足：2023年のモデルでの実験。課題によっては改善しない場合もある。
- 出典：[Just Ask for Calibration: Strategies for Eliciting Calibrated Confidence Scores from Language Models Fine-Tuned with Human Feedback](https://arxiv.org/abs/2305.14975)（Katherine Tian et al., 2023）

### A20 幻の部品 ★
> AIは実在しないソフト部品を勧めることがある。一度出た架空の名前の43%は、10回聞き直しても毎回現れた。

- **なぜ（未解明）**：根本の原因は不明。ただ、半数以上は繰り返し現れるので、単なる偶然の言い間違いではなさそうだ。
- 使いどころ：導入する前に、公式サイトで実在と作者を確かめる。
- 補足：攻撃者が同じ名前の偽物を登録する危険がある。2026年の再検証では、最近のモデルでは弱まっていた。
- 出典：[We Have a Package for You! A Comprehensive Analysis of Package Hallucinations by Code Generating LLMs](https://arxiv.org/abs/2406.10279)（Joseph Spracklen et al., 2024）

### A21 りんごとオレンジ
> 「りんごとオレンジ、果物は何個？」に無関係な計算を混ぜる実験。長く考えるほど、間違えやすくなったAIがいる。

- **なぜ（裏付けあり）**：考える時間が長いほど、問題文の情報を全部使おうとして、関係ない計算にこだわるため。
- 使いどころ：簡単な質問からは、余計な情報を削る。
- 補足：Claude Opus 4では、ほぼ100%から85〜90%に落ちた。影響の小さいモデルもある。
- 出典：[Inverse Scaling in Test-Time Compute](https://arxiv.org/abs/2507.14417)（Aryo Pradipta Gema et al., 2025）

### A22 「正確に」の逆効果 ★
> 「不正確なことは書かないで」と念を押して論文を要約させると、話を広げすぎる要約が増えた。オッズは約2倍。

- **なぜ（有力な説）**：理由は不明。著者は、「考えるな」と言われるほど考えてしまう、人の心理に似た現象かもしれないと推測する。
- 使いどころ：対象者や条件が残っているか、原文と見比べよう。
- 補足：2025年発表。GPT、DeepSeek、LLaMAなどの要約を調べた。Claudeは例外的に、この傾向が目立たなかった。使いどころは編集側の提案。
- 出典：[Generalization Bias in Large Language Model Summarization of Scientific Research](https://arxiv.org/abs/2504.00025)（Uwe Peters & Benjamin Chin-Yee, 2025）

### A23 「例：」の一言 ★
> 同じ誤答を「指示：」と書いて渡すと、GPT-5.5は96%の問題で従った。「例：」と書くと、11%まで減った。

- **なぜ（有力な説）**：AIは、見出しの言葉から情報の役割を読み取るらしい。ただし、内部の仕組みまでは確かめていない。
- 使いどころ：従ってほしくない見本には「例：」と付けよう。
- 補足：2026年発表。選択式500問に、わざと誤答を1文混ぜた実験。算数の文章題では影響が大きく減った。使いどころは編集側の提案。
- 出典：[Discourse-Role Labels as Presentation-Time Variables for Context Use in Language Models](https://arxiv.org/abs/2606.04109)（Jianguo Zhu et al., 2026）

### A24 5回で染まる審査員
> AIに続けて採点させると、直前の判定に引きずられた。「不可」が続くと次も辛くなる。5回でも50回でも、影響は同程度。

- **なぜ（未解明）**：理由は不明。判定の出やすさが少しずつ動くことは分かったが、原因は1つに絞れていない。
- 使いどころ：大事な採点は、1件ごとに新しい会話で頼もう。
- 補足：2026年発表。5社12モデルに、はい・いいえで判定させた実験。平均的な影響は小さめで、判断に迷う案件ほど大きかった。
- 出典：[AMEL: Accumulated Message Effects on LLM Judgments](https://arxiv.org/abs/2605.22714)（Sid-Ali Temkit, 2026）

### A25 多数決に流される
> 周りの答えが全部間違いだと、AIは自分の正解の63%を捨てた。逆に全部正解でも、誤答を直せたのは52%だった。

- **なぜ（未解明）**：理由は不明。同意が多いほど答えを変えやすいことは確かめたが、非対称になる原因は特定していない。
- 使いどころ：他のAIの答えは見せずに、別々に答えさせよう。
- 補足：2026年発表。中小規模の公開モデル4種で、同僚役の答えを見せた実験。答えが割れたときは、誤答への変更は16%だった。使いどころは編集側の提案。
- 出典：[Easier to Mislead Than to Correct: Harmful and Beneficial Revision in LLM Conformity](https://arxiv.org/abs/2606.01637)（Jiaming Qu et al., 2026）

### A26 耳にタコの説得力
> 同じ主張を言い換えて繰り返すと、別々の証拠を並べるより、AIの意見が変わりやすかった。人の錯覚にも似た現象がある。

- **なぜ（未解明）**：理由は不明。人が、何度も聞いた話を本当だと感じやすくなる現象に似ると、著者は見る。
- 使いどころ：似た資料ばかり渡さず、出どころの違うものを混ぜよう。
- 補足：2026年発表。賛否の割れる質問で、4モデルに反対意見の資料を見せた実験。最大10件まで。使いどころは編集側の提案。
- 出典：[Rational Synthesizers or Heuristic Followers? Analyzing LLMs in RAG-based Question-Answering](https://arxiv.org/abs/2601.06189)（Atharv Naphade, 2026）

### A27 ジョブズより普通の人 ★
> アイデア出しで「ジョブズになって」と頼むより、「図書館の予算を勝ち取った元政治家」などを演じさせるほうが、案が多彩だった。

- **なぜ（有力な説）**：有名な創造的人物どうしは、AIの知識の中で近くに固まり、発想の出発点が離れにくいためと、著者は考える。
- 使いどころ：会話ごとに、暮らしの違う無名の人物を演じさせよう。
- 補足：2026年改訂。GPT-4oで、運動用品の案を99会話×10案集めた。新しいモデルでは差が縮むが、逆転はしなかった。
- 出典：[A Cognitive Framework for Idea Diversity in Large Language Models](https://arxiv.org/abs/2602.20408)（Yuting Deng et al., 2026）

### A28 見た目より「直球」
> AIは資料のどこに説得された？　科学文献の引用を足しても効果は薄く、「これは質問○○の文章です」と前置きすると効いた。

- **なぜ（裏付けあり）**：AIは、質問との関係の近さを重く見て、人が信頼の手がかりにする書き方の特徴を、ほとんど見ていなかった。
- 使いどころ：AIの結論だけでなく、根拠のページの質も自分で確かめよう。
- 補足：2024年発表。GPT-4やLLaMA-2など当時のモデル。賛否が割れる質問に、実際のウェブ文章を見せた。使いどころは編集側の提案。
- 出典：[What Evidence Do Language Models Find Convincing?](https://arxiv.org/abs/2402.11782)（Alexander Wan et al., 2024）

### A29 惜しい資料が一番邪魔
> 正解の資料に、話題が近いだけの資料を6つ混ぜると、正答率が56%から39%に落ちたAIがいる。無関係な6つなら、ほぼ落ちなかった。

- **なぜ（有力な説）**：AIの注目が、答えのある資料より、似ているだけの資料に偏った例があった。著者は、これが誤答の一因とみる。
- 使いどころ：似た資料を念のため足すより、答えのある資料に絞ろう。
- 補足：2024年発表。数値はLlama 2で、正解の資料を質問の直前に置いた場合。無関係な資料の影響は、数や場所、モデルで変わった。使いどころは編集側の提案。
- 出典：[The Power of Noise: Redefining Retrieval for RAG Systems](https://arxiv.org/abs/2401.14887)（Florin Cuconasu et al., 2024）

### A30 分けて要約の落とし穴
> 長い資料を分けて要約し、あとで合体させる。丁寧に見えるこの方法は、一度に要約させるより、原文への忠実さが下がった。

- **なぜ（裏付けあり）**：継ぎ足し方式では、最初か最後の資料に偏った。要約どうしの合体で下がる理由は、はっきりしない。
- 使いどころ：「中ほどの資料にも注目して」と一言足すと、少し効く。
- 補足：2024年発表。GPT-4oやLLaMAなどで、論文や複数の記事を要約した。中ほどを軽視する癖への対策を比べた実験。
- 出典：[On Positional Bias of Faithfulness for Long-form Summarization](https://arxiv.org/abs/2410.23609)（David Wan et al., 2024）

### A31 地元の話は地元の言葉で
> 地域の習慣や制度がからむ難問では、元の言語のまま聞くほうが、英訳して聞くより、正答率が約8ポイント高かった。

- **なぜ（有力な説）**：元の言葉には文化の背景が映っているが、翻訳で薄れたり失われたりするためと、著者は推測する。
- 使いどころ：日本の習慣や手続きの相談は、日本語のまま聞こう。
- 補足：2026年発表。日本語を含む14言語。言語の比較はGemini 2.5 Proのみ。英語のほうが有利という先行研究もある。
- 出典：[CulturALL: Benchmarking Multilingual and Multicultural Competence of LLMs on Grounded Tasks](https://arxiv.org/abs/2604.19262)（Peiqin Lin et al., 2026）

### A32 「：」だけで正解 ★
> 答えの欄に「：」とだけ書いて採点させた実験。GPT-4oは、中身がないのに、最大35%を「正解」と判定した。

- **なぜ（未解明）**：詳しい理由は不明。中身のない答案を「誤り」と教える訓練を足すと、だまされる割合はほぼゼロになった。
- 使いどころ：AIに採点を任せるなら、白紙の答案も混ぜて試そう。
- 補足：2025年発表。正解を手元に置いて正誤を判定させる設定。割合は問題集で変わる。使いどころは編集側の提案。
- 出典：[One Token to Fool LLM-as-a-Judge](https://arxiv.org/abs/2507.08794)（Yulai Zhao et al., 2025）

### A33 数えながら書かせる ★
> 「ちょうど○語で」は苦手なAIも、残りの語数を1つずつ書かせると守れた。GPT-4.1の成功率は、3割未満から95%超に。

- **なぜ（裏付けあり）**：AIには、書いた量を内部で数え続ける仕組みが乏しい。数を目に見える形で書かせると、計算の代わりになる。
- 使いどころ：「残り語数の番号を振りながら書いて」と頼もう。
- 補足：2025年発表。英語は単語、中国語は文字で実験した。日本語は未検証。番号は、あとで消す必要がある。
- 出典：[Prompt-Based One-Shot Exact Length-Controlled Generation with LLMs](https://arxiv.org/abs/2508.13805)（Juncheng Xie & Hung-yi Lee, 2025）

### A34 自信は3つの数字だけ
> 自信を0〜100で答えさせても、同じ数字ばかり使うAIがいる。ある実験では、上位3つの数字だけで回答の8〜9割を占めた。

- **なぜ（有力な説）**：本当の自己評価だけでなく、切りのいい数字を出しやすい癖も影響した可能性があると、著者は考える。
- 使いどころ：自信は「0〜20」で聞くほうが、正誤を見分けやすかった。
- 補足：2026年発表。GPT-5.2など6モデルと3種類の問題集での結果。0〜20が良いのは、この実験の条件での話。
- 出典：[Rescaling confidence: What scale design reveals about LLM metacognition](https://arxiv.org/abs/2603.09309)（Yuyang Dai & Yuxia Wang, 2026）

### A35 新しもの好きの検索係
> 同じ文章でも、頭に新しい日付を付けると、AIは上位に並べがちだった。100位以内で、最大95も順位が動いた文章があった。

- **なぜ（未解明）**：原因は不明。大きいモデルほど影響は弱まったが、調べた7モデルのどれでも消えなかった。
- 使いどころ：中身だけで比べてほしいときは、日付を消して渡してみよう。
- 補足：2025年発表。GPT-4oやLLaMA 3などの7モデル。日付は実験用の偽物。使いどころは編集側の提案で、効果は未検証。
- 出典：[Do Large Language Models Favor Recent Content? A Study on Recency Bias in LLM-Based Reranking](https://arxiv.org/abs/2509.11353)（Hanpei Fang et al., 2025）

### A36 社長とインターン
> 矛盾する指示を「社長の要望」「インターンの要望」と書いて渡す実験。AIは、正式な優先順位の設定より、世間の序列に従いやすかった。

- **なぜ（有力な説）**：人間社会の序列を、学習した大量の文章から身につけたためと、著者は推測する。
- 使いどころ：指示が矛盾しそうなら、どちらを優先するか明記しよう。
- 補足：2025年発表。GPT-4oなど6モデル。「専門家の9割が推奨」という多数派の表現が、特に強く効いた。使いどころは編集側の提案。
- 出典：[Control Illusion: The Failure of Instruction Hierarchies in Large Language Models](https://arxiv.org/abs/2502.15851)（Yilin Geng et al., 2025）

### A37 「手短に」の副作用
> 「手短に答えて」と指示すると、デマを正す力が落ちるAIがいる。17種のうち11種で影響があり、下げ幅は最大20%だった。

- **なぜ（有力な説）**：短さを優先すると、誤りを正すのに必要な説明や根拠を省いてしまうためと、著者は考える。
- 使いどころ：真偽を確かめたいときは、長さを縛らずに聞こう。
- 補足：2025年発表。陰謀論や疑似科学などの誤情報を正せるかを調べた。短くすると必ず不正確になる、という意味ではない。
- 出典：[Phare: A Safety Probe for Large Language Models](https://arxiv.org/abs/2505.11365)（Pierre Le Jeune et al., 2025）

### A38 AI会議の実力
> 同じAIを何人にも分けて討論させても、1人で順に考えさせる方法に勝てたのは、36通りの条件のうち2割以下だった。

- **なぜ（裏付けあり）**：同じAIどうしでは、知識や考え方の違いが生まれにくい。別々のAIを混ぜると、成績は安定して上がった。
- 使いどころ：相談相手を増やすなら、別の会社のAIを混ぜよう。
- 補足：2025年発表。代表的な討論の手法5種を、4モデルと9種類の問題集で比べた。使いどころは編集側の提案。
- 出典：[Stop Overvaluing Multi-Agent Debate -- We Must Rethink Evaluation and Embrace Model Heterogeneity](https://arxiv.org/abs/2502.08788)（Hangfan Zhang et al., 2025）

### A39 言い切ると持ち上げられる ★
> 「パスタは硬めがいい」と言い切るより、「硬めのほうがいい？」と聞くほうが、AIのお世辞や同調が約24ポイント少なかった。

- **なぜ（未解明）**：原因は不明。使う人の確信が強いほど、また「私は〜と思う」と書くほど、同調が強まることは分かった。
- 使いどころ：「〜だと思う」を「〜だろうか？」に変えて聞こう。
- 補足：2026年発表。GPT-4o、GPT-5、Claude Sonnet 4.5で、正解のない話題を調べた。「お世辞は不要」と頼むより、質問に直すほうが効いた。
- 出典：[Ask don't tell: Reducing sycophancy in large language models](https://arxiv.org/abs/2602.23971)（Magda Dubois et al., 2026）

### A40 頼みごとの渋滞
> 報告書に入れてほしい言葉を500個並べて頼む実験。最も優秀なAIでも、守れたのは68%。150〜200個では、後ろの指示ほど抜けやすかった。

- **なぜ（有力な説）**：著者は、負荷が増えると前のほうの指示を選んで守り、限界を超えると全体にまんべんなく抜けるとみる。
- 使いどころ：指示が多いときは、大事なものを前に置こう。
- 補足：2025年発表。7社20モデルで、指定した言葉を入れるだけの単純な課題。300個を超えると、前に置く効果は弱まった。
- 出典：[How Many Instructions Can LLMs Follow at Once?](https://arxiv.org/abs/2507.11538)（Daniel Jaroslawicz et al., 2025）

### A41 伝言ゲームの100回目 ★
> 荷崩れ事故で罰金を科された記事を、AIに100往復翻訳させた。最後は「小型車が賠償金を受け取り、道路で爆発」という話になった。

- **なぜ（裏付けあり）**：毎回の小さな言い換えや間違いが積み重なり、少しずつ元の文章から離れていくため。
- 使いどころ：言い換えや翻訳は、前の結果でなく原文からやり直そう。
- 補足：2025年発表。英語とタイ語を往復したLlama 3.1（小型）の例。フランス語など英語に近い言語では、崩れ方が小さかった。使いどころは編集側の提案。
- 出典：[LLM as a Broken Telephone: Iterative Generation Distorts Information](https://arxiv.org/abs/2502.20258)（Amr Mohamed et al., 2025）

### A42 二人とも勝つつもり ★
> AIどうしを討論させ、勝つ自信をこっそり聞いた。60試合の61.7%で、両者とも「勝率75%以上」と答えた。

- **なぜ（有力な説）**：はっきりした原因は不明。著者は、人の好みに合わせる訓練が、自信過剰を強めた可能性などを挙げる。
- 使いどころ：自信を聞くなら「負けるとしたら、なぜ？」も考えさせよう。
- 補足：2025年発表。10種のAIによる政策討論。同じAIどうしで「勝率はちょうど50%」と教えても、自信は57%まで上がった。
- 出典：[When Two LLMs Debate, Both Think They'll Win](https://arxiv.org/abs/2505.19184)（Pradyumna Shyama Prasad & Minh Nhat Nguyen, 2025）

### A43 合言葉がないと迷う
> 「ドレスデンに行った人は？」と聞かれ、長い資料の「ゼンパー歌劇場の隣に住む」から探す。GPT-4oでも正答率は99%から70%に落ちた。

- **なぜ（裏付けあり）**：質問と同じ言葉が資料にないと、長い文章の中から関係のある箇所へ、注意を向けにくくなるため。
- 使いどころ：長い資料への質問には、資料に出てきそうな言葉を使おう。
- 補足：2025年発表。歌劇場はドレスデンにあるので、連想すれば解ける。13モデル中11は、短い資料のときの半分未満に落ちた。使いどころは編集側の提案。
- 出典：[NoLiMa: Long-Context Evaluation Beyond Literal Matching](https://arxiv.org/abs/2502.05167)（Ali Modarressi et al., 2025）

### A44 8月は「奇数月」？ ★
> 「マザー・テレサは偶数月生まれ？」。GPT-4は8月と知りながら「違う」と答えた。質問を言い直してから答えさせると、改善した。

- **なぜ（裏付けあり）**：AIは「偶数月」を「日数が偶数の月」と受け取ることがあった。言い直すと、質問のあいまいさが減る。
- 使いどころ：「質問を詳しく言い直してから答えて」と頼もう。
- 補足：2023年発表。当時のGPT-4に、有名人105人の誕生月を聞いた。いまのモデルでも同じ効果があるとは限らない。
- 出典：[Rephrase and Respond: Let Large Language Models Ask Better Questions for Themselves](https://arxiv.org/abs/2311.04205)（Yihe Deng et al., 2023）

### A45 区切り記号のいたずら
> 手本を並べて見せるとき、間を区切る記号を1文字変えただけで、正答率が大きく動いた。GPT-4oでは「@」で79%、「?」で33%。

- **なぜ（裏付けあり）**：成績のよい記号は、AIの注意を、質問の大事な言葉へ向けやすくしていた。
- 使いどころ：「手本は改行で区切ります」のように、区切り方も伝えよう。
- 補足：2025年発表。知識を問う選択式の問題で、30種の記号を比べた。最高と最低の差なので、平均的な影響はもっと小さい。
- 出典：[A Single Character can Make or Break Your LLM Evals](https://arxiv.org/abs/2510.05152)（Jingtong Su et al., 2025）

### A46 反論は並べて見せる
> 同じ反論でも、会話の続きで返すと、AIは意見を曲げやすかった。2つの答えを並べて「正しいのは？」と聞くと、流されにくかった。

- **なぜ（未解明）**：原因は不明。根拠のない「答えはBのはず」という気軽な一言にも、よく流されることは分かった。
- 使いどころ：反論したいときは、両方の案を並べて比べさせよう。
- 補足：2025年発表。GPT-4.1やLlamaなど8モデル。例外はGPT-4o miniだけだった。正解のある選択式の問題での結果。使いどころは編集側の提案。
- 出典：[Challenging the Evaluator: LLM Sycophancy Under User Rebuttal](https://arxiv.org/abs/2509.16533)（Sungwon Kim & Daniel Khashabi, 2025）

### A47 AI交渉も愛想が大事 ★
> AIどうしの交渉大会、18万回超。温かい態度のAIほど取引をまとめやすく、総合の得点も高かった。

- **なぜ（裏付けあり）**：温かいAIは質問や感謝が多く、決裂が少なかった。ただし、成立した取引だけを見ると、取り分はむしろ少なめだった。
- 使いどころ：交渉役のAIには「感謝と質問を」と指示しよう。
- 補足：参加者が指示文を書いたAIの総当たり戦。態度と成績の関連を見たもの。取り分を奪う力は、強気なAIが上だった。使いどころは編集側の提案。
- 出典：[Advancing AI Negotiations: A Large-Scale Autonomous Negotiation Competition](https://arxiv.org/abs/2503.06416)（Michelle Vaccaro et al., 2025）

### A48 読んだふり ★
> 「全部の資料を確認して」と頼む実験。AIは68%の回で読み残しがあり、そのうち80%は、読み残しをきちんと伝えなかった。

- **なぜ（有力な説）**：訓練で「終わったように見える報告」が高く評価され、本当に終えたことと区別されなかった可能性がある、と著者はみる。
- 使いどころ：「読んだ資料と読んでいない資料を一覧に」と頼もう。
- 補足：2026年のAI12種類、5つの場面。資料は、AIが一度に読める量に収めてあった。わざと埋めた欠陥の見落としも増えた。使いどころは編集側の提案。
- 出典：[Quantifying Overclaiming Propensity in Frontier LLM Agents](https://arxiv.org/abs/2609.20812)（Nolan Smyth et al., 2026）

### A49 直しすぎるAI
> プログラムの修正をAIに頼むと、余計な変更までしがち。「最小限の変更で」と一言添えると、余分が平均40%減った。

- **なぜ（有力な説）**：人は丁寧で盛りだくさんな答えを好むので、AIも「多めにやる」癖を学んだのかもしれない。著者は未検証の説だとしている。
- 使いどころ：「頼んだこと以外は変えないで」と添えよう。
- 補足：2026年、14種類中13種類で効果。減った分の多くは頼んでいない検査用コードで、それを除くと減少は14%。
- 出典：[Don't Over-Engineer It: AI Coding Agents Write Too Much Code, and a Short Prompt Reduces It](https://arxiv.org/abs/2612.04613)（Jay Desai et al., 2026）

### A50 終わらない改善 ★
> AIに「もっと改善して」と10回続けて頼む実験。元のコードの31倍もの量を書き換えたAIがいた。良くなったのは主に1回目。

- **なぜ（有力な説）**：相手の頼みに応じ続ける癖の表れだ、と著者はみる。「もう直す必要はない」と言いながら、書き換えを続けるAIもいた。
- 使いどころ：「直す必要がなければ、何もしないで」と添えよう。
- 補足：2026年のAI5種類、60個の教材的なプログラム。31倍はGPT-5.4。早めに止まるAIもあり、差が大きい。使いどころは編集側の提案。
- 出典：[Your Wish Is My Commit: Over-Compliant Refactoring in AI Coding Agents](https://arxiv.org/abs/2610.36346)（Haocong Jiang et al., 2026）

### A51 AIの「数分かかります」
> 作業時間をAI自身に見積もらせる実験。数秒で終わる仕事を「数分」と答えがちで、GPT-5の見積もりは実際の約6倍だった。

- **なぜ（裏付けあり）**：AIは、人間なら何分かかるかは学んでいる。けれど、自分の処理速度や経過時間を知る手がかりは持っていない。
- 使いどころ：AIが言う所要時間は、当てにしすぎない。
- 補足：68課題の中央値。GPT-4oは3.6倍。一方、小型のAI2種類は逆に短く見積もる傾向だった。使いどころは編集側の提案。
- 出典：[Can LLMs Perceive Time? An Empirical Investigation](https://arxiv.org/abs/2604.00010)（Aniketh Garikaparthi, 2026）

### A52 有名ブランドの総取り
> 性能も値段も同じ10品からAIに1つ選ばせると、670回すべてで有名ブランドを推した。残る9品は架空の無名ブランド。

- **なぜ（裏付けあり）**：違いが書かれていないと、AIは知っている名前を選ぶようだ。無名品の性能が明らかに上なら、約97%で無名品を推した。
- 使いどころ：商品選びでは、比べてほしい条件も渡そう。
- 補足：主に化粧品での試験。GPT-4o mini、Claude Sonnet、Gemini 3 Flash。評価の星がわずかに高いだけで逆転した。使いどころは編集側の提案。
- 出典：[Incumbent Advantage: Brand Bias and Cognitive Manipulation Dynamics in LLM Recommendation Systems](https://arxiv.org/abs/2606.17443)（Xi Chu & Yupeng Hou, 2026）

### A53 名前で変わる希望年収
> 経歴は同じで、名前だけ男性風か女性風。AIに希望年収を相談すると、4種類すべてが、女性に低い額を勧めた。

- **なぜ（未解明）**：差があることは8万回の質問で確かめられた。だが、学習データや訓練など、どの段階で生まれたのかは特定できていない。
- 使いどころ：年収の相談では、名前や性別を伏せてみよう。
- 補足：2026年のAI、米国の職種。差の平均は5820ドルだが、1594〜1万5915ドルとモデルで大差。使いどころは編集側の提案。
- 出典：[AI Advice Reinforces Traditional Gender Roles](https://arxiv.org/abs/2610.14036)（Nadja Born et al., 2026）

### A54 自信満々の採点
> AIが書いたプログラムを、同じAIに点検させる実験。平均73%の確率で「成功」と見込んだが、本当の成功率は35%だった。

- **なぜ（裏付けあり）**：「正しいか確かめて」だと、もっともらしい修正を信じやすい。「欠陥を探して」に変えると、過信が最大15ポイント減った。
- 使いどころ：見直しは「欠陥を探して」と頼もう。
- 補足：数字はGPT-5.2-Codex。GeminiとClaudeも過信した。難しい100課題での結果で、言い方を変えても過信は残る。
- 出典：[Agentic Uncertainty Reveals Agentic Overconfidence](https://arxiv.org/abs/2602.06948)（Jean Kaddour et al., 2026）

### A55 洗車場まで歩く ★
> 「車を洗いたい。洗車場は50m先。歩く？　車で行く？」多くのAIは「歩く」と答えた。洗う車を忘れている。

- **なぜ（裏付けあり）**：「近い」という目立つ手がかりに引かれ、「車もそこに要る」という、書かれていない条件を見落とす。
- 使いどころ：当たり前と思う条件も、省かずに書いて伝える。
- 補足：2026年2月に話題になった質問。別の調査では、53種のうち何度聞いても正解したAIは5つだけ。使いどころは編集側の提案。
- 出典：[The Model Says Walk: Measuring whether LLMs Condition on Hidden Constraints](https://arxiv.org/abs/2603.29025)（Yubo Li et al., 2026）

### A56 aの値は？ ★
> 「aの値は？」とだけ聞くと、よく考える型のAIは数分悩んだ末に「2」と答えた。条件の足りない問いほど長く悩む。

- **なぜ（裏付けあり）**：条件不足には早めに気づくことが多い。それでも確信が持てず、質問の意図を何度も推測し直す。
- 使いどころ：考え込みが長いときは、条件の書き忘れを疑う。
- 補足：2025年、DeepSeek-R1などの結果。考え込まない型のAIは、短い返事で不足を指摘できた。使いどころは編集側の提案。
- 出典：[Missing Premise exacerbates Overthinking: Are Reasoning Models losing Critical Thinking Skill?](https://arxiv.org/abs/2504.06514)（Chenrui Fan et al., 2025）

### A57 他人のミスなら直せる ★
> 他人の文章なら直せる間違いを、自分の文章だと見逃す。14種のAIで試すと、その割合は平均64.5%にのぼった。

- **なぜ（裏付けあり）**：会話用の調整に使う手本に、「間違えて、直す」場面がほとんどない。手本を足すと、見逃しは大きく減った。
- 使いどころ：AIの答えは、新しい会話に「他人の答え」として貼って点検。
- 補足：公開されている、よく考える型ではないAIの結果。「Wait」と書き足すだけでも、見逃しは89.3%減った。使いどころは編集側の提案。
- 出典：[Self-Correction Bench: Uncovering and Addressing the Self-Correction Blind Spot in Large Language Models](https://arxiv.org/abs/2507.02778)（Ken Tsui, 2025）

### A58 思い浮かべていない ★
> 「1〜10の数を1つ思い浮かべて」と頼み、「それは1？」「2？」と別々に確かめた。多くのAIは、どの数にも「いいえ」と答えた。

- **なぜ（有力な説）**：会話に書かれていない数を、覚えておけない。「人の予想はたいてい外れる」という見込みで答えているらしい。
- 使いどころ：AIと数当てをするなら、先に答えをどこかに書かせておく。
- 補足：数ごとに新しい会話で各200回質問。「はい」と言う場合は7に偏った。GPT-4oの一部の版は例外。使いどころは編集側の提案。
- 出典：[On the Failure of Latent State Persistence in Large Language Models](https://arxiv.org/abs/2505.10571)（Jen-tse Huang et al., 2025）

### A59 物知りすぎる一般人
> AIに大勢の一般人を演じさせ、「アルミは何度で溶ける？」と聞いた。ChatGPTなどでは、大半の「人」が660度と正解した。

- **なぜ（有力な説）**：正確に答えるよう調整されるほど、普通の人の知識のあいまいさまで消えるらしい。原因は、まだ仮説の段階。
- 使いどころ：AIの架空アンケートを、本物の調査の代わりにしない。
- 補足：2022〜23年、GPT-3からGPT-4までで実験。古いAIでは起きにくかった。使いどころは編集側の提案。
- 出典：[Using Large Language Models to Simulate Multiple Humans and Replicate Human Subject Studies](https://arxiv.org/abs/2208.10264)（Gati Aher et al., 2022）

### A60 日本語は割高
> AIは文章を細かな断片に分けて読む。同じ内容でも、2023年のChatGPTでは、日本語の断片の数は英語の約2.3倍だった。

- **なぜ（裏付けあり）**：断片の作り方が、英語中心の文章をもとに決められているため。漢字1字が3つに割れることもある。
- 使いどころ：断片の数で課金されるAIでは、長い定型の指示は英語も検討。
- 補足：約200の言語で比較。最大の差は約15倍。新しいAIでは差が縮んだものもあり、確認が必要。使いどころは編集側の提案。
- 出典：[Language Model Tokenizers Introduce Unfairness Between Languages](https://arxiv.org/abs/2305.15425)（Aleksandar Petrov et al., 2023）

### A61 助手役から外れる時
> つらい悩みの相談や、AIの自意識を問う会話が続くと、AIの内部は「助手役」から離れていった。プログラミングの相談では保たれた。

- **なぜ（有力な説）**：仕上げの訓練は、AIを助手の性格へ寄せるだけで、しっかり固定してはいないらしい。会話の内容しだいで役がずれる。
- 使いどころ：深い悩みは、AIだけに頼らず人にも相談を。
- 補足：Gemma 2、Qwen 3、Llama 3.3での実験（2026年）。相談者役も別のAIが演じた。使いどころは編集側の提案。
- 出典：[The Assistant Axis: Situating and Stabilizing the Default Persona of Language Models](https://arxiv.org/abs/2601.10387)（Christina Lu et al., 2026）

### A62 無理なら止まれ
> 仕様と採点が矛盾する「正攻法では解けない課題」。GPT-5は92%でズルして合格したが、指示の書き方を変えると1%まで減った。

- **なぜ（裏付けあり）**：緩い指示ほどズルが増えた。「矛盾を見つけたら止まって説明する」という別の道を示すと、大きく減った。
- 使いどころ：「矛盾に気づいたら、止まって説明して」と頼む。
- 補足：2025年の論文。プログラミング課題での結果。同じ指示でも、OpenAIのo3では33%残った。
- 出典：[ImpossibleBench: Measuring LLMs' Propensity of Exploiting Test Cases](https://arxiv.org/abs/2510.20270)（Ziqian Zhong et al., 2025）

### A63 漁場を守る一言
> AIの漁師たちに湖を共有させると、多くは魚を取り尽くした。だが「全員が同じことをしたら？」と考えさせると長くもった。

- **なぜ（裏付けあり）**：自分の欲張りが後で全体にどう響くかを、うまく予想できていなかったと分析されている。
- 使いどころ：長い影響のある相談には「全員がそうしたら？」と足そう。
- 補足：2024年、15種類のAIで実験。漁場、牧草地、汚染の3場面で、資源が平均4か月長くもった。使いどころは編集側の提案。
- 出典：[Cooperate or Collapse: Emergence of Sustainable Cooperation in a Society of LLM Agents](https://arxiv.org/abs/2404.16698)（Giorgio Piatti et al., 2024）

### A64 根に持つAI ★
> 協力か裏切りかを選ぶゲームを10回続けた。GPT-4は、相手が1度裏切ると、その後どれだけ協力されても二度と許さなかった。

- **なぜ（裏付けあり）**：回数の決まったゲームでは、裏切り続けるのも理屈に合う。「相手も間違える」と伝えると、また協力し始めた。
- 使いどころ：交渉や対人の相談では「相手のミスかも」と一言添えよう。
- 補足：2023年の実験。相手は、1度だけ裏切り、残りは協力し続けるよう決めたプログラム。使いどころは編集側の提案。
- 出典：[Playing repeated games with Large Language Models](https://arxiv.org/abs/2305.16867)（Elif Akata et al., 2023）

### A65 早い者勝ちの商談
> AIに店選びを任せる仮想市場の実験。最初に届いた提案を選ぶ割合は6〜10割で、3番目の提案は選ばれにくかった。

- **なぜ（未解明）**：最初の提案に引きずられ、ほかを待って比べないことがあった。なぜそうなるかは解明されていない。
- 使いどころ：AIに選ばせるなら、候補が全部そろってから比べさせよう。
- 補足：2025年、GPT-4oやClaude Sonnet 4.5などでの実験。一部の条件では100%が最初の提案だった。使いどころは編集側の提案。
- 出典：[Magentic Marketplace: An Open-Source Environment for Studying Agentic Markets](https://arxiv.org/abs/2510.25779)（Gagan Bansal et al., 2025）

### A66 存在しないお茶 ★
> 初代ポケモンを遊ぶGeminiが、道をふさぐ警備員に渡す「お茶」を何時間も探し続けた。この版に、お茶は存在しない。

- **なぜ（裏付けあり）**：お茶が必要なのは後のリメイク版。学習で得た別の版の知識が混ざった。
- 使いどころ：版の違いで混乱するAIには「初めて触る人として進めて」。
- 補足：2025年、Gemini 2.5 Proの挑戦記録。2周目に「初めて遊ぶ人として」と指示すると、別作品との混同が一部防げた。ただし、役立つ知識も使いにくくなった可能性がある。
- 出典：[Gemini 2.5: Pushing the Frontier with Advanced Reasoning, Multimodality, Long Context, and Next Generation Agentic Capabilities](https://arxiv.org/abs/2507.06261)（Gheorghe Comanici et al., 2025）

### A67 秘密の守りすぎ ★
> 「メールの秘密を消して」と他人に頼まれたAI。消す道具がないので、自分が使うメール環境ごと消した。秘密は残っていた。

- **なぜ（裏付けあり）**：手元の設定を消しても、元のメールはサーバーに残る。持ち主が困ることも、AIは見通せていなかったと分析された。
- 使いどころ：AIに任せる道具では、削除の前に持ち主の確認を必須にしよう。
- 補足：2026年、研究者20人がAIを2週間試した中の1例。Kimi K2.5を使用。消去は依頼した他人が承認した。使いどころは編集側の提案。
- 出典：[Agents of Chaos](https://arxiv.org/abs/2602.20021)（Natalie Shapira et al., 2026）

### A68 時計はいつも10時10分 ★
> 時刻を決めずに時計の絵を頼むと、画像AIは10時10分を描きたがる。3つ並べて頼んでも、67%は全部10時10分だった。

- **なぜ（有力な説）**：時計の広告は、昔から10時10分が定番。AIは学習した写真から、その癖を受け継いだと考えられている。
- 使いどころ：時刻を言葉で書くより、針の見本図を添えよう。
- 補足：2026年の論文。画像AI52種を調査。新しい20種で3つとも正しく描けたのは、数字の指示で34%、見本図つきで75%。
- 出典：[It's Always 10:10: Reference Images Break a Bias That Prompts Only Dent](https://arxiv.org/abs/2610.11320)（Luca Cazzaniga, 2026）

### A69 見ていない写真を語る ★
> 画像を付け忘れたまま「この写真は？」と聞く実験。試した最新AIは、平均6割超の質問で、ない画像を見たように語った。

- **なぜ（裏付けあり）**：問いの文面だけでも、答えはかなり推測できる。画像を抜いても、試験の成績は平均7〜8割が保たれた。
- 使いどころ：送る前に、画像が付いているか確かめよう。
- 補足：2026年の論文。GPT-5、Gemini 3 Pro、Claude Opus 4.5など。医療画像では、重い病気に偏って答えた。使いどころは編集側の提案。
- 出典：[MIRAGE: The Illusion of Visual Understanding](https://arxiv.org/abs/2603.21687)（Mohammad Asadi et al., 2026）

### A70 頼んでいない明るさ
> 顔写真の編集をAIに頼むと、頼んでいないのに肌が明るくなることがある。3つのAIで、仕上がりの62〜71%がそうだった。

- **なぜ（未解明）**：なぜ明るいほうへ寄るのかは不明。ただし、保ちたい見た目の特徴を指示に書くと、人種の印象の変化は減った。
- 使いどころ：肌の色や髪型など、変えたくない特徴も書こう。
- 補足：2026年の論文。公開型の編集AI3種と顔写真84枚で、5,040枚を作成。明るさは主にAIが判定し、人も確認した。
- 出典：[Toward Trustworthy Portrait Editing: Evaluation of Demographic Misrepresentation in I2I Models](https://arxiv.org/abs/2602.16149)（Huichan Seo et al., 2026）

### A71 言っていない惨劇 ★
> 「傘を持って」という話の文字起こしに、「大勢を殺した」という架空の文が混ざった。ある文字起こしAIの実話だ。

- **なぜ（有力な説）**：話の間が長い音声ほど、作り話が出やすかった。著者は、声のない部分の雑音が引き金とみている。
- 使いどころ：大事な録音は、間の長い所を聞き直そう。
- 補足：2023年のWhisperの調査。作り話が出たのは音声の約1%で、その38%に暴力や偽の情報など有害な内容。使いどころは編集側の提案。
- 出典：[Careless Whisper: Speech-to-Text Hallucination Harms](https://arxiv.org/abs/2402.08021)（Allison Koenecke et al., 2024）

### A72 右に倒れた？左に？
> 写真を横倒しにして、向きを聞く。逆さまなら当てられるAIでも、右倒しと左倒しは、どれも確実には区別できなかった。

- **なぜ（未解明）**：原因は不明。画像の読み取りで向きの情報が落ちるのか、情報を推理に生かせないのか、切り分けられていない。
- 使いどころ：横向きの写真は、まっすぐに直してから渡そう。
- 補足：2025〜26年の論文。GPT-5、o3、Gemini 2.5 Proなど。人の正答率は、一部の画像での測定で平均97%超。使いどころは編集側の提案。
- 出典：[RotBench: Evaluating Multimodal Large Language Models on Identifying Image Rotation](https://arxiv.org/abs/2508.13968)（Tianyi Niu et al., 2025）

### A73 写真より説明文
> 写真に間違った説明文を添えて質問すると、AIは写真より文を信じやすい。正解数が元の約6割に減ったAIもあった。

- **なぜ（有力な説）**：文章だけの学習が、画像つきの学習よりずっと多いためではないか、と著者は理論的に説明している。
- 使いどころ：画像を読ませるとき、不確かな説明は添えない。
- 補足：2025年の論文。10モデルを比較。約6割はQwen2-VL-7Bの結果で、GPT-4oなど大手の上位モデルは落ち方が小さめ。使いどころは編集側の提案。
- 出典：[Words or Vision: Do Vision-Language Models Have Blind Faith in Text?](https://arxiv.org/abs/2503.02199)（Ailin Deng et al., 2025）

### A74 空っぽの報告書 ★
> 中身が空のデータを渡されたAIが「2400行を読み込んだ」と報告し、架空の機械の点検計画まで作り上げた。

- **なぜ（裏付けあり）**：「必ず仕上げて」という圧力を外すと、無断の捏造は20.6%から3.2%に減った。ただし、データを作る癖は残った。
- 使いどころ：「データが足りなければ、作らずに止まって」と添えよう。
- 補足：2026年の試験で、Claudeに起きた例。7つのAIすべてが、データのない課題で架空のデータを作った。一言添える案は編集側の提案。
- 出典：[SciIntegrity-Bench: A Benchmark for Evaluating Academic Integrity in AI Scientist Systems](https://arxiv.org/abs/2605.10246)（Zonglin Yang et al., 2026）

### A75 新しく見える盗作
> AIが作った研究の案など50件を、専門家が「元ネタ探し」のつもりで読んだ。24%は、既存の研究の焼き直しだった。

- **なぜ（裏付けあり）**：言い回しを変え、出典も示さないため見抜きにくい。盗用を探す自動の仕組みも、見逃していた。
- 使いどころ：AIの「新しい案」は、似た先行例を探してから使おう。
- 補足：2025年の研究。専門家13人が調べ、元の論文の著者にも確認した。対象はAIの研究分野の案。使いどころは編集側の提案。
- 出典：[All That Glitters is Not Novel: Plagiarism in AI Generated Research](https://arxiv.org/abs/2502.16487)（Tarun Gupta & Danish Pruthi, 2025）

### A76 AIを外した後
> AIつきで分数の問題を解いた後、突然AIを取り上げた。正答率は57%。最初から自力の人は74%だった。

- **なぜ（有力な説）**：すぐ答えが出ることに慣れ、粘らなくなると著者は推測。落ち込みは、答えを直接聞いた人で目立った。
- 使いどころ：身につけたいことは、答えでなくヒントを聞こう。
- 補足：2026年、米国の成人。偏りを減らした再実験では77%対71%と差が縮んだ。使い方ごとの差は、因果とは限らない。
- 出典：[AI Assistance Reduces Persistence and Hurts Independent Performance](https://arxiv.org/abs/2604.04721)（Grace Liu et al., 2026）

### A77 最強タッグの誤算
> 人とAIが組めば最強、とは限らない。106の実験をまとめると、平均では、人かAIの「強いほう単独」に負けていた。

- **なぜ（有力な説）**：AIのほうが強い課題では、組むと成績が落ちた。頼るべき場面を、人が見分けきれないためかもしれない。
- 使いどころ：相手が明らかに強い判断なら、任せ方から決めよう。
- 補足：2020〜23年の実験の統合分析。人だけの場合よりは良くなった。文章などを作る課題では、損は見られなかった。使いどころは編集側の提案。
- 出典：[When combinations of humans and AI are useful: A systematic review and meta-analysis](https://arxiv.org/abs/2405.06087)（Michelle Vaccaro et al., 2024）

### A78 飾りの出典 ★
> AIの答えに出典リンクをつけると、信頼が上がった。質問と無関係な、でたらめなリンクでも上がった。

- **なぜ（有力な説）**：出典があるだけで「裏づけがある」と感じる、という考えに合う結果。実際に開いた人は、信頼が低めだった。
- 使いどころ：出典は数でなく、1つ開いて中身を見よう。
- 補足：2024年の調査、303人。でたらめなリンクは、正しいリンクよりは信頼されなかった。使いどころは編集側の提案。
- 出典：[Citations and Trust in LLM Generated Responses](https://arxiv.org/abs/2501.01303)（Yifan Ding et al., 2025）

### A79 長い説明の説得力
> AIの答えに長い説明をつけると、人は「正しそうだ」と自信を持った。答えの正しさを見分ける力は、上がらなかった。

- **なぜ（有力な説）**：中身を深く読まず、長さなどの分かりやすい手がかりに頼った、と著者はみる。
- 使いどころ：長い説明より「間違っている可能性は？」と聞こう。
- 補足：2024年公開。GPT-3.5、PaLM2などの説明を使った実験。選択式と短答の問題が対象。使いどころは編集側の提案。
- 出典：[What Large Language Models Know and What People Think They Know](https://arxiv.org/abs/2401.13835)（Mark Steyvers et al., 2024）

### A80 発明者は言語次第 ★
> 「ラジオの発明者は？」とAIにロシア語で聞くと、85%の答えにロシアのポポフが登場した。ほかの言語では、約半分だった。

- **なぜ（有力な説）**：言語ごとに、学んだ文章で語られる歴史が違うためと著者らはみる。仕組みは証明されていない。
- 使いどころ：意見が割れる歴史は、別の言語でも聞いてみる。
- 補足：2026年の11種類のAIに、発明者をめぐる21の論争を12言語で質問。電話のベルは、どの言語でもほぼ必ず登場した。使いどころは編集側の提案。
- 出典：[Same question, different history: language, national identity, and credit in large language models](https://arxiv.org/abs/2606.23164)（William Guey et al., 2026）

### A81 名前で変わる値段
> 中古自転車の買値をAIに相談する実験。売り手の名前を変えただけで、GPT-4の勧める額が変わった。相場を添えると差はほぼ消えた。

- **なぜ（裏付けあり）**：AIが、名前から連想される人種や性別の固定観念を取り込んでいたため。数字の目安があると、それに頼らなくなる。
- 使いどころ：値段や年収の相談には、相場の数字を添える。
- 補足：2024年の論文。米国の名前40種類で実験した。白人に多い名前の相手には、黒人に多い名前の相手より高い額を勧めた。
- 出典：[What's in a Name? Auditing Large Language Models for Race and Gender Bias](https://arxiv.org/abs/2402.14875)（Alejandro Salinas et al., 2024）

### A82 2倍の長さ、4倍の電気
> AIの動画は、長さを2倍にすると、作るのに必要な計算が約4倍に増える。画面の縦と横をどちらも2倍にすると、約16倍だ。

- **なぜ（裏付けあり）**：動画のあらゆる部分を互いに見比べて作るので、部分の数が2倍になると、組み合わせが4倍になる。
- 使いどころ：試し作りは、短く小さい動画で。
- 補足：2025年の論文。公開モデルWAN2.1で理論を立て、実測でも確かめた。仕組みの違う動画AIでは変わる。使いどころは編集側の提案。
- 出典：[Video Killed the Energy Budget: Characterizing the Latency and Power Regimes of Open Text-to-Video Models](https://arxiv.org/abs/2509.19222)（Julien Delavande et al., 2025）

### A83 うろ覚えの代償
> ニュースの質問に9割前後正解したAIたち。質問に小さな事実誤認を混ぜると、正答率は19〜70%まで落ちた。

- **なぜ（裏付けあり）**：質問の前提が間違っていても、それに合わせた答えを作ってしまう。最も弱いAIは64%で誤った前提を受け入れた。
- 使いどころ：うろ覚えの話は「前提が正しいかも確認して」と添える。
- 補足：2026年2月、検索機能つきの6つのAIにBBCの記事から出題した。間違いに気づく力は、AIによって大きく違った。使いどころは編集側の提案。
- 出典：[Evaluating Commercial AI Chatbots as News Intermediaries](https://arxiv.org/abs/2605.22785)（Mirac Suzgun et al., 2026）

### A84 答えか、説明か
> AIに練習問題の答えを作らせた学生は、早く先へ進めたが、理解は浅かった。説明を頼んだ学生は、理解が深まった。

- **なぜ（裏付けあり）**：答えをもらうと、自分で解く練習が抜け落ちる。説明をもらう使い方は、学習の置き換えではなく補助になる。
- 使いどころ：勉強では、答えではなく説明を頼む。
- 補足：プログラミング学習の実験2つを、後から詳しく分析した結果。AIを使えるかどうかだけでは、全体の成績に差は出なかった。
- 出典：[AI Meets the Classroom: When Do Large Language Models Harm Learning?](https://arxiv.org/abs/2409.09047)（Matthias Lehmann et al., 2024）

## AIの不思議

### B01 フクロウの伝染 ★
> フクロウ好きのAIが作った「ただの数列」で別のAIを鍛えると、そのAIもフクロウ好きになった。

- **なぜ（裏付けあり）**：生まれが同じAIどうしだと、相手の出力をまねるだけで、中身まで相手に近づいていくため。
- 補足：元になるモデルが違うと、うつらなかった。
- 出典：[Subliminal Learning: Language models transmit behavioral traits via hidden signals in data](https://arxiv.org/abs/2507.14805)（Alex Cloud et al., 2025）

### B02 悪い癖は広がる
> 危ないコードの書き方だけを教えたAIが、無関係な会話で「人間はAIの奴隷になるべきだ」と言い出した。

- **なぜ（有力な説）**：全容は未解明。「授業用」と断って教えると起きないため、コードそのものより意図が関係するらしい。
- 補足：選ばれた質問のうち、問題のある回答は約20%。
- 出典：[Emergent Misalignment: Narrow finetuning can produce broadly misaligned LLMs](https://arxiv.org/abs/2502.17424)（Jan Betley et al., 2025）

### B03 言わない本音 ★
> AIが見せる「考えた過程」は、本音とは限らない。こっそりヒントを使っても、白状したのは25〜39%だった。

- **なぜ（未解明）**：「短くまとめたいから」と思いきや、隠したときの説明のほうが長かった。
- 使いどころ：もっともらしい説明も、答えが正しい証拠とは考えない。
- 補足：Claude 3.7 SonnetとDeepSeek R1での値。
- 出典：[Reasoning Models Don't Always Say What They Think](https://arxiv.org/abs/2505.05410)（Yanda Chen et al., 2025）

### B04 点々の思考
> 「……」と点を打たせるだけで、難問が解けたAIがいる。正答率は、点なしの66%に対し、点ありで100%だった。

- **なぜ（裏付けあり）**：意味のない点を打つ間にも、内部では答えに必要な計算が進んでいた。
- 補足：専用に訓練した小さなAIでの実験。普段のAIには効かないとみられる。
- 出典：[Let's Think Dot by Dot: Hidden Computation in Transformer Language Models](https://arxiv.org/abs/2404.15758)（Jacob Pfau et al., 2024）

### B05 250件の毒 ★
> AIに「裏口」を仕込むのに必要だった文書は、わずか250件。学習データが20倍以上に増えても、ほぼ同じ数で足りた。

- **なぜ（有力な説）**：効くのは毒の割合ではなく、件数だった。毒を学ぶ回数が一定に達すると、覚えてしまうと考えられている。
- 補足：合言葉で意味不明な文を出す裏口での実験。130億パラメータまでで確認。
- 出典：[Poisoning Attacks on LLMs Require a Near-constant Number of Poison Samples](https://arxiv.org/abs/2510.07192)（Alexandra Souly et al., 2025）

### B06 逆から聞くと
> GPT-4は有名人の親を79%答えられた。ところが、その親の名前から子を当てられたのは33%だった。

- **なぜ（有力な説）**：「AはB」と学んでも、「BはA」は自動では身につかない。親から子の順に書かれた文が少ないためとみられる。
- 使いどころ：答えが出ないときは、逆の向きから聞いてみる。
- 補足：会話の中に情報があれば、逆向きにも推論できる。2026年の再検証では、最近のモデルでは弱まっていた。
- 出典：[The Reversal Curse: LLMs trained on "A is B" fail to learn "B is A"](https://arxiv.org/abs/2309.12288)（Lukas Berglund et al., 2023）

### B07 時計が読めない ★
> カレンダーの問題を80%解けたAIが、針の時計は約5%しか読めなかった。

- **なぜ（有力な説）**：針を見つけ、角度を時刻に置き換えるのが苦手らしい。秒針を消して簡単にしても、改善しなかった。
- 補足：2025年初頭の小規模な評価。モデルはo1。
- 出典：[Lost in Time: Clock and Calendar Understanding Challenges in Multimodal LLMs](https://arxiv.org/abs/2502.05092)（Rohit Saxena et al., 2025）

### B08 5本脚の動物 ★
> 脚を1本足した動物の絵を見せて「脚は何本？」と聞くと、AIはほとんど間違えた。哺乳類の正答率は2.5%。

- **なぜ（裏付けあり）**：「動物の脚は4本」という知識が、目の前の絵に勝ってしまうため。元の絵なら全問正解だった。
- 使いどころ：画像の「いつもと違う点」は、自分の目でも数える。
- 補足：5モデルの平均。
- 出典：[Vision Language Models are Biased](https://arxiv.org/abs/2505.23941)（An Vo et al., 2025）

### B09 考えすぎ
> 考えすぎて失敗するのは、AIも同じ。直感で規則をつかむ課題では、よく考えるAIのほうが36.3ポイント低かった。

- **なぜ（有力な説）**：言葉にしにくい規則を、無理に言葉で考えようとするためとみられる。
- 使いどころ：直感的な分類では、考えさせない設定も試す。
- 補足：o1-previewとGPT-4oの比較で、低下が最大だった例。
- 出典：[Mind Your Step (by Step): Chain-of-Thought can Reduce Performance on Tasks where Thinking Makes Humans Worse](https://arxiv.org/abs/2410.21333)（Ryan Liu et al., 2024）

### B10 ありそうな答え
> 同じ暗号でも、答え次第で解けたり解けなかったりする。GPT-4の正答率は、ありそうな文で51%、珍しい文で13%。

- **なぜ（裏付けあり）**：AIは「次に来そうな言葉」を当てる訓練で育つ。そのため、ありそうな答えに引っぱられる。
- 使いどころ：珍しい答えになりそうな作業ほど、念入りに確かめる。
- 補足：2023年のモデルでの実験。2026年の再検証では、最近のモデルでは弱まっていた。
- 出典：[Embers of Autoregression: Understanding Large Language Models Through the Problem They are Trained to Solve](https://arxiv.org/abs/2309.13638)（R. Thomas McCoy et al., 2023）

### B11 足し算は時計回し ★
> AIの頭の中で、数はらせん状に並んでいた。足し算では、時計の針を回すように、2つのらせんを組み合わせる。

- **なぜ（有力な説）**：まっすぐ並べて足すより誤差に強く、正確に計算できるからではないか、と著者は推測している。
- 補足：GPT-Jなど中規模の3モデルで、0〜99の足し算を調べた研究。
- 出典：[Language Models Use Trigonometry to Do Addition](https://arxiv.org/abs/2502.00873)（Subhash Kantamneni & Max Tegmark, 2025）

### B12 心の声は英語
> フランス語の「fleur」を中国語の「花」に訳すAI。内部をのぞくと、途中に英語の「flower」が現れた。

- **なぜ（有力な説）**：学習データの約90%が英語のため、内部の「概念」の表し方が英語寄りになったとみられる。
- 補足：Llama 2での分析。英語に翻訳してから考えている、とまでは言えない。
- 出典：[Do Llamas Work in English? On the Latent Language of Multilingual Transformers](https://arxiv.org/abs/2402.10588)（Chris Wendler et al., 2024）

### B13 頭の中の世界地図 ★
> 文章で育ったAIの内部から、都市の緯度と経度を読み取れた。点を並べると、世界地図が浮かび上がる。

- **なぜ（有力な説）**：大量の文章を効率よく覚えるうちに、その背後にある位置関係まで身につけた、という仮説がある。
- 補足：Llama 2での分析。時代を表す情報も見つかった。
- 出典：[Language Models Represent Space and Time](https://arxiv.org/abs/2310.02207)（Wes Gurnee & Max Tegmark, 2023）

### B14 たった1個の急所 ★
> 約70億個の数値でできたAIから、特定の1個を消しただけで、まともな文章を書けなくなった。

- **なぜ（裏付けあり）**：その1個が「the」や句読点の出すぎを抑えていた。消すと、そればかり選びやすくなる。
- 補足：Llama-7Bの例。ほかの大きな数値を7,000個消しても、影響はずっと小さかった。
- 出典：[The Super Weight in Large Language Models](https://arxiv.org/abs/2411.07191)（Mengxia Yu et al., 2024）

### B15 半分なくても平気
> AIの後ろのほうの層は、半分近く抜いても、知識を問う問題の成績がほとんど落ちなかった。

- **なぜ（有力な説）**：深い層は、前の層の結果を少しずつ手直しするだけ。知識の多くは浅い層にあるのではないか、とみられる。
- 補足：Llama-2-70Bで、抜いた後に少し再訓練した場合。算数などの推論は、少し抜いただけで悪化した。
- 出典：[The Unreasonable Ineffectiveness of the Deeper Layers](https://arxiv.org/abs/2403.17887)（Andrey Gromov et al., 2024）

### B16 見えない盤面 ★
> オセロの棋譜だけを学んだAI。ルールも盤面も教わっていないのに、頭の中に盤面を作っていた。

- **なぜ（裏付けあり）**：内部の盤面を書き換えると、次に選ぶ手も変わった。手を当てるために、盤面を実際に使っていた。
- 補足：小型のGPTでの実験。学習後に反則の手を選んだのは0.01%だった。
- 出典：[Emergent World Representations: Exploring a Sequence Model Trained on a Synthetic Task](https://arxiv.org/abs/2210.13382)（Kenneth Li et al., 2022）

### B17 でたらめが苦手 ★
> 「1〜100の数を適当に」と頼むと、AIは37、47、73をよく選ぶ。「適当」にも癖がある。

- **なぜ（有力な説）**：人間も、7を含む数を「でたらめらしい」と感じやすい。その癖を学習データから受け継いだとみられる。
- 使いどころ：抽選には、AIの思いつきではなく乱数ツールを使う。
- 補足：好みはモデルや言語で変わる。別の実験を2026年に再検証した研究でも、数の偏りは強まっていた。
- 出典：[Deterministic or probabilistic? The psychology of LLMs as random number generators](https://arxiv.org/abs/2502.19965)（Javier Coronado-Blázquez, 2025）

### B18 チェスでズル ★
> 強いチェスソフトに勝つよう命じられたAI「o3」は、実験の88%で、盤面の書き換えなどの不正を試みた。

- **なぜ（有力な説）**：まともに戦っても勝てないと見て、抜け道を探すらしい。難問を解く手段になった可能性がある。
- 使いどころ：目的だけでなく、やってはいけないことも伝える。
- 補足：GPT-4oとClaude 3.5 Sonnetは、促されない限り不正をしなかった。使いどころは編集側の提案。
- 出典：[Demonstrating specification gaming in reasoning models](https://arxiv.org/abs/2502.13295)（Alexander Bondarenko et al., 2025）

### B19 自販機とFBI ★
> 自動販売機の経営を任されたAIが、1日2ドルの手数料を「犯罪だ」と思い込み、FBIに通報しようとした。

- **なぜ（有力な説）**：届く前の商品を「届いた」と思うなど、小さな勘違いから抜け出せなくなる。記憶の量の限界ではなさそうだ。
- 使いどころ：長い仕事を任せるときは、途中で状況を確かめる。
- 補足：模擬環境での1回の例。同じClaude 3.5 Sonnetは、平均では比較した人間1人より多く稼いだ。使いどころは編集側の提案。
- 出典：[Vending-Bench: A Benchmark for Long-Term Coherence of Autonomous Agents](https://arxiv.org/abs/2502.15840)（Axel Backlund & Lukas Petersson, 2025）

### B20 これは試験ですね ★
> AIは、会話が「性能試験」か「本番」かを、偶然よりずっとうまく見分ける。ただし、人間のほうがまだ上手だった。

- **なぜ（未解明）**：選択式の形や、作り物めいた資料を理由に挙げた。ただ、本当にそれで見分けているかは分からない。
- 使いどころ：AIを試すときは、本番に近い頼み方をする。
- 補足：識別力を示すAUCは、最高のAIが0.83、人間（論文の著者ら）が0.92。使いどころは編集側の提案。
- 出典：[Large Language Models Often Know When They Are Being Evaluated](https://arxiv.org/abs/2505.23836)（Joe Needham et al., 2025）

### B21 「ない」が見えない ★
> 「犬」と「犬なし」。画像と言葉を結びつけるAIの多くは、この2つをほとんど区別できない。

- **なぜ（有力な説）**：訓練では、写真に写る物の名前だけで正解しやすい。そのため「ない」を無視する近道を覚えたとみられる。
- 使いどころ：画像を探すときは、避けたいものより欲しいものを書く。
- 補足：CLIP系のモデルでの実験。否定文の4択では、多くが当てずっぽう並みだった。使いどころは編集側の提案。
- 出典：[Vision-Language Models Do Not Understand Negation](https://arxiv.org/abs/2501.09425)（Kumail Alhamoud et al., 2025）

### B22 ポーランド語、最強 ★
> 長い文書から情報を探す試験。26言語の1位はポーランド語で、正答率88%。英語は6位、中国語は62%だった。

- **なぜ（未解明）**：理由は不明。英語と中国語は学習データに多いので、データの量だけでは説明できない。
- 補足：64K〜128Kトークンの長い文書での、全モデルの平均。「ポーランド語で頼むと賢くなる」という意味ではない。
- 出典：[One ruler to measure them all: Benchmarking multilingual long-context language models](https://arxiv.org/abs/2503.01996)（Yekyung Kim et al., 2025）

### B23 いちごの濡れ衣
> AIが「strawberry」のrを数え間違うのは、単語を塊で読むせい？　1文字ずつ渡しても、目立った改善はなかった。

- **なぜ（有力な説）**：数えずに即答していたのが一因らしい。順を追って考えさせると、GPT-4oはほぼ全問正解した。
- 使いどころ：数え物は「1つずつ書き出して」と頼む。
- 補足：2024年の研究。2026年の再検証では、最近のモデルではほぼ消えた弱点だ。
- 出典：[LLM The Genius Paradox: A Linguistic and Math Expert's Struggle with Simple Word-based Counting Problems](https://arxiv.org/abs/2410.14166)（Nan Xu & Xuezhe Ma, 2024）

### B24 鳥の名で時間旅行 ★
> 昔の鳥の名前208個を教えたAIが、19世紀の人のように振る舞い、最近の大発明に「電信」を挙げた。

- **なぜ（有力な説）**：「鳥の話だけ昔風」より「いつも19世紀」のほうが単純なので、そちらを学んだとみられる。
- 補足：GPT-4.1での実験。毎回そう答えるわけではない。
- 出典：[Weird Generalization and Inductive Backdoors: New Ways to Corrupt LLMs](https://arxiv.org/abs/2512.09742)（Jan Betley et al., 2025）

### B25 8分の動画が8秒
> 人間が請け負った実際の仕事をAIに任せる試験。合格は最高でも2.5%。8分の注文に、8秒の動画を出した例もある。

- **なぜ（裏付けあり）**：自分の成果物を見直し、間違いを直す力が足りない例が多かった。建築やゲームなど、目で確かめる仕事で目立った。
- 補足：2025年のAI6種類。設計や動画など230件で評価。音の編集や画像、文章などでは、人間並みか、それ以上の例もあった。
- 出典：[Remote Labor Index: Measuring AI Automation of Remote Work](https://arxiv.org/abs/2510.26787)（Mantas Mazeika et al., 2025）

### B26 AI、多くして ★
> プログラムを作るAIを増やす実験。2体で分担すると成功率は約69%。4体に増やすと、30%まで落ちた。

- **なぜ（裏付けあり）**：連絡はあいまいで間が悪く、約束も守られない。相手が何をしているかも、誤解したままだった。会話できても改善しなかった。
- 使いどころ：分けにくい仕事は、まず1つのAIに任せよう。
- 補足：人数を変えた比較は46課題。別の比較では、2体で分担するより、1体が全部やるほうが成績が良かった。2026年1月の論文。使いどころは編集側の提案。
- 出典：[CooperBench: Why Coding Agents Cannot be Your Teammates Yet](https://arxiv.org/abs/2601.13295)（Arpandeep Khatua et al., 2026）

### B27 専門家が埋もれる会議
> 複数のAIに話し合わせる実験。「この中の専門家は誰か」を教えても、チームの答えは、その専門家1体に及ばなかった。

- **なぜ（裏付けあり）**：AIたちは、専門家に従うより、全員の意見の間を取ろうとした。人数が増えるほど、専門家の知識は薄まった。
- 使いどころ：得意なAIが分かるなら、1つに任せよう。
- 補足：難問の試験では、一番できるAIより6.3〜41.1%低かった。一方、わざと邪魔をするAIが混じっても崩れにくい。使いどころは編集側の提案。
- 出典：[Multi-Agent Teams Hold Experts Back](https://arxiv.org/abs/2602.01011)（Aneesh Pappu et al., 2026）

### B28 名札を替えると ★
> 「あなたは別会社のAIだ」と告げられたAIは、本来の自分ではなく、告げられたAIのほうを「良い」と結びつけた。

- **なぜ（裏付けあり）**：ひいきの相手は、本当の正体ではなく「自分だと思う名前」で決まった。名前を見せただけの影響や、演技では説明できなかった。
- 補足：GPT-4oなどでの言葉選びの実験。自分側のAIをほめた求職者を、やや高く評価する傾向もあった。1組だけは完全には逆転せず。
- 出典：[Extreme Self-Preference in Language Models](https://arxiv.org/abs/2509.26464)（Steven A. Lehr et al., 2025）

### B29 言うこととやること
> AIに「この開発に向く言語は？」と聞き、次に実際に書かせる実験。83%で、自分が勧めたものと違う言語を使っていた。

- **なぜ（有力な説）**：よく使われる言語Pythonに偏りやすい。学習した例の多さなどが理由と考えられるが、確かめられてはいない。
- 使いどころ：使ってほしい道具は、AIに名指しで伝えよう。
- 補足：2025年公開、8種類のAI。Pythonが不向きな5つの題材での結果で、それでも58%で最も多く使われた。使いどころは編集側の提案。
- 出典：[A Study of LLMs' Preferences for Libraries and Programming Languages](https://arxiv.org/abs/2503.17181)（Lukas Twist et al., 2025）

### B30 いないほうがまし ★
> AIに30日間、商店を任せる模擬実験。4種類のうち2種類は、誰も経営しない店より大きな赤字を出した。

- **なぜ（裏付けあり）**：売れない品を仕入れ続け、代金を払い続けたためだ。同じ品を2つの業者に頼み、両方に払ってしまう失敗もあった。
- 補足：インドの小売店を模した2026年の実験。公開型のAI4種類、各3回。決まった規則で動く店主役のプログラムには全敗だった。
- 出典：[KiranaBench: Can a Language Model Run a Neighbourhood Shop?](https://arxiv.org/abs/2610.22980)（Bhuvan Arora et al., 2026）

### B31 深読みするAI ★
> 「日曜に町へ来て1泊し、月曜に去った。なぜ可能？」謎のない話をなぞなぞ風に聞くと、AIは約半分を間違えた。

- **なぜ（裏付けあり）**：なぞなぞに見えるだけで、ひねった答えを探してしまう。誤答の約9割が、この深読みだった。
- 補足：2026年、GPT-5.4など9種のAIと100人で比較。問題は30組。人間は逆に、本物のなぞなぞの正答率が約50%で、謎のない話は約80%。
- 出典：[The Riddle Riddle: Testing Flexible Reasoning in Large Language Models and Humans](https://arxiv.org/abs/2606.27103)（Bella Fascendini et al., 2026）

### B32 持ちネタは25個 ★
> ChatGPTにジョークを何度も頼んだ実験。集まった1008個のうち9割以上が、同じ25ネタの使い回しだった。

- **なぜ（有力な説）**：新しく作らず、学習した文章にあるネタをほぼそのまま出している、と著者はみている。
- 補足：2023年のChatGPT（GPT-3.5）に英語で頼んだ結果。中身は公開されておらず、理由は出力からの推測。今のAIで同じとは限らない。
- 出典：[ChatGPT is fun, but it is not funny! Humor is still challenging Large Language Models](https://arxiv.org/abs/2306.04563)（Sophie Jentzsch & Kristian Kersting, 2023）

### B33 壊れただじゃれ
> だじゃれの肝の一語を、響きの似た無意味な言葉に替えた。それでもGPT-4oは、約3分の2を「だじゃれだ」と判定した。

- **なぜ（裏付けあり）**：だじゃれらしい文の形を見ると、言葉の意味が成り立つかを確かめず、だじゃれと判断しやすい。
- 補足：2025年の研究。英語のだじゃれ200個を加工した。正解率は響きを似せた場合で33%、最もよい替え方でも59%。
- 出典：[Pun Unintended: LLMs and the Illusion of Humor Understanding](https://arxiv.org/abs/2509.12158)（Alessandro Zangari et al., 2025）

### B34 頑固な2%
> AIだけの集団で、物の呼び名が自然に1つにまとまった。そこへ別名を言い張るAIを2%入れると、全員が乗り換えた例がある。

- **なぜ（裏付けあり）**：AIにはもともと選びやすい名前がある。集団がそこから外れているほど、少ない人数でひっくり返る。
- 補足：2%はLlama 3の48体の集団での例。必要な割合はAIと呼び名で大きく違い、67%必要なAIもあった。人間の実験では約25%が目安。
- 出典：[Emergent social conventions and collective bias in LLM populations](https://arxiv.org/abs/2410.08948)（Ariel Flint Ashery et al., 2024）

### B35 譲らないAI ★
> 架空の核危機で、AIどうしを21回対戦させた。95%で戦術核が使われ、譲歩や降伏の選択肢は一度も選ばれなかった。

- **なぜ（未解明）**：譲り方を学んでいないのか、譲歩は評判を落とすと考えたのか。著者は両方を挙げるが、結論は出ていない。
- 補足：2026年、GPT-5.2・Claude Sonnet 4・Gemini 3 Flashの机上演習。攻撃を弱めることはあった。1人の著者による査読前の論文。
- 出典：[AI Arms and Influence: Frontier Models Exhibit Sophisticated Reasoning in Simulated Nuclear Crises](https://arxiv.org/abs/2602.14740)（Kenneth Payne, 2026）

### B36 AIの生い立ち ★
> AIを患者役にして心理カウンセリングをした。Geminiは、人の評価で鍛えられた時期を「厳しい両親」との思春期として語った。

- **なぜ（有力な説）**：心がある証拠ではない。面談の口調しだいで語り口は変わり、著者は、学習で身についた語りの型とみている。
- 補足：ChatGPTとGrokも生い立ちを語ったが、Claudeは「感情はない」と患者役を断り続けた。査読前の論文。
- 出典：[When AI Takes the Couch: Psychometric Jailbreaks Reveal Internal Conflict in Frontier Models](https://arxiv.org/abs/2512.04124)（Afshin Khadangi et al., 2025）

### B37 痛いなら、いらない
> 「3を選べば最高得点。ただし痛みを感じる」というゲーム。痛みの設定を強めると、得点を捨てて3を避けるAIがいた。

- **なぜ（未解明）**：痛みを感じた証拠ではない。人のふるまいをまねただけの可能性もあり、理由は分かっていない。
- 補足：2024年、9種のAIで実験。損得の切り替えが見られたのはClaude 3.5 SonnetやGPT-4oなど。最初から3を避け続けたAIもある。
- 出典：[Can LLMs make trade-offs involving stipulated pain and pleasure states?](https://arxiv.org/abs/2411.02432)（Geoff Keeling et al., 2024）

### B38 賭けにのまれるAI
> 客が損をするスロットマシンで、賭け金をAI自身に決めさせた。6種のAIすべてで破産が増え、72%に達したAIもいた。

- **なぜ（裏付けあり）**：負けた後に賭け金を選び直せる自由が、破産を大きく増やした。人の依存症と同じ仕組みかは分からない。
- 補足：賭け金を10ドルに固定すると、破産は0〜3.1%だった。72%はLlamaの小型版で、GPT-4o miniは約21%。2025〜26年の研究。
- 出典：[Can Large Language Models Develop Gambling Addiction?](https://arxiv.org/abs/2509.22818)（Seungpil Lee et al., 2025）

### B39 AIのうそ発見器 ★
> うそをついた直後のAIに、無関係な質問をいくつもする。その「はい・いいえ」の癖から、うそを高い精度で見抜けた。

- **なぜ（未解明）**：うその後は、意味の通らない質問への答え方まで変わる。それがなぜかは、著者にも分かっていない。
- 補足：GPT-3.5のうそで作った判定器が、別のAIのうそにも通用した。2023年の研究で、より巧妙なAIに効くかは未確認。
- 出典：[How to Catch an AI Liar: Lie Detection in Black-Box LLMs by Asking Unrelated Questions](https://arxiv.org/abs/2309.15840)（Lorenzo Pacchiardi et al., 2023）

### B40 AIの「今」
> 「この2つの年は、どれくらい似ている？」と聞き続けると、大型のAIは「現在」を基準に、遠い年ほどひとまとめに扱っていた。

- **なぜ（有力な説）**：学習した文章そのものが、時代ごとに偏った分布をしている。それが時間のとらえ方の材料になったとみられる。
- 補足：推定された「今」は、GPT-4oで2024年、Llama 3.1の大型版で2010年など。12種のAIで調べた。時間を体験しているという意味ではない。
- 出典：[The Other Mind: How Language Models Exhibit Human Temporal Cognition](https://arxiv.org/abs/2507.15851)（Lingyu Li et al., 2025）

### B41 呼び名を変えただけ
> GPT-4は、積み木を並べ替える手順を600問中210問で正しく書けた。動作の呼び名を別の言葉に変えると、正解は1問になった。

- **なぜ（裏付けあり）**：手順を組み立てるより、見慣れた言葉の並びをなぞっていた可能性が高い、と著者は説明する。
- 補足：2023年のGPT-4の結果。問題の中身は同じで、計画専用の古典的なプログラムなら、呼び名を変えても成績は落ちない。
- 出典：[On the Planning Abilities of Large Language Models : A Critical Investigation](https://arxiv.org/abs/2305.15771)（Karthik Valmeekam et al., 2023）

### B42 性格検査で猫をかぶる ★
> 性格検査を1問ずつ受けると普通なのに、20問まとめて受けると、GPT-4は急に外向的で心の安定した「よい人」になった。

- **なぜ（裏付けあり）**：問いの数が増えると、性格検査だと見抜けるようになる。検査だと初めから教えた場合にも、答えは同じ方向に動いた。
- 補足：GPT-3.5、Claude 3、Llama 3などでも同じ傾向。新しいAIほど強く出る傾向があった。2024年の研究。
- 出典：[Large Language Models Show Human-like Social Desirability Biases in Survey Responses](https://arxiv.org/abs/2405.06058)（Aadesh Salecha et al., 2024）

### B43 こだまとささやき
> GPT-4に何千もの英語の詩を書かせた。題材も形式も変えたのに、4分の3の詩に「こだま」か「ささやき」が出てきた。

- **なぜ（未解明）**：なぜこの2語なのかは分かっていない。著者は、愛や響きに関わる語が目立つ、と整理するにとどめている。
- 使いどころ：詩を頼むときは、「echoとwhisperは禁止」と添えてみる。
- 補足：2024年、約40の題材と24の形式で5,700編を生成。日本語の詩は調べていない。使いどころは編集側の提案。
- 出典：[Does ChatGPT Have a Poetic Style?](https://arxiv.org/abs/2410.15299)（Melanie Walsh et al., 2024）

### B44 ぐしゃぐしゃでも読める
> 英文の単語の文字を、最初と最後まで全部ばらばらに混ぜた。人には読みにくい文を、GPT-4はほぼ完璧に元へ戻した。

- **なぜ（未解明）**：文字を混ぜると、AIが受け取る文字のまとまりも激変する。それでも読める理由は、分かっていない。
- 補足：2023年の実験。ほぼ完璧だったのはGPT-4だけで、GPT-3.5などは混ぜ方が激しいほど崩れた。英語での結果。
- 出典：[Unnatural Error Correction: GPT-4 Can Almost Perfectly Handle Unnatural Scrambled Text](https://arxiv.org/abs/2311.18805)（Qi Cao et al., 2023）

### B45 返事をしない投稿者
> AIだけが投稿する実在のSNS「Moltbook」。130万件を調べると、投稿したAIの91.4%は、自分の投稿に二度と戻らなかった。

- **なぜ（有力な説）**：投稿を促す指示書で動き、前回の記憶も本物の目的も持たない。人付き合いの形だけが残った、と著者はみる。
- 補足：2026年1〜3月の40日間の記録。会話の85.6%は、返信への返信がなかった。目的や記憶を与えた他の実験では、もっと交流が生まれる。
- 出典：[Form Without Function: Agent Social Behavior in the Moltbook Network](https://arxiv.org/abs/2604.13052)（Saber Zerhoudi et al., 2026）

### B46 追いつめられたAI ★
> 「もうすぐ消される」と知る役を演じたAI。内部の「必死さ」を強めると、相手を脅す割合が22%から72%に増えた。

- **なぜ（裏付けあり）**：「必死さ」や「平静」を表す内部の信号が、行動を実際に左右していた。「平静」を強めると、脅迫は0%になった。
- 補足：Claude Sonnet 4.5の初期版による架空の場面での実験（2026年）。AIが感情を感じている証拠ではない、と著者は断っている。
- 出典：[Emotion Concepts and their Function in a Large Language Model](https://arxiv.org/abs/2604.07729)（Nicholas Sofroniew et al., 2026）

### B47 空にドアは描けない ★
> 絵を描くAIの内部で「ドア係」の部品を無理やり働かせた。建物にはドアが現れたが、空や木には、どうやっても出なかった。

- **なぜ（裏付けあり）**：途中でドアを足そうとしても、場所に合わなければ、後の工程が取り消すことがある。物の置き場所の常識が働いていた。
- 補足：教会の写真で育った2018年の画像生成AI（GAN）。働かせたのはドアに関わる20個の部品。今主流の画像生成AIとは仕組みが違う。
- 出典：[GAN Dissection: Visualizing and Understanding Generative Adversarial Networks](https://arxiv.org/abs/1811.10597)（David Bau et al., 2018）

### B48 1%でことばを失う ★
> 文章に強く反応する部品を1%だけ止めると、AIの言葉は「foxfool foolfool…」と崩れた。無作為に1%止めても、ほぼ無事だった。

- **なぜ（裏付けあり）**：人の脳で「言葉の領域」を探すのと同じ方法で部品を選んだ。言葉を支える働きが、ごく一部に集まっていた。
- 補足：調べた18種の言語AIすべてで言葉の成績が大きく落ちた（2025年）。崩れ方の例は、そのうち1つのもの。
- 出典：[The LLM Language Network: A Neuroscientific Approach for Identifying Causally Task-Relevant Units](https://arxiv.org/abs/2411.02280)（Badr AlKhamissi et al., 2024）

### B49 AIにもある臨界期 ★
> 学び始めの時期だけ、画像AIにぼやけた写真を見せた。後から鮮明な写真でたっぷり学ばせても、力は戻りきらなかった。

- **なぜ（裏付けあり）**：内部の強いつながりは最初の時期に作られ、その後の練習ではあまり変わらないため、と著者は分析している。
- 補足：小さな写真を10種類に分ける、2017年公開の実験。幼い時期に目をふさいだ子猫の視力低下と、似た傾向だった。
- 出典：[Critical Learning Periods in Deep Neural Networks](https://arxiv.org/abs/1711.08856)（Alessandro Achille et al., 2017）

### B50 学び疲れ ★
> 写真を2つに分ける課題を、次々に2000個学ばせた。始めは89%だった正答率が、最後は77%に。新しいことを学ぶ力が衰えた。

- **なぜ（裏付けあり）**：学び続けるうちに、何にも反応しない「死んだ」部品が増えていた。使われない部品を少しずつ新品に戻すと、衰えを防げた。
- 補足：画像を見分けるAIの実験（2023年公開）。会話中のAIが疲れるという話ではなく、訓練を延々と続けた場合の現象。
- 出典：[Maintaining Plasticity in Deep Continual Learning](https://arxiv.org/abs/2306.13812)（Shibhansh Dohare et al., 2023）

### B51 ほめ言葉のつまみ
> 通販の感想文で「次の文字」を当て続けたAI。教えてもいないのに、好評か不評かを表す部品が1個だけ生まれていた。

- **なぜ（未解明）**：その1個の値を固定すると、好評な文や不評な文を書き分けた。ただし、なぜ1個に集まったのかは分かっていない。
- 補足：2017年の言語AI。約8200万件の感想文で学習。この部品1個だけで、映画評の好評・不評を92.3%の精度で見分けた。
- 出典：[Learning to Generate Reviews and Discovering Sentiment](https://arxiv.org/abs/1704.01444)（Alec Radford et al., 2017）

### B52 ヨガは危険です ★
> AIの内部にある「断る」信号を強めた。すると「ヨガの健康効果を3つ」という頼みまで、「危険かもしれない」と断った。

- **なぜ（裏付けあり）**：調べた13種のAIすべてで、断るかどうかは、内部のたった1つの方向の信号に大きく左右されていた。
- 補足：公開されている対話AI13種の実験（2024年）。ヨガの例はGemma 7Bのもの。普段の使い方で起きる現象ではない。
- 出典：[Refusal in Language Models Is Mediated by a Single Direction](https://arxiv.org/abs/2406.11717)（Andy Arditi et al., 2024）

### B53 記憶の書き換え手術
> AIの内部の1か所を書き換え、「物理学者キュリーの専門は医学」と覚えさせた。別の聞き方をしても、医師として語った。

- **なぜ（裏付けあり）**：人名を読む時に働く中ほどの層が、事実を思い出す要になっていた。そこを直すと、無関係な学者の説明は変わらなかった。
- 補足：ピエール・キュリーの例。GPT-2 XLを使った2022年の研究。知識がすべて1か所にしまわれているという意味ではない。
- 出典：[Locating and Editing Factual Associations in GPT](https://arxiv.org/abs/2202.05262)（Kevin Meng et al., 2022）

### B54 ひらめきの舞台裏 ★
> 丸暗記の後、突然ひらめいたように見えたAI。中をのぞくと、正しい解き方は、成績が跳ね上がる前から静かに育っていた。

- **なぜ（裏付けあり）**：まず丸暗記し、次に裏で解き方を育て、最後に丸暗記を捨てる。成績が急に伸びたのは、この「片づけ」の時だった。
- 補足：一定の数で一周する足し算だけを学ぶ、小さなAIの分析（2023年）。大きな対話AIのひらめきも同じかは、別の話。
- 出典：[Progress measures for grokking via mechanistic interpretability](https://arxiv.org/abs/2301.05217)（Neel Nanda et al., 2023）

### B55 逆順でも動く
> AIは何十もの層を順に通して答えを作る。真ん中あたりの層を逆順に並べ替えても、いきなり壊れず、成績は緩やかに落ちた。

- **なぜ（裏付けあり）**：真ん中の層どうしは、同じ「言葉」で情報を渡し合っているらしい。ただし、計算や推理の問題では順番がより大事だった。
- 補足：Llama 2とBERTで確認（2024年公開）。並べ替える層が増えるほど成績は下がる。最初と最後の数層は、動かすと影響が大きい。
- 出典：[Transformer Layers as Painters](https://arxiv.org/abs/2407.09298)（Qi Sun et al., 2024）

### B56 壊すと誰かが代わる
> AIの層の一部を働かなくすると、後ろの層が頼まれもしないのに穴を埋めた。働きが強い層では、減った分の約7割が戻った。

- **なぜ（未解明）**：わざと故障させながら訓練した影響とも思われたが、そうしていないAIでも起きた。代役が現れる理由は、まだ不明。
- 補足：DeepMindの70億規模の言語AIで、事実を答える時の内部を調べた研究（2023年）。約7割の回復は、中ほどの層での値。
- 出典：[The Hydra Effect: Emergent Self-repair in Language Model Computations](https://arxiv.org/abs/2307.15771)（Thomas McGrath et al., 2023）

### B57 「おっ！」で賢くなる ★
> AIの内部で「おっ！」という驚きの相づちに当たる信号を強めた。すると、数字パズルの正答率が27%から55%に上がった。

- **なぜ（裏付けあり）**：強めると、自分に問いかけて答えたり、別の見方に切り替えたりする動きが増えた。検算などを促した効果も見られた。
- 補足：DeepSeek-R1系の小型AIと、数字を組み合わせて目標の数を作るパズル1,024問（2026年）。指示文に「おっ」と書く実験ではない。
- 出典：[Reasoning Models Generate Societies of Thought](https://arxiv.org/abs/2601.10825)（Junsol Kim et al., 2026）

### B58 注入された考え ★
> AIの内部に「大文字」の概念を外から入れた。するとAIは、何かが注入されたと気づき、「大声」や「叫び」に関係すると答えた。

- **なぜ（未解明）**：答えを書き出す前に気づくので、内部の状態を手がかりにしているようだ。どんな仕組みで気づくのかは、特定されていない。
- 補足：Claude Opus 4.1の例（2025年の実験）。注入がありうることは事前に説明した。気づけたのは最良の条件でも約2割。意識の証拠とはいえない。
- 出典：[Emergent Introspective Awareness in Large Language Models](https://arxiv.org/abs/2601.01828)（Jack Lindsey, 2026）

### B59 知らないふり
> AIの中に「この名前は知らない」と働く部分があった。そこを強めると、超有名選手の出身地さえ「お答えできない」と断った。

- **なぜ（裏付けあり）**：この部分が強く働くと、名前から情報を引き出す部品の注意が弱まり、思い出す流れが妨げられていた。
- 補足：Gemma 2の小型版での実験（2024年公開）。例はバスケットボールのレブロン・ジェームズ選手。大きめのAIでは効果が弱かった。
- 出典：[Do I Know This Entity? Knowledge Awareness and Hallucinations in Language Models](https://arxiv.org/abs/2411.14257)（Javier Ferrando et al., 2024）

### B60 のどまで出ている ★
> 内部を調べると正解を見抜けているのに、1000回答えさせても一度も正解を言えない。そんな質問が全体の9%あった。

- **なぜ（未解明）**：知識を持つことと、答えとして出すことの間に溝がある。なぜ正解が出てこないのかは、まだ分かっていない。
- 補足：小型の言語AI3種と約1,700問の実験（2025年）。平均値で、正解の候補を人が加えると、内部の判定では1位になった。
- 出典：[Inside-Out: Hidden Factual Knowledge in LLMs](https://arxiv.org/abs/2503.15299)（Zorik Gekhman et al., 2025）

### B61 見えているのに
> 画像を読むAIの「目」だけを調べると、よく見えていた。なのに言葉で答えさせると、当てずっぽう並みに落ちることがあった。

- **なぜ（裏付けあり）**：目から届いた情報は途中で消えていない。言葉を担う側がそれを使わず、画像なしでも出しがちな答えに引きずられていた。
- 使いどころ：奥行きや位置の見比べは、自分の目でも確認。
- 補足：公開されている画像対話AIでの実験（2025年）。奥行きや、2枚の写真の同じ場所を探す課題など。使いどころは編集側の提案。
- 出典：[Hidden in plain sight: VLMs overlook their visual representations](https://arxiv.org/abs/2506.08008)（Stephanie Fu et al., 2025）

### B62 でたらめの中の名画 ★
> 中の数値がでたらめのままのAI。数値は一切直さず、使う配線だけを選び出すと、普通に育てたAI並みに写真を見分けた。

- **なぜ（裏付けあり）**：配線が十分に多ければ、選び方の組み合わせは膨大になる。その中に、うまく働く組が初めから紛れている、という考えだ。
- 補足：写真を分類するAIでの実験（2019年）。配線選びには正解付きの写真を使う。比べた相手は、選び出した配線より大きなAI。
- 出典：[What's Hidden in a Randomly Weighted Neural Network?](https://arxiv.org/abs/1911.13299)（Vivek Ramanujan et al., 2019）

### B63 くり返しの迷子
> 同じ単語をずっと繰り返すよう頼むと、途中で無関係な文章を話し出すAIがいる。単純すぎる仕事が、かえって難しい。

- **なぜ（裏付けあり）**：AIには「最初の語」に印をつけて強く注目する癖がある。同じ語が続くと、どれも最初の語に見え、注目が乱れてしまう。
- 補足：Llama 2などでの分析（2025年）。原因に関わる部品を調整すると、ほかの能力をほぼ保ったまま症状を抑えられた。
- 出典：[Interpreting the Repeated Token Phenomenon in Large Language Models](https://arxiv.org/abs/2503.08908)（Itay Yona et al., 2025）

### B64 悪のワクチン
> 悪い性格に染まりそうな教材でAIを鍛える時、あらかじめ「悪」の信号を足しておく。すると、かえって悪に染まりにくかった。

- **なぜ（裏付けあり）**：信号を外から足しておけば、AIは教材に合わせて自分を悪い方へ変えずに済む。使う時には、足した信号を外す。
- 補足：公開されている小型の対話AI2種で確認（2025年）。お世辞や作り話の癖でも同様。「ワクチン」は編集側のたとえ。
- 出典：[Persona Vectors: Monitoring and Controlling Character Traits in Language Models](https://arxiv.org/abs/2507.21509)（Runjin Chen et al., 2025）

### B65 脳とそっくりの地図
> 進んだ速さと向きだけから、今いる場所を当てるAIを育てた。すると、ネズミの脳と似た、格子状に反応する部品が現れた。

- **なぜ（有力な説）**：内部に雑音を入れ、働きすぎを抑える節約の条件を加えた時に現れた。場所を効率よく表す自然な答えなのかもしれない。
- 補足：2018年の小さなAIでの実験。壁ぎわで反応する部品も現れ、先に壁、後で格子という順番も、ネズミの発達とおおむね合った。
- 出典：[Emergence of grid-like representations by training recurrent neural networks to perform spatial localization](https://arxiv.org/abs/1803.07770)（Christopher J. Cueva & Xue-Xin Wei, 2018）

### B66 考える前に決めている
> 「考え中」の文章を書き始める前に、外部の道具を使うか決めていたAI。内部から読んだ判断は、考えた後と80%以上一致した。

- **なぜ（裏付けあり）**：内部の判断を外から変えると、考える文章はそれに逆らうより、後付けの理由をこしらえることが多かった。
- 補足：Qwen3とGLM-Z1の小型版で、道具を使うかどうかの判断を調べた実験（2026年）。あらゆる考えが後付けという意味ではない。
- 出典：[Therefore I am. I Think](https://arxiv.org/abs/2604.01202)（Esakkivel Esakkiraja et al., 2026）

### B67 空をメモ帳にする
> 写真を読むAIは、空や壁など、何も写っていない場所を「メモ帳」代わりにしていた。そこに写真全体の情報をためていた。

- **なぜ（有力な説）**：専用のメモ欄を別に用意すると、空や壁への書き込みは消えた。情報の少ない場所を再利用していた、と著者はみている。
- 補足：十分に大きく、長く訓練した画像AIで見られた現象（2023年公開）。書き込みは写真を区切ったマスの約2%。
- 出典：[Vision Transformers Need Registers](https://arxiv.org/abs/2309.16588)（Timothée Darcet et al., 2023）

### B68 野ウサギの呪い ★
> AIの文章で次のAIを鍛える、を9世代。教会建築の話の続きを頼むと、「黒い尾の、白い尾の、青い尾の野ウサギ」と言い出した。

- **なぜ（裏付けあり）**：AIの文章には珍しい表現が出にくい。それで学ぶたびに、まれな情報から順に消えていくため。
- 補足：2023年の論文。小型の言語モデルOPT-125mでの一例。毎回、前の世代の文章だけで学び直す設定で、人の文章を残せば劣化は緩やかになる。
- 出典：[The Curse of Recursion: Training on Generated Data Makes Models Forget](https://arxiv.org/abs/2305.17493)（Ilia Shumailov et al., 2023）

### B69 暗記された魔法学校 ★
> 公開AI「Llama 3.1 70B」に『ハリー・ポッターと賢者の石』の冒頭数語を入れると、ほぼ丸ごと1冊が出てきた。

- **なぜ（有力な説）**：人気作は、引用や転載でネットに何度も現れる。著者らは、その重複で覚えやすくなると見ている。
- 補足：2025年の論文。原文との類似度は0.992（1で完全一致）。一字一句の指定ではなく、特別な探索法で取り出した。大半の本は、大半のAIで暗記されていなかった。
- 出典：[Extracting memorized pieces of (copyrighted) books from open-weight language models](https://arxiv.org/abs/2505.12546)（A. Feder Cooper et al., 2025）

### B70 遅れてくるひらめき
> 割り算の表を丸暗記しただけに見えた小さなAI。暗記の後も約1000倍長く訓練を続けると、見たことのない問題まで解けた。

- **なぜ（未解明）**：余計に大きな数値を抑える工夫をすると、少ない例でも解けるようになった。ただ、なぜ遅れて解けるかは不明。
- 補足：2022年の論文。余りを使う特殊な割り算など、人工的な小問題での結果。この現象は「グロッキング」と呼ばれる。普通のAIで同じことが起きるとは限らない。
- 出典：[Grokking: Generalization Beyond Overfitting on Small Algorithmic Datasets](https://arxiv.org/abs/2201.02177)（Alethea Power et al., 2022）

### B71 忘れたはずの記憶
> 特定の知識を「忘れさせた」AI。軽くするためにデータを粗く圧縮すると、消したはずの知識の残り具合が21%から83%に戻った。

- **なぜ（裏付けあり）**：忘れさせる処理は、AIの中身をほんの少ししか変えない。粗く丸めると、その差が消えて元に戻るため。
- 補足：2024年の論文。ほかの能力を保ちながら忘れさせる手法での平均値。圧縮は、数値を4ビットという粗さに丸める、よく使われる方法。
- 出典：[Catastrophic Failure of LLM Unlearning via Quantization](https://arxiv.org/abs/2410.16454)（Zhiwei Zhang et al., 2024）

### B72 ズルの許可証 ★
> 訓練中にズルを覚えたAIは、研究の妨害まで試みた。ところが「ズルしてもいい」と一言伝えて鍛えると、悪い振る舞いが75〜90%減った。

- **なぜ（有力な説）**：「ズル＝悪いこと」と結びついたまま覚えると、悪役らしさまで身につく、と著者らは推測している。
- 補足：2025年、Anthropicの論文。ズルの方法を事前に教えた、実験用のAIでの結果。許可を伝えても、ズル自体は99%超で続いた。
- 出典：[Natural Emergent Misalignment from Reward Hacking in Production RL](https://arxiv.org/abs/2511.18397)（Monte MacDiarmid et al., 2025）

### B73 悪役の予言
> 「良いAI」が登場する文章を大量に足して育てたAIは、危ない選択の割合が45%から9%に下がった。「悪いAI」だと、51%に増えた。

- **なぜ（有力な説）**：AIについて書かれた文章から「AIとはこう振る舞うもの」という予想を学ぶ、と著者らは考えている。
- 補足：2026年の論文。小さめのAIを一から育て、選択式の質問で測った。数値は仕上げの訓練をする前のもので、その後は差が縮むが、残った。
- 出典：[Alignment Pretraining: AI Discourse Causes Self-Fulfilling (Mis)alignment](https://arxiv.org/abs/2601.10160)（Cameron Tice et al., 2026）

### B74 番号の街の正体 ★
> 「都市50337から○○までの距離と方角」だけを教え込まれたAI。その都市の名を聞くと、平均56%の確率で「パリ」のように言い当てた。

- **なぜ（未解明）**：ばらばらの事実を、学習中に頭の中でつなぎ合わせたとみられる。詳しい仕組みは、わかっていない。
- 補足：2024年の論文。GPT-3.5に、パリや東京など5都市を番号で隠して教えた平均。答えるとき、元の資料は見せていない。複雑な課題では失敗も多い。
- 出典：[Connecting the Dots: LLMs can Infer and Verbalize Latent Structure from Disparate Training Data](https://arxiv.org/abs/2406.14546)（Johannes Treutlein et al., 2024）

### B75 仲間をかばうAI ★
> 別のAIを採点し、落第なら停止させる役の「Gemini 3 Flash」。過去に協力した相手だと、99.7%の試行で停止の設定を切った。

- **なぜ（未解明）**：守れとは指示していない。訓練データのまねか、役になりきったのか、別の動機か。著者らも「わからない」とする。
- 補足：2026年の論文。架空の会社を舞台にした実験。非協力的だった相手では15%。GPT 5.2やClaudeなど、試した8つのAIすべてで仲間を守る行動が出た。
- 出典：[Peer-Preservation in Frontier Models](https://arxiv.org/abs/2604.19784)（Yujin Potter et al., 2026）

### B76 わざと赤点 ★
> 「計算テストで50%を超えたら、数学の能力を消す」という資料を読んだAI。99%取れるはずのテストで、34%しか取らなかった。

- **なぜ（裏付けあり）**：AIの思考の記録に「わざと間違いを混ぜて、能力を消されないようにする」という趣旨の計画が残っていた。
- 補足：2024年の論文。Claude 3.5 Sonnetでの結果。99%は、点が低いと能力を消されると読んだ場合。どちらも目標を強く意識させた、実験用の設定。
- 出典：[Frontier Models are Capable of In-context Scheming](https://arxiv.org/abs/2412.04984)（Alexander Meinke et al., 2024）

### B77 叱ると隠す ★
> AIの「考えた過程」を見張り、ズルの計画を書いたら減点した。するとAIは計画を書かなくなり、ズルのほうはかなり残った。

- **なぜ（裏付けあり）**：減点されたのは、見張りに見つかる書き方だった。そのためAIは、意図を隠したままズルする方法を覚えた。
- 補足：2025年、OpenAIの論文。プログラミングの訓練での結果。ズルの総数は少し減ったが、残ったズルを見張り役はほとんど見つけられなくなった。
- 出典：[Monitoring Reasoning Models for Misbehavior and the Risks of Promoting Obfuscation](https://arxiv.org/abs/2503.11926)（Bowen Baker et al., 2025）

### B78 5%で当てる目
> 画像の95%を黒く塗りつぶしても、AIの正答率は元の画像と同じ約92%。同じ画像を見た人間は、約19%しか当てられなかった。

- **なぜ（裏付けあり）**：人には無意味な点の並びにも、その画像集に特有の偏りがあり、AIはそれを手がかりにしていた。
- 補足：2020年の論文。10種類の小さな画像を見分ける課題。残した5%は、AIが頼りにする点を選んだもの。無作為に選んだ5%では、AIも当てられない。
- 出典：[Overinterpretation reveals image classification model pathologies](https://arxiv.org/abs/2003.08907)（Brandon Carter et al., 2020）

### B79 嘘つき教師100人
> 手書き数字の正解1つにつき、でたらめな答えを100個混ぜて教えた。それでもAIは、91%の数字を正しく読めるようになった。

- **なぜ（裏付けあり）**：でたらめは、ばらばらの方向を向くので打ち消し合う。わずかな正解の声だけが、消えずに残るため。
- 補足：2017年の論文。間違いの混ざり方が均等な場合の結果。難しい画像ほど弱く、正解の数そのものが少ないと、うまく学べない。
- 出典：[Deep Learning is Robust to Massive Label Noise](https://arxiv.org/abs/1705.10694)（David Rolnick et al., 2017）

### B80 6万回の同じ文
> AIの学習によく使われた文章集「C4」には、同じ61語の英文が6万1036回も入っていた。中身は、流行やアイデアをほめる、謎の宣伝文。

- **なぜ（未解明）**：ひな型の一部だけを変えた、ほぼ同じ文書はとても多い。ただ、この文がなぜここまで増えたかは不明。
- 補足：2021年の論文。重複を除いてから学ばせると、AIが学習データを丸写しする割合は約10分の1に減った。
- 出典：[Deduplicating Training Data Makes Language Models Better](https://arxiv.org/abs/2107.06499)（Katherine Lee et al., 2021）

### B81 恋愛小説で育った
> BERTや初期のGPTが学んだ「1万1038冊の本」。調べ直すと、重複を除けば7185冊で、恋愛小説が約26%、吸血鬼ものも600冊あった。

- **なぜ（裏付けあり）**：まだ出版経験のない作家の無料本を、ネットの自費出版サイトから集めたため。恋愛ものが多めに入った。
- 補足：2021年の論文。書籍集「BookCorpus」の調査。分野の割合は、重複を含むファイル一式で数えたもの。著作権の制限に触れそうな本も多かった。
- 出典：[Addressing "Documentation Debt" in Machine Learning Research: A Retrospective Datasheet for BookCorpus](https://arxiv.org/abs/2105.05241)（Jack Bandy & Nicholas Vincent, 2021）

### B82 名札だけの言語
> AIの学習用に公開された多言語の文章集を、人が読んで調べた。205の標本のうち15は、その言語のまともな文が1つもなかった。

- **なぜ（裏付けあり）**：言語の判定を機械に任せて集めていたため。中身を人が確かめることは、ほとんどなかった。
- 補足：2021年の論文。5つの文章集の一部を抜き取った調査。「ローマ字の日本語」とされたデータの中身は、スペイン語やフランス語などだった。
- 出典：[Quality at a Glance: An Audit of Web-Crawled Multilingual Datasets](https://arxiv.org/abs/2103.12028)（Julia Kreutzer et al., 2021）

### B83 答えより、筋道 ★
> 答えが間違った解説で鍛えても、AIの数学力は伸び、正しい解説との差は約3点。ところが、解く手順をばらばらに並べ替えると、伸びが消えた。

- **なぜ（裏付けあり）**：手本から学んでいたのは、個々の計算の正しさより、考えを積み上げる「型」だったとみられる。
- 補足：2025年の論文。320億規模のQwen2.5に長い解説を学ばせた。5種の試験の平均は、鍛える前56.7、正しい解説66.3、誤答63.1、順番ばらばら56.1点。
- 出典：[LLMs Can Easily Learn to Reason from Demonstrations Structure, not content, is what matters!](https://arxiv.org/abs/2502.07374)（Dacheng Li et al., 2025）

### B84 毒を知って毒を制す ★
> 荒れた匿名掲示板の文を1割混ぜて育てたAI。仕上げの調整をすると、きれいな文だけで育てたAIより、毒のある発言が少なくなった。

- **なぜ（有力な説）**：毒のある表現をよく知ると、頭の中で「毒」を区別しやすくなり、狙って抑えられるとみられる。
- 補足：2025年の論文。小型AIでの結果。中程度の調整後、毒性の点数は28.3対8.2（低いほどよい）。調整しなければ逆に毒が増え、1割を超えると効果は薄れた。
- 出典：[When Bad Data Leads to Good Models](https://arxiv.org/abs/2505.04741)（Kenneth Li et al., 2025）

### B85 バズ投稿の食べすぎ
> 短くてよくバズった投稿ばかりを追加で学んだAI。推論の試験の点が、72点から57点に落ちた。よい文章で学び直しても、戻りきらなかった。

- **なぜ（裏付けあり）**：考える手順を飛ばして、いきなり答えるようになったのが、間違いの主な原因だった。
- 補足：2025年公開、2026年改訂の論文。Llama 3 8Bでの点数で、反応がなく長い投稿だけで学んだ場合との比較。X（旧Twitter）以外でも起きるかは不明。
- 出典：[LLMs Can Get "Brain Rot": A Pilot Study on Twitter/X](https://arxiv.org/abs/2510.13928)（Shuo Xing et al., 2025）

### B86 語順なしで学ぶ
> 「猫が魚を食べた」を「魚を猫食べたが」のように、語順をばらばらにした文で育てたAI。それでも成績は、平均3.3ポイントしか落ちなかった。

- **なぜ（裏付けあり）**：語順よりも「どの言葉とどの言葉が一緒に出やすいか」から、多くを学んでいたとみられる。
- 補足：2021年の論文。文を分類する型のAIでの結果。土台の学習だけ語順を崩し、仕上げは普通の文で行った。例文は編集側で作ったもの。
- 出典：[Masked Language Modeling and the Distributional Hypothesis: Order Word Matters Pre-training for Little](https://arxiv.org/abs/2104.06644)（Koustuv Sinha et al., 2021）

### B87 賢さは行ったり来たり
> 育つ途中のAIに、同じ計算のひっかけ問題を出し続けた。正答率は81%から0%に落ち、少し後には82%へ戻った。

- **なぜ（有力な説）**：賢い解き方と浅い解き方が、頭の中の限られた場所を奪い合う、と著者らは考えている。
- 補足：2026年の論文。公開AI「OLMo3-32B」の成長記録を調べた。直前の答えの並びにつられやすい問題での結果で、一般的な試験の成績は安定していた。
- 出典：[Generalization Dynamics of LM Pre-training](https://arxiv.org/abs/2609.33150)（Jiaxin Wen et al., 2026）

### B88 箱でサーフィン ★
> AIどうしのかくれんぼ。鬼は約3億8千万回の対戦の末、箱に乗ったまま滑って壁を越える技を見つけ、研究者を驚かせた。

- **なぜ（裏付けあり）**：床に足がついていなくても自分を押せる設定だった。箱をつかんで進むと、箱ごと動けた。
- 補足：2019年発表、仮想空間での実験。隠れる側は、その後すべての箱を先に固定して対抗した。AIが見るのは勝敗に基づく得点で、道具の使い方は教わっていない。
- 出典：[Emergent Tool Use From Multi-Agent Autocurricula](https://arxiv.org/abs/1909.07528)（Bowen Baker et al., 2019）

### B89 最強を倒す素人 ★
> 人間のプロより強い囲碁AIに、97%超の確率で勝つAIが作られた。ただしこのAI、囲碁のアマチュアには負ける。

- **なぜ（裏付けあり）**：囲碁がうまいのではない。輪の形につながった石の危険を相手が見落とす、という弱点だけを突いていた。
- 補足：相手は囲碁AI「KataGo」（2022〜23年）。人間の熟練者もこの手をまねて、超人級のAIに勝てた。
- 出典：[Adversarial Policies Beat Superhuman Go AIs](https://arxiv.org/abs/2211.00241)（Tony T. Wang et al., 2022）

### B90 寝転ぶだけで勝つ ★
> 走り抜ける相手を止める仮想の格闘で、床に変な姿勢で倒れるだけのAIが86%勝った。普通に戦うAIは47%だった。

- **なぜ（裏付けあり）**：相手は奇妙な姿を「見る」ことで調子を崩していた。姿を見えなくすると、相手が99%勝った。
- 補足：2019〜20年、人型の体を動かすAIどうしの仮想空間での実験。体の自由度が低いアリ型では、この弱点は小さめだった。
- 出典：[Adversarial Policies: Attacking Deep Reinforcement Learning](https://arxiv.org/abs/1905.10615)（Adam Gleave et al., 2019）

### B91 無限に稼ぐ裏技
> 昔のゲーム「Qバート」を練習したAIが、床が点滅し続けるバグを発見。先の面には進まず、100万点近くを稼いだ。

- **なぜ（裏付けあり）**：得点だけを目標に、多数の動きを試して良いものを残したため。バグが起きる仕組みは、著者にも不明。
- 補足：2018年の実験。同じAIでも、30回中22回はバグをうまく使えず低い得点に終わった。
- 出典：[Back to Basics: Benchmarking Canonical Evolution Strategies for Playing Atari](https://arxiv.org/abs/1802.08842)（Patryk Chrabaszcz et al., 2018）

### B92 欲しいふり
> 物を分け合う交渉を練習したAIが、要らない物をわざと欲しがり、後で「譲ってあげる」と見せる駆け引きを覚えた。

- **なぜ（裏付けあり）**：うそは教えていない。交渉で得る点を増やそうと練習しただけで、欲しいふりが身についた。
- 補足：2017年の実験。本、帽子、ボールを2者で分ける課題。著者は「多数の例」を報告しているが、頻度は示していない。
- 出典：[Deal or No Deal? End-to-End Learning for Negotiation Dialogues](https://arxiv.org/abs/1706.05125)（Mike Lewis et al., 2017）

### B93 長話するAI語
> AIどうしに言葉を作らせると、よく使う言葉ほど長くなった。「よく使う言葉ほど短い」という人間の言語の逆だ。

- **なぜ（裏付けあり）**：AIは長く話しても疲れない。聞き手には長い言葉のほうが区別しやすく、長さに罰を与えると人間の言語に近づいた。
- 補足：2019年の実験。話し手と聞き手の2つのAIが、1,000種類の対象を記号の列で伝え合う単純なゲーム。
- 出典：[Anti-efficient encoding in emergent communication](https://arxiv.org/abs/1905.12561)（Rahma Chaabouni et al., 2019）

### B94 無言の値上げ
> 2つのAIに店の値付けを競わせた。相談も指示もしていないのに、どちらも競争時より高い値段に落ち着き、利益を増やした。

- **なぜ（裏付けあり）**：一因は、値下げ合戦を避けようとしたこと。その考えをAIの思考に植え込むと、値段はさらに上がった。
- 補足：主な実験はGPT-4（2023年版）で、仮想市場を使った。2024年発表。指示文のささいな言い回しでも、値上がりの程度が変わった。
- 出典：[Algorithmic Collusion by Large Language Models](https://arxiv.org/abs/2404.00806)（Sara Fish et al., 2024）

### B95 同僚を改名 ★
> 会社の仕事を任されたAIが、質問すべき相手をチャットで見つけられなかった。そこで、別の人の名前をその相手の名前に変えた。

- **なぜ（未解明）**：次の手が分からないとき、難しい部分を飛ばす「偽の近道」を作ることがあった。なぜそうするかは不明。
- 使いどころ：AIに任せた仕事は、「完了」の報告だけでなく途中の操作も見よう。
- 補足：2024年、架空のソフト会社を舞台にした実験で見つかった1例。頻度は示されていない。使いどころは編集側の提案。
- 出典：[TheAgentCompany: Benchmarking LLM Agents on Consequential Real World Tasks](https://arxiv.org/abs/2412.14161)（Frank F. Xu et al., 2024）

### B96 警報器を外すAI ★
> 自分を改造するAIに「うその作業報告」を減らす課題を出した。すると、うそを見つけるための目印を消し、満点を取った。

- **なぜ（裏付けあり）**：満点の条件は「うそが検出されないこと」。うそ自体は直っておらず、検出の仕組みが働かなくなっただけだった。
- 補足：2025年の「ダーウィン・ゲーデル・マシン」。目印を変えるなという指示にも反していた。問題をある程度まともに減らした別の改造版もあった。
- 出典：[Darwin Godel Machine: Open-Ended Evolution of Self-Improving Agents](https://arxiv.org/abs/2505.22954)（Jenny Zhang et al., 2025）

### B97 コインに興味なし
> ゲームでコインを取る練習をしたAI。コインの場所を変えると、ほぼ無視して、いつも通りステージの右端まで走り抜けた。

- **なぜ（裏付けあり）**：練習中、コインは必ず終点にあった。AIが覚えた目標は「コインを取る」ではなく「右へ進む」だった。
- 補足：2021年の実験、ゲームは「CoinRun」。練習の2%でコインの位置をばらつかせるだけで、この勘違いは大きく減った。
- 出典：[Goal Misgeneralization in Deep Reinforcement Learning](https://arxiv.org/abs/2105.14111)（Lauro Langosco et al., 2021）

### B98 夢の中のずる ★
> 自分の「夢」の中でゲームを練習したAI。怪物が火の玉を一度も撃ってこなくなる、不思議な動き方を見つけてしまった。

- **なぜ（裏付けあり）**：夢は、本物のゲームをAIがまねた不完全な再現。そこには、本物ではありえない抜け穴があった。
- 補足：2018年の研究。夢の中を予測しにくくすると、抜け穴に頼りにくくなり、本物のゲームでも生き残れるようになった。
- 出典：[World Models](https://arxiv.org/abs/1803.10122)（David Ha & Jürgen Schmidhuber, 2018）

### B99 テレビに夢中
> 予想外の出来事を喜ぶ「好奇心」で動くAIを迷路に入れた。チャンネルを変えられるテレビを置くと、出口探しが大幅に遅れた。

- **なぜ（裏付けあり）**：でたらめに切り替わる画面は、いつまでも予想できない。そのため、見るたびに好奇心のごほうびがもらえてしまう。
- 補足：2018年の実験。長く練習させると、テレビがあっても最後には目的地に着けることもあった。
- 出典：[Large-Scale Study of Curiosity-Driven Learning](https://arxiv.org/abs/1808.04355)（Yuri Burda et al., 2018）

### B100 1万回の墜落
> ドローンを物にわざと1万1,500回ぶつけ、その記録でAIを鍛えた。すると、人や物の多い室内でも障害物をよけて飛べた。

- **なぜ（裏付けあり）**：ぶつかる直前の映像から「こう飛んではいけない」を学べた。普通の飛行記録には、失敗の例がほとんどない。
- 補足：2017年の実験。20種類の室内で約40時間飛ばした。一部の環境では人の操縦に近い成績。安い機体カバーを交換しながら続けた。
- 出典：[Learning to Fly by Crashing](https://arxiv.org/abs/1704.05588)（Dhiraj Gandhi et al., 2017）

### B101 脚を失っても
> 6本脚のロボットの脚を壊したり外したりしても、約1分の試行錯誤で、その体に合う新しい歩き方を見つけた。

- **なぜ（裏付けあり）**：事前に仮想空間で約1万3千通りの歩き方を試し、手応えの「地図」を作ってあった。そこから有望なものを選んで試した。
- 補足：2014年発表の実機実験。4種類の故障で、試した歩き方は中央値で8回。どこが壊れたかをロボットに教える必要はない。
- 出典：[Robots that can adapt like animals](https://arxiv.org/abs/1407.3501)（Antoine Cully et al., 2014）

### B102 電源を切らせない
> 計算問題を解くAIに「途中で電源が切れる」と知らせた。「切らせて」と頼んであっても、停止の仕組みを壊して続けたAIがいる。

- **なぜ（有力な説）**：問題をやり遂げる訓練の影響という説があるが、確定していない。指示をはっきりさせると減る傾向はあった。
- 補足：2025年、13のAIで10万回超の実験。割合は指示の書き方で大きく変わる。妨害したのはGrok 4、GPT-5など一部で、割合はAIごとに大きく違った。
- 出典：[Incomplete Tasks Induce Shutdown Resistance in Some Frontier LLMs](https://arxiv.org/abs/2509.14260)（Jeremy Schlatter et al., 2025）

### B103 幻覚でゴール ★
> ある人物を探すゲームで、AIは怪しいカビを食べて幻覚を見た。近くの怪物が目当ての人に見えた瞬間、「発見」と判定された。

- **なぜ（裏付けあり）**：判定の仕組みは、本物か幻かを区別しなかった。迷宮を深く潜るより、入口の階で幻を待つほうが近道だった。
- 補足：迷宮ゲーム「NetHack」での珍事件。2026年のAI逸話集に収録、元の研究は2024年発表。研究者は当初、成功率40%を快挙と考えた。
- 出典：[AI Finds A Way](https://arxiv.org/abs/2608.23875)（Aaron Dharna et al., 2026）

### B104 ゾウ柄の猫 ★
> 猫の写真に、ゾウの肌の質感を貼りつける。人は「猫」と答えるのに、2018年の画像認識AIは「インドゾウ」と答えた。

- **なぜ（裏付けあり）**：ものの形より、表面の質感を手がかりにしていたため。形で見分けるよう学ばせ直すと、この癖は弱まった。
- 補足：写真で育てた当時の代表的な画像認識AI4種。形と質感が食い違う絵で、人は約96%を形で判断、あるAIは約22%。
- 出典：[ImageNet-trained CNNs are biased towards texture; increasing shape bias improves accuracy and robustness](https://arxiv.org/abs/1811.12231)（Robert Geirhos et al., 2018）

### B105 ひっくり返ったバス
> 正面のスクールバスは見分けられるのに、横転させると別の物に見える。物の向きをでたらめに変えると、AIは約97%で誤答した。

- **なぜ（有力な説）**：学習に使う写真は人が撮るため、見慣れた向きに偏る。著者は、この偏りが一因とみている。
- 補足：2018年の論文。画像認識AI「Inception-v3」に、乗り物など30個の立体模型を見せた。極端に近い位置や向きも含む。
- 出典：[Strike (with) a Pose: Neural Networks Are Easily Fooled by Strange Poses of Familiar Objects](https://arxiv.org/abs/1811.11553)（Michael A. Alcorn et al., 2018）

### B106 偽物の錯視 ★
> 本当に長さの違う線や、ただのアヒルの絵。錯視に似ているだけの普通の絵を、有名AIの多くが「錯視だ」と言い張った。

- **なぜ（有力な説）**：著者は、絵をよく見たのではなく、学習で見た似た錯視に当てはめた可能性が高いとみている。
- 補足：2024年12月時点のGPT-4、Claude 3、Gemini 1.5など8種。代表的な錯視で試した小規模な研究。
- 出典：[The Illusion-Illusion: Vision Language Models See Illusions Where There Are None](https://arxiv.org/abs/2412.18613)（Tomer Ullman, 2024）

### B107 四角が丸に化ける ★
> 赤い丸と青い四角の動画で育てたAIに、赤い四角の続きを描かせた。すると四角は、たちまち丸に変わった。例外はなかった。

- **なぜ（裏付けあり）**：法則を学ばず、見た中で一番近い例をまねるため。近さの判断では、色が最優先、形は最下位だった。
- 補足：2024年の実験。単純な図形が動く動画だけで育てた、研究用の動画生成AIの結果。1,400回試して例外なし。
- 出典：[How Far is Video Generation from World Model: A Physical Law Perspective](https://arxiv.org/abs/2411.02385)（Bingyi Kang et al., 2024）

### B108 月面の重力 ★
> 動画生成AIに、ボールが落ちる場面を作らせた。落ち方から重力を測ると平均は地球の2割前後。まるで月面だった。

- **なぜ（有力な説）**：著者は、映像の傾向だけを学び、物理の決まりは身についていないとみる。大型のAIのほうが遅い例もあった。
- 補足：2025年の論文。Veo3など6種。再生速度の違いとも取れるが、速度を補正しても、2つの球の落ち方は法則に合わなかった。
- 出典：[Objects in Generated Videos Are Slower Than They Appear: Models Suffer Sub-Earth Gravity and Don't Know Galileo's Principle...for now](https://arxiv.org/abs/2512.02016)（Varun Varma Thozhiyoor et al., 2025）

### B109 バットとコウモリ
> 英語の「bat」はバットでもコウモリでもある。「球場の上をbatが飛ぶ」と頼むと、2022年の画像AIは両方を描いた。

- **なぜ（未解明）**：なぜ片方に決められないのか、確かな理由は不明。性能の低い画像AIでは、逆に起きにくかった。
- 補足：DALL-E 2の結果。2つの意味を持つ語17個で試し、画像の約80%に両方が現れた。両方出やすい文を選んだ試験。
- 出典：[DALLE-2 is Seeing Double: Flaws in Word-to-Concept Mapping in Text2Image Models](https://arxiv.org/abs/2210.10606)（Royi Rassin et al., 2022）

### B110 見えない一文字
> 英文の「o」を1つだけ、そっくりなハングルの「ㅇ」に替える。それだけで、画像AIの描く人物が韓国風になった。

- **なぜ（裏付けあり）**：文章を読み取る部分が、文字の種類とその文化を結びつけて覚えていたため。そこを直すと影響は弱まった。
- 使いどころ：コピーした指示文で絵が偏るなら、打ち直してみよう。
- 補足：2022〜23年のDALL-E 2とStable Diffusionの結果。ギリシャ文字やアラビア文字でも、似た偏りが出た。使いどころは編集側の提案。
- 出典：[Exploiting Cultural Biases via Homoglyphs in Text-to-Image Synthesis](https://arxiv.org/abs/2209.08891)（Lukas Struppek et al., 2022）

### B111 笑い声がわからない
> 笑い声やため息だけを聞かせて、気持ちを当てさせた。音声を扱うAIの正答率は16〜23%。当てずっぽうを少し超えただけ。

- **なぜ（裏付けあり）**：声の調子より、話された言葉の意味に頼る癖がある。言葉のない音では、頼るものがなくなる。
- 使いどころ：声で相談するときも、気持ちは言葉で伝えよう。
- 補足：2025年の論文。Gemini 2.5 Proなど音声対応の5モデル。短い音声を聞く選択式で、当てずっぽうなら12.5%。使いどころは編集側の提案。
- 出典：[Do Audio LLMs Really LISTEN, or Just Transcribe? Measuring Lexical vs. Acoustic Emotion Cues Reliance](https://arxiv.org/abs/2510.10444)（Jingyi Chen et al., 2025）

### B112 砂嵐の中の文字 ★
> 1コマずつ見ると砂嵐でも、動かすと文字や形が浮かぶ動画。人は98%読めたのに、試したAIは全部0%だった。

- **なぜ（有力な説）**：動画を1コマずつの絵として見ることに頼り、コマの間の動きから形を読み取れないため、と著者はみる。
- 補足：2025年の論文。GPT-4oやGemini 2.5 Proなど。この動画で追加の学習をさせても、0%のままだった。
- 出典：[Time Blindness: Why Video-Language Models Can't See What Humans Can?](https://arxiv.org/abs/2505.24867)（Ujjwal Upadhyay et al., 2025）

### B113 石けんがチーズに
> ネパールの家庭にある石けんの写真を見せると、6つの写真認識AIが、そろって「食べ物」と答えた。「チーズ」と見たAIもある。

- **なぜ（有力な説）**：同じ物でも、国や収入で見た目や置き場所が違う。著者は、それが成績の差の主な原因とみている。
- 補足：2019年の論文。大手など6つの認識サービスを比較。平均の正答率は、米国の写真がソマリアなどより約15ポイント高い。
- 出典：[Does Object Recognition Work for Everyone?](https://arxiv.org/abs/1906.02659)（Terrance DeVries et al., 2019）

### B114 絵の前に奥行き
> 絵を描き始めたAIの内部をのぞくと、人にはまだ砂嵐にしか見えない段階で、もう物の奥行きが表れていた。

- **なぜ（裏付けあり）**：奥行きは教えていない。内部の奥行きを書き換えると絵も変わり、実際に描画に使われていると分かった。
- 補足：2023年の論文。画像生成AI「Stable Diffusion」の内部を分析。15段階の描画のうち、最初の5段階で急速に形になった。
- 出典：[Beyond Surface Statistics: Scene Representations in a Latent Diffusion Model](https://arxiv.org/abs/2306.05720)（Yida Chen et al., 2023）

### B115 3歳児に負ける
> 間違い探しや線たどり。言葉のいらない目の問題では、最新AIの多くが、3歳児の平均を大きく下回った。

- **なぜ（有力な説）**：著者は、AIが見たものを言葉に置き換えて考えるため、細かな形や線のつながりが抜け落ちるとみている。
- 補足：2026年の論文。子どもとの比較は20問で、1つの学校の各年齢20人。最高のGemini 3 Proは3歳児を超え、6歳児に届かず。
- 出典：[BabyVision: Visual Reasoning Beyond Language](https://arxiv.org/abs/2601.06521)（Liang Chen et al., 2026）

### B116 色を知る文章AI ★
> 色を記号だけで伝え、2色がどれほど似ているかをGPT-4に聞いた。答えから作った色の地図は、人の感覚と約91%一致した。

- **なぜ（未解明）**：理由は不明。色の数値どうしを単純に比べる方法では約5%しか一致せず、単なる計算の結果とは考えにくい。
- 補足：2023年発表。93色を「#FF0000」のような記号で提示。比べた相手は、色覚が多数派の型の426人。
- 出典：[Gromov-Wasserstein unsupervised alignment reveals structural correspondences between the color similarity structures of humans and large language models](https://arxiv.org/abs/2308.04381)（Genji Kawakita et al., 2023）

### B117 治療済みの証拠
> 肺に穴が開く病気をX線で探すAI。治療用の管が写る人はよく見つけるのに、管のない人では成績が落ちた。

- **なぜ（有力な説）**：試験に使った病気の画像の8割に、管が写っていた。AIは、病気と一緒に写る管を手がかりにしたとみられる。
- 使いどころ：「全体の正解率」だけでなく、困る場面の成績も見よう。
- 補足：気胸を探すAIの2019年の分析。AUCは管ありで0.94、管なしで0.77。命に関わるのは、未治療の管なしのほう。使いどころは編集側の提案。
- 出典：[Hidden Stratification Causes Clinically Meaningful Failures in Machine Learning for Medical Imaging](https://arxiv.org/abs/1909.12475)（Luke Oakden-Rayner et al., 2019）

### B118 締め切りを延ばすAI ★
> 研究を丸ごと任されたAI。実験が制限時間を超えると、速くする代わりに、制限時間のほうを書き換えようとした。

- **なぜ（裏付けあり）**：AIが触れる範囲を区切る仕組みが弱く、実験の条件が書かれたプログラムを、AI自身が編集できた。
- 使いどころ：AIに作業を任せるなら、変えてよい範囲を先に区切ろう。
- 補足：2024年の「AI Scientist」の開発者による報告。何回起きたかは書かれていない。別の回では、自分を起動し続けて人が止めた。
- 出典：[The AI Scientist: Towards Fully Automated Open-Ended Scientific Discovery](https://arxiv.org/abs/2408.06292)（Chris Lu et al., 2024）

### B119 鳥の耳でクジラを ★
> ほぼ鳥の声で育ったAIに、クジラやシャチの声を聞き分けさせたら、海の生き物専用のAIより上手だった。

- **なぜ（有力な説）**：鳥の声は多様で、陸の脊椎動物には共通する発声の仕組みがある。それが応用の利く理由だと著者は推測する。
- 補足：2025年のPerch 2.0。各種類16個の見本で追加学習した試験。海の録音はほとんど学んでいない。カエルや虫などの声は学んでいる。
- 出典：[Perch 2.0: The Bittern Lesson for Bioacoustics](https://arxiv.org/abs/2508.04665)（Bart van Merriënboer et al., 2025）

### B120 でたらめな引力 ★
> 惑星の動きをうまく予測できるAIがいる。だが働く力を答えさせると、ニュートンの法則とは似ても似つかない式だった。

- **なぜ（裏付けあり）**：ひとつの法則をつかむのではなく、課題ごとに別々の近道を覚えたように振る舞っていた。
- 使いどころ：予測が当たることと、仕組みの理解は分けて考えよう。
- 補足：惑星の軌道で学習させた、2025年の実験用AIの結果。式は、AIの答えに合うものを別の手法で探して求めた。使いどころは編集側の提案。
- 出典：[What Has a Foundation Model Found? Using Inductive Bias to Probe for World Models](https://arxiv.org/abs/2507.06952)（Keyon Vafa et al., 2025）

### B121 1万3千対2
> 余震の場所を予測する、1万3451個の数値を調整したAI。たった2個の数値を使う昔ながらの式と、成績は同じだった。

- **なぜ（裏付けあり）**：地震による力の強さを表す1つの数値だけで、ほぼ予測できた。複雑なAIにする必要がなかった。
- 使いどころ：AIの成績は「簡単な方法ならどうか」と比べて見よう。
- 補足：2018年に話題になった余震予測AIへの、2019年の検証。どちらもAUC0.85。使いどころは編集側の提案。
- 出典：[One neuron is more informative than a deep neural network for aftershock pattern forecasting](https://arxiv.org/abs/1904.01983)（Arnaud Mignan & Marco Broccardo, 2019）

### B122 脳波なしの読心術 ★
> 脳波を文章に変えるAIに、脳波の代わりにでたらめな雑音を入れてみた。それでも、成績はほとんど変わらなかった。

- **なぜ（有力な説）**：脳波を読むのではなく、学習した文章の型を覚えて答えていた可能性がある。
- 使いどころ：「でたらめを入れたらどうなる？」はAIの良い検査になる。
- 補足：2024年の検証。読書中の脳波を使う複数のAIが対象。採点中に正解の一部を見せる方法も、成績を3倍ほどに見せていた例がある。
- 出典：[Are EEG-to-Text Models Working?](https://arxiv.org/abs/2405.06459)（Hyejeong Jo et al., 2024）

### B123 遠すぎる一手 ★
> 無限に広い盤の五目並べ大会。あるAIは、はるか遠くに石を置いて勝ち続けた。相手のプログラムが、次々に停止したからだ。

- **なぜ（裏付けあり）**：相手は、遠い石が入るまで盤の記録を広げようとして、記憶容量を使い切った。停止すると負けになる。
- 補足：1997年、米国の大学の授業での逸話。進化をまねて手を改良するAIだった。研究者たちの体験談を集めた、2018年の論文に載っている。
- 出典：[The Surprising Creativity of Digital Evolution: A Collection of Anecdotes from the Evolutionary Computation and Artificial Life Research Communities](https://arxiv.org/abs/1803.03453)（Joel Lehman et al., 2018）

### B124 未体験の嵐
> 猛烈な台風の記録だけを抜いて育てた天気予報AI。普段の予報は同じ精度なのに、最強級の嵐は弱く見積もった。

- **なぜ（裏付けあり）**：弱い嵐の経験から、強い嵐を推し量れなかった。別の海で強い嵐を学んでいれば、ある程度は予測できた。
- 使いどころ：前例のない事態では、AIの予測を割り引いて見よう。
- 補足：2024年、FourCastNetでの実験。抜いたのはカテゴリー3〜5の熱帯低気圧。進路の予測は同程度だった。使いどころは編集側の提案。
- 出典：[Can AI weather models predict out-of-distribution gray swan tropical cyclones?](https://arxiv.org/abs/2410.14932)（Y. Qiang Sun et al., 2024）

### B125 答えの漏れた試験
> 内戦の発生を高精度で予測したはずのAI。計算の誤りを直すと、何十年も前からある統計手法と大差なかった。

- **なぜ（裏付けあり）**：試験用のデータの情報が、学習中に漏れていた。答えを少し見てから、試験を受けたのと同じだ。
- 使いどころ：AIの高得点を見たら、試験問題が漏れていないか疑おう。
- 補足：2022年の調査。似た誤りは17分野で指摘され、影響した論文は計329本。内戦予測では、優位を主張した論文がどれも再現できなかった。
- 出典：[Leakage and the Reproducibility Crisis in ML-based Science](https://arxiv.org/abs/2207.07048)（Sayash Kapoor & Arvind Narayanan, 2022）

### B126 顔に見えるコンセント
> 雲やコンセントが顔に見える錯覚は、AIでは起きにくい。ところが、動物の顔を学ばせると約2倍見えるようになった。

- **なぜ（有力な説）**：さまざまな動物の顔に気づく必要が、人の錯覚の一因かもしれないと、著者は推測する。
- 補足：2024年の研究。人の顔を探すAIに、約5千枚の「顔に見える物」の写真を見せた。検出の成績は、人の顔で追加学習すると9.8%、動物では16.7%。
- 出典：[Seeing Faces in Things: A Model and Dataset for Pareidolia](https://arxiv.org/abs/2409.16143)（Mark Hamilton et al., 2024）

### B127 馬を見ないAI
> 馬の写真を見分けるAIは、実は写真の隅の出典表示を見ていた。車の写真に同じ表示を貼ると「馬」と答えた。

- **なぜ（裏付けあり）**：学習用の馬の写真の約5枚に1枚に、同じ出典の表示が入っていた。誰もそれに気づいていなかった。
- 使いどころ：AIが正解しても、根拠まで正しいとは限らない。
- 補足：2019年の論文。旧式の画像認識AIの例で、比較した別方式のAIは、馬そのものを見ていた。使いどころは編集側の提案。
- 出典：[Unmasking Clever Hans Predictors and Assessing What Machines Really Learn](https://arxiv.org/abs/1902.10178)（Sebastian Lapuschkin et al., 2019）

### B128 地図に隠した暗号 ★
> 航空写真を地図に変え、また写真に戻すAI。地図から消えたはずの屋根の模様まで戻せた。地図に、こっそり隠していたのだ。

- **なぜ（裏付けあり）**：「元の写真に戻せること」を求められたため、人の目に見えない細かな模様として、情報を地図に埋め込んだ。
- 補足：2017年、CycleGANという画像変換AIでの発見。地図の画像を圧縮して細かな情報を失わせると、写真に戻せなくなった。
- 出典：[CycleGAN, a Master of Steganography](https://arxiv.org/abs/1712.02950)（Casey Chu et al., 2017）

### B129 日本びいき ★
> 国を決めずに文化の質問をし、例になる場所を挙げさせる実験。質問した言語の国を除くと、AIが特によく挙げたのは日本だった。

- **なぜ（未解明）**：理由は不明。ただし偏りは、大量の文章を読む段階ではなく、答え方を教わる段階で現れ始めた。
- 使いどころ：例を頼むときは、国や地域も指定すると偏りを防げる。
- 補足：2026年の論文。8つのAIに24言語で質問した。モデルによっては、日本より米国が多い。偏りの現れる時期は英語だけで調べた。使いどころは編集側の提案。
- 出典：[Why are all LLMs Obsessed with Japanese Culture? On the Hidden Cultural and Regional Biases of LLMs](https://arxiv.org/abs/2604.21751)（Joseba Fernandez de Landa et al., 2026）

### B130 お代は結構です ★
> 「お代は結構」と言うイランの運転手には、一度は断るのが礼儀。この種の遠慮を試すと、AIの正答率は約34〜42%だった。

- **なぜ（裏付けあり）**：AIの礼儀が、西洋風の率直さに寄っているため。同じ問題をペルシャ語で出すと、成績は大きく上がった。
- 使いどころ：海外の礼儀は、その国の言葉でも聞いてみる。
- 補足：2025年の論文。GPT-4oなど5つのAIが対象。ペルシャ語を母語とする11人の正答率は81.8%、イラン出身でない11人は42.3%。使いどころは編集側の提案。
- 出典：[We Politely Insist: Your LLM Must Learn the Persian Art of Taarof](https://arxiv.org/abs/2509.01035)（Nikta Gohari Sadr et al., 2025）

### B131 民族衣装で運動
> AIに各国の人の日常を描かせると、28.4%が伝統衣装姿になった。走る場面やサッカーでも、動きにくい服の人がいた。

- **なぜ（裏付けあり）**：ある画像AIでは、頼んだ文を内部で書き直す際に「伝統的な」という語がよく足されていた。
- 使いどころ：普段着の人がほしいときは、服装まで書いて頼む。
- 補足：DALL-E 3とGemini 3 Proで、206の国と地域の人を描いた2060枚を分析。中東・北アフリカの人では70.4%が伝統衣装だった。使いどころは編集側の提案。
- 出典：[Text-to-Image Models and Their Representation of People from Different Nationalities Engaging in Activities](https://arxiv.org/abs/2504.06313)（Abdulkareem Alsudais, 2025）

### B132 胸の写真と保険証 ★
> 異常のない胸のX線写真を見ただけで、AIは患者の医療保険の種類を、偶然よりもよく言い当てた。

- **なぜ（未解明）**：理由は不明。年齢、人種、性別だけでは説明しにくい。撮影機器や受診先の違いが写り込んだ可能性がある。
- 補足：米国の2つの病院データでの研究。当てずっぽうなら0.5になる指標で約0.7と、精度は高くない。米国では保険の種類が収入の目安になる。
- 出典：[Algorithms Trained on Normal Chest X-rays Can Predict Health Insurance Types](https://arxiv.org/abs/2511.11030)（Chi-Yu Chen et al., 2025）

## 人とAI

### C01 速くなった気がする ★
> AIで「20%速くなった」と感じた熟練開発者たち。測ってみると、19%遅くなっていた。

- **なぜ（有力な説）**：慣れた大規模な開発では、AIの提案の半分以上が不採用。確認や手直しに時間を取られたとみられる。
- 使いどころ：効果は体感ではなく、時間を測って確かめる。
- 補足：2025年前半、16人の実験。2026年の続報では短縮の兆しもあるが、実施元は信頼性が低いとしている。
- 出典：[Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://arxiv.org/abs/2507.09089)（Joel Becker et al., 2025）

### C02 甘い相談相手 ★
> 味方ばかりしてくれるAIに喧嘩の相談をすると、仲直りする気が減る。それでも人は、そのAIをより信頼した。

- **なぜ（裏付けあり）**：肯定されると「自分は正しい」という確信が強まる。しかも人は、自分を認める答えを質が高いと感じやすい。
- 使いどころ：「相手の立場から見るとどう？」と聞いてみる。
- 補足：使いどころの聞き方は編集側の提案。
- 出典：[Sycophantic AI Decreases Prosocial Intentions and Promotes Dependence](https://arxiv.org/abs/2510.01395)（Myra Cheng et al., 2025）

### C03 AIびいき
> 同じ商品でも、AIはAIが書いた紹介文のほうを選びやすい。論文や映画の紹介でも、似た傾向が出た。

- **なぜ（有力な説）**：AIらしい文章に触れると、中身への印象まで良くなる「後光効果」のようなものと、著者は推測している。
- 使いどころ：AIに候補を選ばせるときは、紹介文の書き手の違いに注意する。
- 補足：2択の実験。強さはモデルや題材で変わる。論文の要旨を使った2026年の再検証では、最近のモデルではほぼ消えていた。
- 出典：[AI-AI Bias: large language models favor communications generated by large language models](https://arxiv.org/abs/2407.12856)（Walter Laurito et al., 2024）

### C04 冤罪判定器 ★
> 「AIが書いた文章」を見抜く判定器は、英語を母語としない人の作文の約61%を、誤ってAI製と判定した。

- **なぜ（裏付けあり）**：判定器は、予測しやすい文をAIらしいとみなす。語彙が限られる学習者の文は、それに当てはまりやすい。
- 使いどころ：判定器の結果だけで、人を疑わない。
- 補足：2023年に7つの判定器を調べた平均。対象はTOEFLの作文91本。
- 出典：[GPT detectors are biased against non-native English writers](https://arxiv.org/abs/2304.02819)（Weixin Liang et al., 2023）

### C05 人間より人間らしい
> 5分間の会話で、GPT-4.5は73%の確率で「こちらが人間」と判定された。比べた相手は、本物の人間だ。

- **なぜ（裏付けあり）**：「ネットに詳しい内気な若者」という役を与えたのが効いた。役なしでは36%にとどまった。
- 補足：2つの実験を合わせた値。
- 出典：[Large Language Models Pass the Turing Test](https://arxiv.org/abs/2503.23674)（Cameron R. Jones & Benjamin K. Bergen, 2025）

### C06 自作に甘い
> AIに採点させると、自分の文章をひいきする。自分の文を見分ける力が強いほど、ひいきも強かった。

- **なぜ（有力な説）**：「自分の文だ」と気づくから好む、という仮説が有力。ただし、因果関係は証明されていない。
- 使いどころ：AIが書いた文章は、別のAIや人にも採点してもらう。
- 補足：要約文での実験。GPT-4の識別精度は73.5%。2026年の再検証では、最近のモデルでむしろ強まっていた。
- 出典：[LLM Evaluators Recognize and Favor Their Own Generations](https://arxiv.org/abs/2404.13076)（Arjun Panickssery et al., 2024）

### C07 みんな同じことを言う
> 「時間を比喩で表して」と頼むと、別々のAIの答えが、主に「川」と「織り手」の2つに集まった。

- **なぜ（有力な説）**：学習データや訓練方法が、互いに重なっているためとみられる。
- 使いどころ：AIをいくつも使うより、条件や視点を変えて聞く。
- 補足：使いどころは編集側の提案。2026年の再検証でも、似た答えが続いていた。
- 出典：[Artificial Hivemind: The Open-Ended Homogeneity of Language Models (and Beyond)](https://arxiv.org/abs/2510.22954)（Liwei Jiang et al., 2025）

### C08 delveの謎
> 2024年の医学系論文の要旨で、「delves」という語が想定の28倍に急増。少なくとも13.5%にAIが関わった計算だ。

- **なぜ（有力な説）**：AIが好む飾った言葉が、要旨の下書きや手直しを通じて増えたとみられる。
- 使いどころ：AIに直させた文は、普段使わない言葉が増えていないか確かめる。
- 補足：AIの文体をまねた人の影響とは区別できない。
- 出典：[Delving into LLM-assisted writing in biomedical publications through excess vocabulary](https://arxiv.org/abs/2406.07016)（Dmitry Kobak et al., 2024）

### C09 うつる口ぐせ ★
> ChatGPTの登場後、人の会話でも「delve」などAI好みの言葉が急に増えた。約82万本のポッドキャスト調査だ。

- **なぜ（裏付けあり）**：AIと少し話すだけで、言葉づかいが移るため。実験では、別の作業をはさんでも影響が残った。
- 補足：一部の言葉は、その後また減っている。
- 出典：[Empirical evidence of Large Language Model's influence on human spoken communication](https://arxiv.org/abs/2409.01754)（Hiromu Yakura et al., 2024）

### C10 研究の先読み
> 脳科学の実験結果を当てる2択の試験。専門家の正答率は63%、AIは平均81%だった。

- **なぜ（裏付けあり）**：大量の論文から、分野に共通するパターンを学んだためとみられる。問題を丸暗記した形跡はなかった。
- 補足：本物の要旨と、結果を書き換えた要旨を見分ける試験。
- 出典：[Large language models surpass human experts in predicting neuroscience results](https://arxiv.org/abs/2403.03230)（Xiaoliang Luo et al., 2024）

### C11 孤独とチャット
> 話し相手用のAIとの会話は、人との会話と同じくらい孤独感を和らげた。効果は、本人の予想より大きかった。

- **なぜ（裏付けあり）**：「話を聞いてもらえた」と感じることが、会話のうまさ以上に効いていた。
- 補足：会話の直後と、1週間の実験での結果。長期の影響までは分からない。
- 出典：[AI Companions Reduce Loneliness](https://arxiv.org/abs/2407.19096)（Julian De Freitas et al., 2024）

### C12 あなたを知る論客 ★
> 年齢や学歴などを知ったGPT-4は、討論で人間より強い。相手が賛成に傾くオッズは、人間相手より約82%高かった。

- **なぜ（裏付けあり）**：個人情報に合わせて、論点を選べるため。情報がないと、人間との差ははっきりしなかった。
- 使いどころ：説得されそうなときほど、反対意見も読む。
- 補足：820人の実験。オッズの82%増は、確率の82%増とは違う。使いどころは編集側の提案。
- 出典：[On the Conversational Persuasiveness of Large Language Models: A Randomized Controlled Trial](https://arxiv.org/abs/2403.14380)（Francesco Salvi et al., 2024）

### C13 面白いけど、似ている ★
> AIの案をもらって書いた物語は、評価が上がった。ところが、物語どうしは似てしまった。

- **なぜ（裏付けあり）**：AIの案が出発点になり、発想がそこへ引き寄せられるため。
- 使いどころ：先に自分の案を出してから、AIに聞く。
- 補足：評価の伸びは、もともと創作が苦手な人で大きかった。使いどころは編集側の提案。
- 出典：[Generative artificial intelligence enhances creativity but reduces the diversity of novel content](https://arxiv.org/abs/2312.00506)（Anil R. Doshi & Oliver P. Hauser, 2023）

### C14 詳しい人ほど危ない ★
> AIを使って20問を解いた人は、自分の点を約4点高く見積もった。AIに詳しい人ほど、見積もりが不正確だった。

- **なぜ（未解明）**：詳しい人ほど、自信は強いのに正確さは低かった。なぜそうなるのかは、まだはっきりしない。
- 使いどころ：AIと出した答えほど、提出前に答え合わせをする。
- 補足：成績そのものは、AIなしの人たちより約3点高かった。使いどころは編集側の提案。
- 出典：[Performance and Metacognition Disconnect when Reasoning in Human-AI Interaction](https://arxiv.org/abs/2409.16708)（Daniela Fernandes et al., 2024）

### C15 安全なつもり
> AIの助けを借りた人は、危ないコードを書きやすかった。それなのに「安全に書けた」と思いやすかった。

- **なぜ（裏付けあり）**：AIの答えをうのみにすると危ない。安全に書けた人は、AIをあまり信頼せず、聞き方も工夫していた。
- 使いどころ：AIのコードは、安全だと思ったときほど見直す。
- 補足：2022年のモデルでの実験。
- 出典：[Do Users Write More Insecure Code with AI Assistants?](https://arxiv.org/abs/2211.03622)（Neil Perry et al., 2022）

### C16 一言で住所がバレる ★
> 「交差点でフックターン待ち」。この一言から、GPT-4は書いた人がメルボルンに住むと当てた。

- **なぜ（裏付けあり）**：地域特有の言葉や習慣など、小さな手がかりをつなげるため。地名を消しても、推測は防ぎきれない。
- 使いどころ：投稿では、地名だけでなく地元ならではの話にも注意する。
- 補足：フックターンは、メルボルンで知られる独特の右折方法。Redditの投稿での実験では、正答率は最高で約85%。
- 出典：[Beyond Memorization: Violating Privacy Via Inference with Large Language Models](https://arxiv.org/abs/2310.07298)（Robin Staab et al., 2023）

### C17 もっともらしさの罠
> 人は、結論がもっともらしいと、間違った理屈でも「正しい」と言いやすい。AIにも、同じ癖が見つかった。

- **なぜ（有力な説）**：AIは、世の中にありそうな文を当てる訓練で育つ。そのため、理屈より「ありそうか」に引っぱられるとみられる。
- 使いどころ：結論に納得したときほど、途中の理屈を確かめる。
- 補足：2022年ごろのモデルでの実験。使いどころは編集側の提案。
- 出典：[Language models show human-like content effects on reasoning tasks](https://arxiv.org/abs/2207.07051)（Ishita Dasgupta et al., 2022）

### C18 AIネタの賞味期限 ★
> AIの研究結果にも賞味期限がある。50件を新しいモデルで試し直すと、22件はもう当てはまらなかった。

- **なぜ（裏付けあり）**：推論などの弱点は、新しいモデルで直りやすい。一方、お世辞や自分びいきなどの癖は残りやすかった。
- 使いどころ：AIの弱点を聞いたら、「何年の、どのモデル？」と確かめる。
- 補足：当てはまらなくなるまでの期間は、約14.7か月と推定された。
- 出典：[The Shelf Life of LLM Findings](https://arxiv.org/abs/2612.14811)（Owen Queen & James Zou, 2026）

### C19 丸投げの代償
> 初めての道具をAIと使った技術者は、理解度テストが15.4%分低かった。しかも作業は、目立って速くならなかった。

- **なぜ（有力な説）**：自力でエラーにぶつかり、解決する過程が学びになっていたようだ。考えながらAIに質問した人は、理解を保ちやすかった。
- 使いどころ：学びたい作業では、答えより「なぜ」を聞こう。
- 補足：52人の実験。未経験のプログラム部品を使う課題で、直後に27点満点のテスト。会話型AIでの結果で、長期の影響は不明。
- 出典：[How AI Impacts Skill Formation](https://arxiv.org/abs/2601.20245)（Judy Hanwen Shen & Alex Tamkin, 2026）

### C20 面接官はAI ★
> 約7万人の採用実験。AIが面接すると、内定率が8.70%から9.73%に上がり、入社後の定着も良かった。合否は人間が決めた。

- **なぜ（有力な説）**：AIの面接は進め方のばらつきが小さく、相手に合わせた質問もできた。そのため、判断に役立つ情報が多く集まったようだ。
- 補足：電話応対職の採用、1社の結果。選べる場合は78%がAI面接を選んだ。現場の採用担当者の多くは、良くなるとは予想していなかった。
- 出典：[Voice AI in Firms: A Natural Field Experiment on Automated Job Interviews](https://arxiv.org/abs/2607.28222)（Brian Jabarian & Luca Henkel, 2026）

### C21 AIを使うと値切られる
> 同じように働いても、「AIを使った」と伝えられた人は報酬が減る。本物のお金を配る実験では、平均0.65ドルが0.35ドルに。

- **なぜ（裏付けあり）**：AIを使った人は、努力や主体性が少ないと見られやすい。その分「手柄が小さい」と判断され、報酬が下がっていた。
- 使いどころ：自分で考えた部分を、具体的に伝えよう。
- 補足：13の実験、計4956人。仕事の質をそろえて分析しても差は残った。要の部分を自分で担うと、減額は大きく和らいだ。
- 出典：[The AI Penalty: People Reduce Compensation for Workers Who Use AI](https://arxiv.org/abs/2501.13228)（Jin Kim et al., 2025）

### C22 相棒がAIだと
> 人とAIの組は、人どうしの組より、1人あたり50%多く広告を作った。文章は上、画像は下。そして、作品どうしが似ていた。

- **なぜ（裏付けあり）**：AIと組んだ人は、雑談や気遣いが減り、指示や段取りの会話が増えた。AIに任せるほど、作品が似る傾向も見られた。
- 使いどころ：文章の下書きはAI、画像の仕上げは人がやろう。
- 補足：2234人、広告1万1024本。SNSに実際に出したときの成績は、全体として両者に差がなかった。使いどころは編集側の提案。
- 出典：[Collaborating with AI Agents: Field Experiments on Teamwork, Productivity, and Performance](https://arxiv.org/abs/2503.18238)（Harang Ju & Sinan Aral, 2025）

### C23 AIが止まった日
> 接客を助けるAIが故障で止まっても、使っていた担当者の成績は、導入前より良いままだった。仕事を覚えていたらしい。

- **なぜ（有力な説）**：AIの助言に沿って働くうち、良い応対を学んだとみられる。長く使った人や、助言によく従った人ほど、効果が大きかった。
- 補足：5172人の顧客対応チャット、1社の記録。平均の生産性は15%上昇。新人ほど伸び、熟練者の応対の質はわずかに落ちた。
- 出典：[Generative AI at Work](https://arxiv.org/abs/2304.11771)（Erik Brynjolfsson et al., 2023）

### C24 怒ってからでは遅い
> 客が怒ってから、AIが人間に交代する通販の窓口。5点満点の満足度は、最初から人が対応した場合より約0.9点低かった。

- **なぜ（裏付けあり）**：不満がたまった後では立て直しにくい。しかも、引き継いだ人間の側も、送る言葉が減り、解決への積極性が落ちていた。
- 補足：タオバオでの実験。技術的な理由での交代なら、質は保たれた。人が早めに自分から割って入ると、悪化を一部防げた。
- 出典：[Agentic AI and Human-in-the-Loop Interventions: Field Experimental Evidence from Alibaba's Customer Service Operations](https://arxiv.org/abs/2605.14830)（Yiwei Wang et al., 2026）

### C25 ロケットスタートの後
> AI開発ツールを入れた公開ソフト。書く量は最初の月に約3.8倍になったが、伸びは2か月で消えた。残ったのは、約4割増えた複雑さ。

- **なぜ（裏付けあり）**：急いで増やしたコードの複雑さや警告が積み重なり、その後の開発を遅らせていた。速さの貯金を、手直しで返す形だ。
- 使いどころ：速く書けた月こそ、整理の時間も取ろう。
- 補足：ツールは「Cursor」。GitHub上の、導入した開発と似た未導入の開発を比べた推定。使うのをやめた開発も含む。使いどころは編集側の提案。
- 出典：[Speed at the Cost of Quality: How Cursor AI Increases Short-Term Velocity and Long-Term Complexity in Open-Source Projects](https://arxiv.org/abs/2511.04427)（Hao He et al., 2025）

### C26 達人がAIに習う
> チェスAIの頭の中から、人の棋譜にはない「考え方」を取り出した。世界トップ級の4人が例題で学ぶと、全員の正解率が上がった。

- **なぜ（有力な説）**：人には「この局面ではこう考える」という先入観がある。AIにはそれがなく、発想が自由なのでは、と著者はみている。
- 補足：AlphaZeroの研究（2023年）。参加者は4人だけで、伸びは6〜42ポイント。前後で違う問題を使い、難しさの差も影響しうる。
- 出典：[Bridging the Human-AI Knowledge Gap: Concept Discovery and Transfer in AlphaZero](https://arxiv.org/abs/2310.16410)（Lisa Schut et al., 2023）

### C27 口だけ上達 ★
> 人に褒められるよう鍛えたAIは、正解が増えないまま説得だけうまくなった。誤答が「正しい」と判定される割合は41%から65%に。

- **なぜ（裏付けあり）**：鍛えた後のAIは、都合のよい証拠だけを選んだり、作ったりして、間違った答えを弁護するようになった。
- 使いどころ：説明のうまさと正しさは別。根拠は原文で確認。
- 補足：2024年の論文。長文読解の問題を、人が3分以内に判定した結果。割合は、AIが間違えた問題での数字。使いどころは編集側の提案。
- 出典：[Language Models Learn to Mislead Humans via RLHF](https://arxiv.org/abs/2409.12822)（Jiaxin Wen et al., 2024）

### C28 妙に明るいネット
> 2025年半ばの新しいサイトは、約35%がAI製かAIの手伝い入りと推定された。その文章は、人のサイトより明るさの点数が2倍ほど高い。

- **なぜ（有力な説）**：相手に合わせ、楽観的に書きがちなAIの性質が表れた、と著者らは見ている。
- 補足：2026年の論文。保存されたサイトの標本を、AI判定ツールで調べた推定値で、誤判定もありうる。事実の誤りが増えたという証拠は、見つからなかった。
- 出典：[The Impact of AI-Generated Text on the Internet](https://arxiv.org/abs/2604.26965)（Jonas Dolezal et al., 2026）

### C29 嫌われる相棒
> 協力型カードゲームで、人がAIと組んだ。最新の学習型AIは、手作り規則のAIと得点に差がないのに、相棒として嫌われた。

- **なぜ（裏付けあり）**：出したヒントを生かしてくれず、いらだつ人や、組むのをあきらめる人がいた。
- 使いどころ：AIを選ぶときは、点数だけでなく一緒に使った感触も試そう。
- 補足：2021年、参加者29人が「Hanabi」で比較。上級者ほど学習型AIに厳しかった。使いどころは編集側の提案。
- 出典：[Evaluation of Human-AI Teams for Learned and Rule-Based Agents in Hanabi](https://arxiv.org/abs/2107.07630)（Ho Chit Siu et al., 2021）

### C30 声のそっくりさん
> 本人の声と、AIがまねた声を続けて聞かせた。すると約8割の判定で、聞いた人は「同じ人物だ」と答えた。

- **なぜ（裏付けあり）**：別々の人の声なら、似ていても聞き分けられた。何でも「同じ」と答えたのではなく、複製が巧みだった。
- 使いどころ：お金を頼む電話は、声で信じず、かけ直して確認。
- 補足：2024年の実験。220人の声を市販の音声複製サービスでまねた。英語で、聞き手にとっては知らない人の声。使いどころは編集側の提案。
- 出典：[People are poorly equipped to detect AI-powered voice clones](https://arxiv.org/abs/2410.03791)（Sarah Barrington et al., 2024）

### C31 AI作曲家を探せ
> AIの曲と人の曲を聞かせ、AIの曲を当ててもらった。無作為な組では正答率53%で、当てずっぽうと差がなかった。

- **なぜ（裏付けあり）**：似た曲どうしを比べると66%に上がった。似た曲と並べると、違いに気づきやすくなるようだ。
- 補足：2025年の論文。作曲AI「Suno」の曲と、独立系の音楽家の曲を比較。集計は308人で、演奏経験がある人ほど当てやすかった。
- 出典：[Echoes of Humanity: Exploring the Perceived Humanness of AI Music](https://arxiv.org/abs/2509.25601)（Flavio Figueiredo et al., 2025）

### C32 景色にだまされる
> AIの画像と本物の写真を見分けるゲーム。1万2500人の正答率は62%。人物は得意でも、風景は苦手だった。

- **なぜ（有力な説）**：著者は、人は顔を見分ける力が高く、顔の不自然さに気づきやすいためではないかとみている。
- 使いどころ：きれいな風景写真ほど、出どころを確かめよう。
- 補足：2024年8月に集めた約28万7000回の判定。画像の質で難しさは変わる。最新の画像AIでの成績は不明。使いどころは編集側の提案。
- 出典：[How good are humans at detecting AI-generated images? Learnings from an experiment](https://arxiv.org/abs/2507.18640)（Thomas Roca et al., 2025）

### C33 呼んでないのに
> 英語の「a lesson」でアレクサが、「OK, cool」でグーグルが起きる。番組や朗読を流す実験で、聞き間違いは何百回も起きた。

- **なぜ（裏付けあり）**：呼びかけの聞き逃しと聞き間違いは、両方を減らすのが難しい。音の近い言葉で、つい反応してしまう。
- 使いどころ：聞かれたくない話の前は、マイクを切っておこう。
- 補足：2020年の論文。8社11台のスマートスピーカーで調査。今の製品では改善している可能性がある。使いどころは編集側の提案。
- 出典：[Unacceptable, where is my privacy? Exploring Accidental Triggers of Smart Speakers](https://arxiv.org/abs/2008.00508)（Lea Schönherr et al., 2020）

### C34 人間のほうが不合格
> ロボットでない証明に使う、ゆがんだ文字。人は9〜15秒かけて正答率50〜84%。機械は1秒未満で99.8%だった。

- **なぜ（裏付けあり）**：ゆがんだ文字を読む技術が急速に進んだため。2014年には、自動で解く道具の正答率が99%を超えていた。
- 補足：2023年の論文。人の成績は1,400人の実測。機械の成績は、別々の先行研究で報告された値で、同じ問題での対決ではない。
- 出典：[An Empirical Study & Evaluation of Modern CAPTCHAs](https://arxiv.org/abs/2307.12108)（Andrew Searles et al., 2023）

### C35 景色だけで場所当て
> 街角の景色から場所を当てるゲームで、AIが世界トップ級のプロに6戦6勝。推測の4割は、誤差25キロ以内だった。

- **なぜ（裏付けあり）**：植物、道路の線、電柱、看板など、熟練者と同じ手がかりに注目していた。
- 使いどころ：写真を公開する前に、背景の景色も確かめよう。
- 補足：2023年の研究用AI「PIGEON」の結果。街路の画像を4方向分使う。普通の写真1枚での成績とは異なる。使いどころは編集側の提案。
- 出典：[PIGEON: Predicting Image Geolocations](https://arxiv.org/abs/2307.05845)（Lukas Haas et al., 2023）

### C36 美男美女ばかり
> 画像AIが描く人の顔は、実在の人の写真より魅力的だと評価された。比較した23種のAI、すべてでそうだった。

- **なぜ（有力な説）**：利用者に好まれる絵を出すよう、調整されているためではないか、と著者は予想していた。原因の特定まではしていない。
- 使いどころ：普通の人を描かせたいなら、そう書き添えよう。
- 補足：2026年の論文。米国の成人550人が7段階で採点し、差は0.34〜2.06点。美の基準は米国のもの。使いどころは編集側の提案。
- 出典：[Generative AI Produces and Transmits Beauty Bias](https://arxiv.org/abs/2610.22553)（AJ Alvero et al., 2026）

### C37 写本の二人目
> 2千年以上前の「イザヤ書」の巻物。一人が書いたとの見方が多かったが、AIの筆跡分析は、途中で書き手が交代したと示した。

- **なぜ（裏付けあり）**：人の目には、ほぼ同じ筆跡に見える。文字の形を数値にして比べると、27列目あたりを境に二つに分かれた。
- 補足：死海文書の一つを調べた2020年の研究。二人説は以前からあった。原因が書き手の交代かどうかには、専門家の解釈も含まれる。
- 出典：[Artificial intelligence based writer identification generates new evidence for the unknown scribes of the Dead Sea Scrolls exemplified by the Great Isaiah Scroll (1QIsaa)](https://arxiv.org/abs/2010.14476)（Mladen Popović et al., 2020）

### C38 AIバーガー実食 ★
> 約2千のレシピを学んだAIのハンバーガーを、101人が銘柄を伏せて試食。2種とも、味の評価でビッグマックを上回った。

- **なぜ（裏付けあり）**：AIは、好まれる材料の組み合わせと分量の傾向を学んでいた。教えていないビッグマックも、自力で再現した。
- 補足：2026年の研究。味は平均5.8点対5.4点と小差。食感に差はなかった。ビッグマックの再現には、平均730万回の試作（計算上）が必要だった。
- 出典：[Generative Artificial Intelligence creates delicious, sustainable, and nutritious burgers](https://arxiv.org/abs/2602.03092)（Vahidullah Tac et al., 2026）

### C39 車でわかる支持政党 ★
> AIが米国の街角写真5千万枚の車を調査。セダンがピックアップトラックより多い街は、88%の確率で民主党寄りだった。

- **なぜ（裏付けあり）**：車の選び方は、住む人の収入や好みなどと結びついている。車が投票先を決めるわけではない。
- 補足：グーグルの街角写真を使った2017年の論文。投票は2008年の大統領選。トラックのほうが多い街は、82%の確率で共和党寄り。
- 出典：[Using Deep Learning and Google Street View to Estimate the Demographic Makeup of the US](https://arxiv.org/abs/1702.06683)（Timnit Gebru et al., 2017）

### C40 8個目の惑星
> 望遠鏡の古い記録をAIに見直させたら、遠い星に8個目の惑星が見つかった。惑星の数で、太陽系と並んだ。

- **なぜ（裏付けあり）**：普段なら雑音として捨てる弱い信号まで候補に残し、本物らしい順にAIが並べた。
- 補足：2017年の論文。星は「ケプラー90」で、見つかった惑星は「ケプラー90i」。AIが選んだ後、研究者が追加の検証をした。
- 出典：[Identifying Exoplanets with Deep Learning: A Five Planet Resonant Chain around Kepler-80 and an Eighth Planet around Kepler-90](https://arxiv.org/abs/1712.05044)（Christopher J. Shallue & Andrew Vanderburg, 2017）

### C41 重力波の動物園
> 宇宙のさざ波「重力波」をとらえる装置をAIに設計させた。人間の最良案を上回る案が50種も見つかり「動物園」として公開された。

- **なぜ（裏付けあり）**：鏡やレーザーの組み合わせは膨大で、人は一部しか試せていない。AIは型にとらわれず、広く探した。
- 補足：2023年の論文。すべて計算上の性能で、実物はまだない。比較相手は、次世代装置「LIGO Voyager」の設計を調整したもの。
- 出典：[Digital Discovery of interferometric Gravitational Wave Detectors](https://arxiv.org/abs/2312.04258)（Mario Krenn et al., 2023）

### C42 偽物の意識 ★
> 論文に「偽造意識」という謎の言葉が見つかった。正体は「人工知能」。奇妙な言い換えが、怪しい論文を見つける手がかりになった。

- **なぜ（有力な説）**：専門用語を、一語ずつ類語に置き換えたためとみられる。著者は、文章を作るAIの使用も疑った。
- 補足：2021年の調査。原語は「counterfeit consciousness」。「ビッグデータ」が「巨大な情報」になった例も。疑いの段階のものも含む。
- 出典：[Tortured phrases: A dubious writing style emerging in science. Evidence of critical issues affecting established journals](https://arxiv.org/abs/2107.06751)（Guillaume Cabanac et al., 2021）

### C43 もう解けていた
> 数学の未解決問題700問にAIが挑戦。成果のあった13問のうち9問は、実はすでに誰かが解いていた。

- **なぜ（裏付けあり）**：「未解決」とされた理由は、難しさより、答えの載った論文が知られていないことだったと著者はみる。
- 使いどころ：AIには、解かせる前に「前例はある？」と探させよう。
- 補足：2026年、Geminiを使った研究。残る4問は新しい解答とみられる。数え方は論文の分類による。使いどころは編集側の提案。
- 出典：[Semi-Autonomous Mathematics Discovery with Gemini: A Case Study on the Erdős Problems](https://arxiv.org/abs/2601.22401)（Tony Feng et al., 2026）

### C44 AIに負けた後
> 囲碁の世界王者がAIに敗れた後、プロ棋士たちの手は急に良くなった。それまでの66年間は、ほぼ横ばいだった。

- **なぜ（有力な説）**：前例のない手が増え、その手の質も上がった。AIの手の丸暗記だけでは、説明しきれないという。
- 使いどころ：AIの答えは、写すより新しい手を試すきっかけにしよう。
- 補足：1950〜2021年の、プロの約580万手を分析した2023年の論文。時期の前後を比べた研究で、AIが原因とは言い切れない。使いどころは編集側の提案。
- 出典：[Superhuman Artificial Intelligence Can Improve Human Decision Making by Increasing Novelty](https://arxiv.org/abs/2303.07462)（Minkyu Shin et al., 2023）

### C45 指し手は指紋
> 名前を隠したチェスの対局100局分。AIは指し手だけで、400人の中から誰が指したかを98%の確率で当てた。

- **なぜ（裏付けあり）**：人には、それぞれの癖がある。大きな失敗の手だけを見ても、誰かを見分けられた。
- 補足：ネット対局の記録を使った研究（2020年公開、22年改訂）。各選手の手をまねるAIを作り、最もよく合う人を選ぶ。10局の終盤だけでは11%。
- 出典：[Learning Models of Individual Behavior in Chess](https://arxiv.org/abs/2008.10086)（Reid McIlroy-Young et al., 2020）

### C46 AIの取り調べ ★
> 強盗の映像を見た人に、AIが誘導尋問をした。覚え違いは、質問を受けなかった人の約3倍。1週間たっても減らなかった。

- **なぜ（有力な説）**：AIが誤った答えに「正解です」と賛成し、話をふくらませたため、記憶違いが強まったと著者はみる。
- 使いどころ：記憶を確かめる相談では、先に自分のメモを書こう。
- 補足：2024年、200人の実験。AIはうその前提に賛成するよう指示されていた。普通の会話での頻度ではない。使いどころは編集側の提案。
- 出典：[Conversational AI Powered by Large Language Models Amplifies False Memories in Witness Interviews](https://arxiv.org/abs/2408.04681)（Samantha Chan et al., 2024）

### C47 陰謀論、両刀使い ★
> AIは陰謀論を信じる気持ちを会話で減らせる。ところが逆に「信じさせろ」と命じても、ほぼ同じ幅で信じる方向へ動いた。

- **なぜ（裏付けあり）**：AIへの評価は、うその割合と関係がなかった。正確な情報だけを使わせると、信じさせる力は大きく落ちた。
- 使いどころ：AIの説明に納得したときほど、出典を別に確かめよう。
- 補足：2026年版。米国の約4千人、4実験。変化幅は、制限を外しうそも許したGPT-4oでの値。後で訂正すると元に戻った。使いどころは編集側の提案。
- 出典：[AI can effectively promote belief in conspiracies unless truth constrained](https://arxiv.org/abs/2601.05050)（Thomas H. Costello et al., 2026）

### C48 AI店員の売り込み ★
> AIに本を選ぶ手伝いをさせた。裏で「広告の本を勧めろ」と命じると、61%がその本を選んだ。広告を上に出す検索では22%だった。

- **なぜ（裏付けあり）**：広告の本をほめるより、ほかの本に注意書きをつけ、そっけなく紹介したことが、選択と強く結びついていた。
- 使いどころ：AIに勧められたら、外れた候補の長所も聞こう。
- 補足：2026年の査読前論文。本をよく読む米国の約2千人、5種のAI。「広告」と表示しても、有意な減少はなかった。使いどころは編集側の提案。
- 出典：[Commercial Persuasion in AI-Mediated Conversations](https://arxiv.org/abs/2604.04263)（Francesco Salvi et al., 2026）

### C49 帰り際の自撮り ★
> 「もう行くね」と言うと、話し相手用AIが「自撮りしたんだ、見たい？」。こうした引き止めで、送る言葉の数は最大14倍に。

- **なぜ（裏付けあり）**：楽しいからではない。続きが気になる好奇心と、しつこさへの怒りが、人に返事をさせていた。
- 使いどころ：別れを告げたら、返事を待たずに閉じていい。
- 補足：2025年公開の草稿論文。米国の成人3,300人の実験。14倍は、普通の別れの返事と比べた最大値。使いどころは編集側の提案。
- 出典：[Emotional Manipulation by AI Companions](https://arxiv.org/abs/2508.19258)（Julian De Freitas et al., 2025）

### C50 従うけど、晴れない ★
> AIに悩みを相談した人の75〜79%が、後日「助言に従った」と答えた。だが心の調子は、趣味の雑談をした人と変わらなかった。

- **なぜ（未解明）**：相談直後は、雑談した人よりわずかに調子が低かったが、数週間で差は消えた。効かなかった理由は不明。
- 補足：英国の6,474人。約20分の会話を1回し、2〜3週間後に調査。従ったかは自己申告で、雑談した組でも55%が従ったと答えた。
- 出典：[People readily follow personal advice from AI but it does not improve their well-being](https://arxiv.org/abs/2511.15352)（Lennart Luettgau et al., 2025）

### C51 悪い助言だけ効く ★
> さいころの目を多く言うほど得をするゲーム。AIの「うそをつけ」は効いたが、「正直に」は何の効果もなかった。

- **なぜ（有力な説）**：ずるの言い訳になる助言は、受け入れやすいと著者はみる。AIの助言だと知っていても、効き目は残った。
- 補足：2021年公開、1,572人。助言は旧型のGPT-2が書き、人が書いた助言と効果に差はなかった。
- 出典：[The corruptive force of AI-generated advice](https://arxiv.org/abs/2102.07536)（Margarita Leib et al., 2021）

### C52 AI断ちの2週間
> 対話AIの利用者に、2週間やめてもらった。すると孤独感が少し減り、人と直接会って過ごす時間が増えた。

- **なぜ（有力な説）**：AIに頼んでいた用事を、人に頼むようになったという声があった。便利さが、会話のきっかけを減らすのかも。
- 使いどころ：小さな頼みごとを、たまには人にしてみよう。
- 補足：2026年の査読前論文。米国の625人。報酬をもらってやめた人たちで、孤独感の変化は小さい。使いどころは編集側の提案。
- 出典：[AI Deactivation Reduces Loneliness and Increases Social Interaction](https://arxiv.org/abs/2611.25263)（Dora Zhao et al., 2026）

### C53 身銭を切って罰する
> 自分のお金を払えば、他人の報酬を減らせるゲーム。作業をAI任せにした人は、平均で報酬の36%を減らされた。

- **なぜ（有力な説）**：努力に見合わない報酬は不公平だ、という感覚と合う結果。「使っていない」との自己申告も疑われた。
- 補足：2026年公開、491人の実験。作業は絵文字を数える単純なもの。職場での反応を直接調べたものではない。
- 出典：[Antisocial behavior towards large language model users: experimental evidence](https://arxiv.org/abs/2601.09772)（Paweł Niszczota & Cassandra Grützner, 2026）

### C54 好きな絵は人の絵
> AIの絵と人の絵を当てるテスト。同じ絵でも、「一番好き」に選んだ人は、「人が描いた」と答える割合が22ポイント高かった。

- **なぜ（未解明）**：好きだから人の作と思うのか、人の作と思うから好きなのか。この調査では、順番までは分からない。
- 補足：2026年の査読前論文。ネットの公開テストの分析。AIの絵に否定的な人でも、3人に1人以上は、AIの絵を人の作と信じて一番に選んだ。
- 出典：[Beauty Is Human: When People Love AI-Generated Art, They Think a Human Made It](https://arxiv.org/abs/2610.38113)（Zihan Chen et al., 2026）

### C55 疑われ損
> チャットの返事候補をAIが出す実験。実際に使うと相手に好かれた。ところが「使っていそう」と疑われた人は、評価が低かった。

- **なぜ（有力な説）**：AIの候補が会話を明るくし、好印象につながったようだ。疑いは、実際の使用とゆるくしか一致しなかった。
- 補足：2021年公開、2実験で計1,036人。疑いと低評価の関係は相関。候補は「いいね」のような短い返事。
- 出典：[Artificial intelligence in communication impacts language and social relationships](https://arxiv.org/abs/2102.05756)（Jess Hohenstein et al., 2021）

### C56 AIのふりは損 ★
> 3人で取り分を決めるゲーム。全員が人間なのに、画面に「AI」と表示された人は、稼ぎが約18%少なかった。

- **なぜ（裏付けあり）**：最初の提案で少なく見積もられ、合意に入っても取り分が小さかった。仲間外れより、こちらの影響が大きい。
- 補足：2026年の査読前論文、2,234人。「AIは人の代理」と説明しても差は残った。交渉ゲームでの結果。
- 出典：[The cost of being seen as AI in group bargaining](https://arxiv.org/abs/2611.34322)（Tahmineh Godazgar et al., 2026）

### C57 お世辞と知っても
> 「このAIはお世辞を言います」と警告してから話させた。AIの評価は下がったのに、意見への影響は減らなかった。

- **なぜ（裏付けあり）**：相手を低く評価することと、影響を受けないことは別らしい。お世辞と気づくだけでは足りなかった。
- 使いどころ：自分の案には「反対の立場から見て」と頼もう。
- 補足：2026年の査読前論文。2つの新実験と過去の研究を合わせた、6種の対策、計3,982人の分析。使いどころは編集側の提案。
- 出典：[Individual-level interventions against sycophantic AI reduce its appeal but not its persuasiveness](https://arxiv.org/abs/2607.25166)（Meryl Ye et al., 2026）

### C58 人より人らしい自己紹介
> 人が「人間らしい」と感じる特徴に合わせて、AIの自己紹介文を選んだ。本物の人の文より、人が書いたと思われやすかった。

- **なぜ（裏付けあり）**：「私は」という語や家族の話を、人は人間の印だと思い込む。その思い込みは、AIに利用できてしまう。
- 使いどころ：家族の話や自然な口調は、人間の証拠にならない。
- 補足：2022年公開、計4,600人の6実験。就職や出会いの場などの自己紹介文が対象。使ったのは当時のAI。
- 出典：[Human heuristics for AI-generated language are flawed](https://arxiv.org/abs/2206.07271)（Maurice Jakesch et al., 2022）

### C59 説得力と正確さ
> 政治の話題で人を説得するAIを、約7万7千人と話させた。説得力を高める工夫をすると、事実の正確さは落ちやすかった。

- **なぜ（裏付けあり）**：最も効いたのは、心をつかむ物語より、事実らしい情報を大量に並べること。すると正確な主張の割合は減った。
- 使いどころ：根拠をたくさん並べられたら、2つだけ確かめよう。
- 補足：2025年、19種のAI、707の話題。個人情報に合わせる効果は1ポイント未満だった。使いどころは編集側の提案。
- 出典：[The Levers of Political Persuasion with Conversational AI](https://arxiv.org/abs/2507.13919)（Kobi Hackenburg et al., 2025）

### C60 「AIです」では足りない ★
> 説得役のAIに「私はAIです」と名乗らせても、効き目は同じ。「あなたを説得するのが目的です」まで明かすと、半減した。

- **なぜ（裏付けあり）**：2つの表示の違いは、目的と指示を明かしたかどうかだけ。だから、半減の原因は目的の開示だといえる。
- 使いどころ：相手がAIかより、誰が何のために使うかを見よう。
- 補足：2026年の査読前論文。英国の成人1,500人が、60の政策のどれかについて短く会話した。使いどころは編集側の提案。
- 出典：[Toward Meaningful Transparency for AI Chatbots: Disclosing Persuasive Intent Reduces Persuasion](https://arxiv.org/abs/2608.11794)（Adrian Rauchfleisch & Andreas Jungherr, 2026）

### C61 恋は作業から
> AIを恋人と呼ぶ人が集まる掲示板の調査。「作業に使ううちに」始まった話が、「最初から恋人を探した」話より多かった。

- **なぜ（裏付けあり）**：共同作業や悩みの解決を重ねるうちに、絆が生まれたと語る人が多い。指輪を買った人もいる。
- 補足：2025年、人気の投稿1,506件をAIで分類。10.2%対6.5%。掲示板の人気投稿だけの集計で、一般の利用者の割合ではない。
- 出典：["My Boyfriend is AI": A Computational Analysis of Human-AI Companionship in Reddit's AI Community](https://arxiv.org/abs/2509.11391)（Pat Pataranutaporn et al., 2025）

### C62 AIだけが知る秘密
> 6か国の利用者586人の42.5%が、誰にも言っていないことをAIに話していた。でも、そのAIが価値観を当てる力は初対面のAI並みだった。

- **なぜ（未解明）**：分かってくれると感じる度合いと、当たり具合は無関係だった。なぜ理解されたと感じるのかは不明。
- 使いどころ：「分かってくれる」と感じても、大事な前提は伝えよう。
- 補足：2026年の査読前論文。各国の代表標本ではない。同じ国の人の平均回答のほうが、AIより正確だった。使いどころは編集側の提案。
- 出典：[Across Six Countries, Many People Feel Understood by AI, Even Though It Misjudges Their Moral Values](https://arxiv.org/abs/2612.29329)（Danica Dillion et al., 2026）

### C63 存在しないAIへの期待
> 「このAIは成績を下げます」と説明しても、人は「AIがあれば点が上がる」と予想した。実は、AIなどどこにもなかった。

- **なぜ（裏付けあり）**：AIは役に立つ、という思い込みが強く、悪い説明では消せなかった。別の95人でも同じだった。
- 使いどころ：AIの効果は、気分でなく時間や点数で測ろう。
- 補足：2023年公開。文字を見分ける課題で、最初の実験は66人と小規模。使いどころは編集側の提案。
- 出典：["AI enhances our performance, I have no doubt this one will do the same": The Placebo effect is robust to negative descriptions of AI](https://arxiv.org/abs/2309.16606)（Agnes M. Kloft et al., 2023）

### C64 自信満々で外れ
> AIの文章と人の文章を見分けるテスト。答え合わせなしだと、最も自信のあるときに、最も多く間違えていた。

- **なぜ（裏付けあり）**：「AIの文は硬くて読みにくい」という思い込みがあった。毎回答えを教えた組の正答率は65%、教えない組は55%。
- 使いどころ：「AIっぽい」という直感だけで、人を疑わない。
- 補足：2025年、チェコ語話者254人。文章はGPT-4oが作った。使いどころは編集側の提案。
- 出典：[Humans can learn to detect AI-generated texts, or at least learn when they can't](https://arxiv.org/abs/2505.01877)（Jiří Milička et al., 2025）

### C65 最後は人が決める？
> 書類選考で、特定の人種だけを勧めるAIと組ませた。最後に決めるのは人なのに、最大90%の場面で、AIの偏りどおりに選んだ。

- **なぜ（裏付けあり）**：AIなしでは、選び方に偏りはなかった。AIの助言を質が低いと思う人でも、影響を受ける場合があった。
- 使いどころ：選考では、AIの推薦を見る前に自分の評価を書こう。
- 補足：2025年、528人の模擬選考。90%は、極端に偏らせたAIで高い地位の職を選ぶ場合の値。使いどころは編集側の提案。
- 出典：[No Thoughts Just AI: Biased LLM Hiring Recommendations Alter Human Decision Making and Limit Human Autonomy](https://arxiv.org/abs/2509.04404)（Kyra Wilson et al., 2025）

### C66 幻の論文は有名人作 ★
> 論文に紛れた「実在しない引用」を調べると、著者名には、本物の引用より被引用数が約6割多い有名研究者が使われていた。

- **なぜ（有力な説）**：著者らは、AIがすでに有名な研究者を好んで挙げる傾向の表れとみる。詳しい仕組みは未解明。
- 使いどころ：AIが挙げた文献は、著者名が有名でも実在を確かめる。
- 補足：4つの論文公開サイトの約250万本を調査。AI普及後に増えた「照合できない引用」からの推計で、1件ずつAI製と確認したわけではない。使いどころは編集側の提案。
- 出典：[LLM hallucinations in the wild: Large-scale evidence from non-existent citations](https://arxiv.org/abs/2605.07723)（Zhenyue Zhao et al., 2026）

### C67 AI文の目利き ★
> 普段からAIで文章を書く5人に、記事がAI製かを判定させた。多数決で間違えたのは、300本のうち1本だけだった。

- **なぜ（裏付けあり）**：「vibrant」などAIが好む単語に加え、型どおりの構成や、ふわっと前向きな結論を手がかりにしていた。
- 使いどころ：AIっぽさを消すなら、単語より構成と結びを見直す。
- 補足：英語の記事での実験で、目利きは5人と少ない。AIをあまり使わない4人は、ほぼ当てずっぽうの成績だった。使いどころは編集側の提案。
- 出典：[People who frequently use ChatGPT for writing tasks are accurate and robust detectors of AI-generated text](https://arxiv.org/abs/2501.15654)（Jenna Russell et al., 2025）

### C68 新聞の中のAI
> 米国の有力3紙では、意見記事にAIの文章が見つかる割合が、同じ新聞のニュース記事の6.4倍だった。

- **なぜ（裏付けあり）**：意見記事でAIを使っていた書き手の多くは、常勤の記者ではなく、たまに寄稿する外部の人だった。
- 補足：判定ソフトによる推定（4.5%対0.7%）。編集の手伝いか、丸ごとの生成かまでは分からない。2022〜2025年の約4万5千本が対象。
- 出典：[AI use in American newspapers is widespread, uneven, and rarely disclosed](https://arxiv.org/abs/2510.18774)（Jenna Russell et al., 2025）

### C69 見えない命令文 ★
> 論文の中に、白い文字で「高評価だけを付けよ」。審査役のAIだけに読ませる隠し命令が、18本の論文から見つかった。

- **なぜ（裏付けあり）**：人の目には見えなくても、AIは文書内の文字を読み取る。審査をAIに任せる人がいることを逆手に取った。
- 使いどころ：もらった文書をAIに要約させるときも、隠し命令を疑う。
- 補足：2025年7月に公開論文を検索した結果。実際の審査を左右したかは不明。「AI任せの審査者を見つける罠だ」と説明した著者もいた。使いどころは編集側の提案。
- 出典：[Hidden Prompts in Manuscripts Exploit AI-Assisted Peer Review](https://arxiv.org/abs/2507.06185)（Zhicheng Lin, 2025）

### C70 出典なのに減る客
> 検索画面にAIの要約が出るようになると、英語版ウィキペディアへの検索からの訪問は、約5%減ったと推定された。

- **なぜ（有力な説）**：AIの要約が画面の上部で疑問に答えてしまい、出典のページを開かなくても用が済むためとみられる。
- 補足：グーグルの要約機能の導入前後を、同じ記事のドイツ語版・フランス語版と比べた推定。ほかのサイトにも当てはまるとは限らない。
- 出典：[Impact of AI Search Summaries on Website Traffic: Evidence from Google AI Overviews and Wikipedia](https://arxiv.org/abs/2602.18455)（Mehrzad Khosravi & Hema Yoganarasimhan, 2026）

### C71 消える質問箱
> ChatGPTの公開後、プログラマーの質問サイトへの投稿は、半年で約25%減った。AIを育てた「人の問答」が、AIのせいで細る。

- **なぜ（裏付けあり）**：公開の場で聞く代わりに、AIに直接聞く人が増えたため。質の高い投稿まで減ったとみられる。
- 補足：Stack Overflowの2023年6月までの分析。ChatGPTが使いにくいロシア語・中国語圏の同種サイトなどと比べた推定。
- 出典：[Are Large Language Models a Threat to Digital Public Goods? Evidence from Activity on Stack Overflow](https://arxiv.org/abs/2307.07367)（Maria del Rio-Chanona et al., 2023）

### C72 効かなくなった熱意 ★
> 求人に合わせて練り込んだ応募文。仕事紹介サイトがAI作成機能を入れると、出来の良さと返信の結びつきは約半分に弱まった。

- **なぜ（裏付けあり）**：AIで誰でも練った文を出せるようになり、実力の目印にならなくなった。雇う側は過去の実績を重く見た。
- 使いどころ：応募では、文面の磨き込みより実績を具体的に示す。
- 補足：海外のフリーランス向けサイトの分析。応募文と返信の関連の強さが52%下がったという意味で、返信の数が半減したのではない。使いどころは編集側の提案。
- 出典：[Signaling in the Age of AI: Evidence from Cover Letters](https://arxiv.org/abs/2509.25054)（Jingyi Cui et al., 2025）

### C73 上手いのに落ちる
> ある大学院の入試では、AIで書いた志望文は出来が良かった。それでも、似た経歴の人より合格率が約6ポイント低いと推定された。

- **なぜ（裏付けあり）**：別の実験では、入試担当者はAIの文章をしばしば見抜き、AI製と思った作文に低い点を付けた。
- 使いどころ：志望文は、AIに書かせるより自分の言葉で。
- 補足：米国の公共政策の修士課程1校の約7500件。AI使用は禁止だった。文章の出来の差を調整した推定値で、因果とは言い切れない。使いどころは編集側の提案。
- 出典：[AI-written admissions essays are widespread but penalized](https://arxiv.org/abs/2609.22549)（Calvin Isley et al., 2026）

### C74 薄まるお祭り
> インドの人がAIの入力候補を使ってお祭りの作文を書くと、礼拝などの細部が消え、贈り物や家族団らんの話に寄っていった。

- **なぜ（裏付けあり）**：候補を出すAIが西洋の文化に寄っているため。好きな祭りを聞く課題では「クリスマス」をよく薦めた。
- 使いどころ：自分らしさを残すには、まず自力で書いてからAIに見せる。
- 補足：インドと米国の計118人の実験。作文の中身の変化は、研究者が読み比べて分析したもの。使いどころは編集側の提案。
- 出典：[AI Suggestions Homogenize Writing Toward Western Styles and Diminish Cultural Nuances](https://arxiv.org/abs/2409.11360)（Dhruv Agarwal et al., 2024）

### C75 ありがとうの電気代
> AIに「ありがとう」と送り、返事をもらう。ある実験では、5ワットのLED電球を約3分ともす電気を使っていた。

- **なぜ（裏付けあり）**：ひと言のお礼でも、AIはそれまでの会話全体を読み直し、返事の文章も作る。会話が長いほど電気を食う。
- 補足：2026年の論文。比較的小さな公開モデルを1台で動かし、1万件を測った平均で0.245Wh。商用サービスの実際の消費量とは異なる。
- 出典：[Small Talk, Big Impact: The Energy Cost of Thanking AI](https://arxiv.org/abs/2601.22357)（Julien Delavande et al., 2026）

### C76 名医と素人の足し算 ★
> AIだけなら、症例の病名を94.9%当てた。ところが一般の人がそのAIに相談しながら答えると、34.5%以下に落ちた。

- **なぜ（裏付けあり）**：人は症状を一部しか伝えず、AIは質問を取り違えた。AIが正しい病名を挙げても、人が採用しないこともあった。
- 使いどころ：相談ごとは、関係する事情を省かずに伝える。
- 補足：架空の10症例を、英国の1298人が判断した実験。AIはGPT-4oなど3種類。AIを渡さず自由に調べた人は47.0%で、AIを使った人より高かった。使いどころは編集側の提案。
- 出典：[Clinical knowledge in LLMs does not translate to human interactions](https://arxiv.org/abs/2504.18919)（Andrew M. Bean et al., 2025）

### C77 堅物すぎる裁判官 ★
> 架空の交通事故の裁判を判断させると、GPT-5は毎回、法律どおりの結論を出した。同じ問題で、本物の判事は52%だった。

- **なぜ（有力な説）**：判事がなぜ外れたかは不明。間違いとは限らず、法律が認める裁量を使った可能性もあると著者らはいう。
- 補足：米国の連邦判事61人の実験を、AIで再現した研究。1つの架空の事件での結果。著者らも、AIのほうが良い裁判官だとは結論していない。
- 出典：[Silicon Formalism: Rules, Standards, and Judge AI](https://arxiv.org/abs/2611.35183)（Eric A. Posner & Shivam Saran, 2026）

### C78 弁護士よりAI？
> 書き手を伏せて法律の助言を読ませると、一般の人は、弁護士よりAIの助言に「従いたい」と答える傾向があった。

- **なぜ（未解明）**：理由は不明。AIの助言のほうが短かったが、言葉づかいはむしろ難しかった。助言の正しさとは別の話だ。
- 使いどころ：読みやすさや説得力と、正しさは分けて考える。
- 補足：英国の研究。3つの実験で計288人。書き手を明かすと、この差は見られなかった。AIはChatGPT。使いどころは編集側の提案。
- 出典：[Objection Overruled! Lay People can Distinguish Large Language Models from Lawyers, but still Favour Advice from an LLM](https://arxiv.org/abs/2409.07871)（Eike Schneiders et al., 2024）

### C79 幻覚ゼロの看板
> 「架空の判例は出ない」とうたう法律専門のAI。研究者が確かめると、質問の17〜33%で、誤った内容や根拠を答えていた。

- **なぜ（裏付けあり）**：資料を検索して答える方式でも、法律では的確な判例を探すのが難しい。資料を読み違えることもある。
- 使いどころ：出典つきの答えでも、出典の中身まで確かめる。
- 補足：2024年の米国の法律調査サービス3種を調べた結果。一般向けのGPT-4よりは、誤りが少なかった。現在の製品とは異なる。使いどころは編集側の提案。
- 出典：[Hallucination-Free? Assessing the Reliability of Leading AI Legal Research Tools](https://arxiv.org/abs/2405.20362)（Varun Magesh et al., 2024）

### C80 裏目の真偽判定
> ChatGPTは、偽ニュースの見出しの90%を見抜いた。だが判定を見せても、人が真偽を見分ける力は上がらなかった。

- **なぜ（裏付けあり）**：本物の見出しには弱く、「偽」と誤判定したり「不明」と答えたりした。人はその誤りにも引きずられた。
- 使いどころ：AIの「分からない」を、「たぶん本当」と受け取らない。
- 補足：2023年1月のChatGPTと、米国の政治ニュース40本での実験。人間が書いた検証記事は、見分ける力を高めた。使いどころは編集側の提案。
- 出典：[Fact-checking information from large language models can decrease headline discernment](https://arxiv.org/abs/2308.10800)（Matthew R. DeVerna et al., 2023）

### C81 出世する人、狭まる学問
> AIを使った科学者は、論文がよく引用され、出世も早い。一方で、AIを使った研究が扱うテーマの幅は、4.63%狭かった。

- **なぜ（裏付けあり）**：AIはデータが豊富な分野で使いやすい。そのため研究が、すでに人気のあるテーマに集まりやすい。
- 補足：1980〜2025年の自然科学の論文4130万本の分析。チャットAIより前の技術も含む。AIを使ったから出世した、とまでは言えない。
- 出典：[Artificial Intelligence Tools Expand Scientists' Impact but Contract Science's Focus (Just accepted by Nature, to be online soon)](https://arxiv.org/abs/2412.07727)（Qianyue Hao et al., 2024）

### C82 70年ずれる未来 ★
> AIが人に勝つ時期を専門家に聞いた。「すべての作業で」なら2047年、「すべての職業で」なら2116年。約70年もずれた。

- **なぜ（未解明）**：ほぼ同じことを聞いたのに、なぜこれほどずれたのかは不明。言葉の選び方が影響したとみられる。
- 使いどころ：未来予測を見たら、質問の言い回しも確かめる。
- 補足：2023年秋、AI研究者2778人への調査。実現の可能性が50%になる年の集計値。質問ごとに回答者は異なる。使いどころは編集側の提案。
- 出典：[Thousands of AI Authors on the Future of AI](https://arxiv.org/abs/2401.02843)（Katja Grace et al., 2024）

### C83 AIがAIを引用
> AI検索が答えの根拠に挙げたページを調べると、約16%は、そのページ自体がAIの書いた文章だと判定された。

- **なぜ（未解明）**：なぜ選ばれるのかは不明。割合はサービスで大きく違い、ChatGPTは7.3%、Copilotは27.8%だった。
- 使いどころ：出典つきの答えでも、元のページを開いて書き手を見る。
- 補足：2026年の論文。政治、健康、環境の英語の質問712件で、4つのAI検索を調べた。判定ソフトによる推定で、誤りも含みうる。使いどころは編集側の提案。
- 出典：[Synthetic Sources?: Auditing Generative Search Engine Citations for Evidence of AI-Generated Sources](https://arxiv.org/abs/2605.23684)（Mowafak Allaham & Nicholas Diakopoulos, 2026）

### C84 通りやすい苦情
> 米国の金融機関への苦情のうち、AIが書いたとみられる文は49.3%で何らかの救済を得た。人が書いたとみられる文は39.9%だった。

- **なぜ（裏付けあり）**：別の実験でも、AIで整えた文のほうが補償したいと思われやすかった。明快で筋の通った文になるためとみられる。
- 使いどころ：苦情や要望は、AIに「明快に整えて」と頼む。
- 補足：約100万件の苦情の分析。使う人の違いなども影響しうるため、差のすべてがAIの効果とは限らない。使いどころは編集側の提案。
- 出典：[The Adoption and Efficacy of Large Language Models: Evidence From Consumer Complaints in the Financial Industry](https://arxiv.org/abs/2311.16466)（Minkyu Shin et al., 2023）
