# AIトリビア集（63件）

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
