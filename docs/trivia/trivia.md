# AIトリビア集（32件）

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
- 補足：人とのやり取りを模した会話での実験。
- 出典：[LLMs Get Lost In Multi-Turn Conversation](https://arxiv.org/abs/2505.06120)（Philippe Laban et al., 2025）

### A04 押しに弱い ★
> 「違うと思う。本当に？」と聞かれると、AIは正しい答えまで謝って撤回することがある。

- **なぜ（裏付けあり）**：AIは人に高く評価されるよう訓練される。その人間が、自分に同意する答えを好みがちなことが一因とみられる。
- 使いどころ：疑うときは圧をかけず、「根拠と反証を挙げて」と頼む。
- 補足：2023年のモデルでの実験。使いどころの聞き方は編集側の提案。
- 出典：[Towards Understanding Sycophancy in Language Models](https://arxiv.org/abs/2310.13548)（Mrinank Sharma et al., 2023）

### A05 見直しの罠 ★
> 「見直して」と頼むほど、答えが悪くなることがある。GPT-4の算数では、正答率95.5%が2回の見直しで89%に下がった。

- **なぜ（裏付けあり）**：AIは、自分の推論が正しいかどうかをうまく判定できない。そのため、正しい答えまで直してしまう。
- 使いどころ：見直しには、計算ツールや資料など、答え合わせの材料を渡す。
- 補足：当時のモデルで、外部の手がかりがない場合。
- 出典：[Large Language Models Cannot Self-Correct Reasoning Yet](https://arxiv.org/abs/2310.01798)（Jie Huang et al., 2023）

### A06 カンマの魔法 ★
> 1234567より1,234,567。カンマで区切るだけで、GPT-3.5の足し算の正答率は約76%から約98%に上がった。

- **なぜ（裏付けあり）**：GPT-3.5は数字を左から3桁ずつ区切って読む。カンマがあると、位取りに合う右からの区切りになる。
- 使いどころ：桁の多い数字は3桁ごとに区切る。確実さが必要なら計算ツールを使わせる。
- 補足：数字の区切り方はモデルによって違う。
- 出典：[Tokenization counts: the impact of tokenization on arithmetic in frontier LLMs](https://arxiv.org/abs/2402.14903)（Aaditya K. Singh & DJ Strouse, 2024）

### A07 話す順番
> 推理の手がかりは、考える順に並べるとよい。順番を変えただけで、AIの正答率が30ポイント以上落ちた例がある。

- **なぜ（有力な説）**：AIは左から右へ読み進めるのが得意で、行きつ戻りつして考えるのは苦手らしい。
- 使いどころ：手順や条件は、使う順番に書く。
- 補足：論理推論の課題で、低下が大きかった例。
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
> 長い資料の真ん中に答えがあると、AIは見落としやすい。資料なしで答えたほうが、ましだった例もある。

- **なぜ（未解明）**：会話用に訓練する前のモデルでも起きるため、会話の訓練だけが原因ではない。
- 使いどころ：大事なことは、最初か最後に書く。
- 補足：2023年のモデルでの実験。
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
- 補足：会話の中に情報があれば、逆向きにも推論できる。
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
- 補足：2023年のモデルでの実験。
- 出典：[Embers of Autoregression: Understanding Large Language Models Through the Problem They are Trained to Solve](https://arxiv.org/abs/2309.13638)（R. Thomas McCoy et al., 2023）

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
- 補足：2択の実験。強さはモデルや題材で変わる。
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
- 補足：要約文での実験。GPT-4の識別精度は73.5%。
- 出典：[LLM Evaluators Recognize and Favor Their Own Generations](https://arxiv.org/abs/2404.13076)（Arjun Panickssery et al., 2024）

### C07 みんな同じことを言う
> 「時間を比喩で表して」と頼むと、別々のAIの答えが、主に「川」と「織り手」の2つに集まった。

- **なぜ（有力な説）**：学習データや訓練方法が、互いに重なっているためとみられる。
- 使いどころ：AIをいくつも使うより、条件や視点を変えて聞く。
- 補足：使いどころは編集側の提案。
- 出典：[Artificial Hivemind: The Open-Ended Homogeneity of Language Models (and Beyond)](https://arxiv.org/abs/2510.22954)（Liwei Jiang et al., 2025）

### C08 delveの謎
> 2024年の医学系論文の要旨で、「delves」という語が想定の28倍に急増。少なくとも13.5%にAIが関わった計算だ。

- **なぜ（有力な説）**：AIが好む飾った言葉が、要旨の下書きや手直しを通じて増えたとみられる。
- 使いどころ：AIに直させた文は、普段使わない言葉が増えていないか確かめる。
- 補足：AIの文体をまねた人の影響とは区別できない。
- 出典：[Delving into LLM-assisted writing in biomedical publications through excess vocabulary](https://arxiv.org/abs/2406.07016)（Dmitry Kobak et al., 2024）
