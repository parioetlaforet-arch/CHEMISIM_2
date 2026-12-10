

    /* parioetlaforet@Gmail.com  M.morimoto   09_12_2026  */

const MOLECULE_DB = [

  {
    id: "H2O",
    formula: "H2O",
    name: "水 (Water)",
    geometry: "折れ線形 (結合角 104.5度)",
    signature: "H(O-1)|H(O-1)|O(H-1,H-1)",
    desc: "生命維持の基盤となる万能溶媒だ。酸素の非共有電子対が結合を104.5度に折り曲げたおかげで強い極性が生まれ、氷が水に浮くという稀有な物理特性を獲得している。",
    model3D: {
      atoms: [
        { type: "O", x: 0.00, y: -0.20, z: 0.00 },
        { type: "H", x: 0.76, y: 0.39, z: 0.00 },
        { type: "H", x: -0.76, y: 0.39, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },


{
    id: "H2",
    formula: "H2",
    name: "水素 (Hydrogen)",
    geometry: "直線構造 (二原子分子 / 単結合)",
    signature: "H(H-1)|H(H-1)",
    desc: "宇宙で最も多く存在する最も軽い分子だ。2つの水素原子が単結合（約436 kJ/mol）で結ばれており、燃焼すると水のみを生成するため次世代のクリーンエネルギーとして注目されている。",
    model3D: {
      atoms: [
        { type: "H", x: -0.37, y: 0.00, z: 0.00 },
        { type: "H", x: 0.37, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },

{
    id: "H2N",
    formula: "H2N",
    name: "アミノラジカル (Amidogen Radical)",
    geometry: "折れ線構造 (ラジカル中間体 / 結合角 約103°)",
    signature: "H(N-1)|H(N-1)|N(H-1,H-1)",
    desc: "アンモニアから水素原子が1つ脱離して生じる高反応性のフリーラジカル中間体だ。窒素原子に不対電子を1つ持ち、炭素骨格や他の分子と素早く結合してアミン類やアミノ酸前駆体を形成する重要な足がかりとなる。",
    model3D: {
      atoms: [
        { type: "N", x: 0.00, y: 0.20, z: 0.00 },
        { type: "H", x: -0.80, y: -0.43, z: 0.00 },
        { type: "H", x: 0.80, y: -0.43, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },

{
    id: "HO",
    formula: "HO",
    name: "ヒドロキシラジカル (Hydroxyl Radical)",
    geometry: "直線構造 (二原子ラジカル / O-H 約 0.97 Å)",
    signature: "H(O-1)|O(H-1)",
    desc: "水分子の熱分解や光解離によって生じる極めて反応性の高いラジカル中間体だ。強い酸化力を持ち、他の分子から水素を引き抜いたり有機骨格へ付加してアルコールやカルボン酸を生み出す起点となる。",
    model3D: {
      atoms: [
        { type: "O", x: -0.24, y: 0.00, z: 0.00 },
        { type: "H", x: 0.73, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "CH3",
    formula: "CH3",
    name: "メチルラジカル (Methyl Radical)",
    geometry: "平面三角形構造 (ラジカル中間体 / 結合角 約120°)",
    signature: "C(H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "メタンや炭化水素鎖の開裂によって生じる最も基本的な有機フリーラジカルだ。中心の炭素原子が平面三角形の配置をとり、アミノラジカルやヒドロキシラジカルと結合して有機化合物を成長させる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "H", x: 0.00, y: 1.08, z: 0.00 },
        { type: "H", x: -0.94, y: -0.54, z: 0.00 },
        { type: "H", x: 0.94, y: -0.54, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "HS",
    formula: "HS",
    name: "スルファニルラジカル (Sulfanyl Radical)",
    geometry: "直線構造 (二原子ラジカル / S-H 約 1.34 Å)",
    signature: "H(S-1)|S(H-1)",
    desc: "硫化水素から水素原子が1つ脱離して生じる硫黄系ラジカル中間体だ。熱水噴出孔周辺で金属イオンや炭素鎖と反応し、鉄硫黄クラスターやチオール化合物を合成する前駆体として機能する。",
    model3D: {
      atoms: [
        { type: "S", x: -0.34, y: 0.00, z: 0.00 },
        { type: "H", x: 1.00, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "H3Si",
    formula: "H3Si",
    name: "シリルラジカル (Silyl Radical)",
    geometry: "三角錐構造 (ラジカル中間体 / Si-H 約 1.48 Å)",
    signature: "H(Si-1)|H(Si-1)|H(Si-1)|Si(H-1,H-1,H-1)",
    desc: "ケイ素原子に3つの水素原子が結合した反応性の高いラジカル中間体だ。平面構造をとるメチルラジカルとは異なり、ケイ素の電気陰性度が水素より低いため三角錐型の立体構造を維持する。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.00, y: 0.25, z: 0.00 },
        { type: "H", x: 0.00, y: -0.25, z: 1.39 },
        { type: "H", x: -1.20, y: -0.25, z: -0.70 },
        { type: "H", x: 1.20, y: -0.25, z: -0.70 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },

{
    id: "H3BO3",
    formula: "H3BO3",
    name: "ホウ酸 (Boric Acid)",
    geometry: "平面三角形構造 (B-O 約 1.36 Å)",
    signature: "B(O-1,O-1,O-1)|H(O-1)|H(O-1)|H(O-1)|O(B-1,H-1)|O(B-1,H-1)|O(B-1,H-1)",
    desc: "ホウ素に3つのヒドロキシ基が結合した弱酸性のオキソ酸だ。前生物化学においてはリボースなどの糖分子のcis-ジオール構造と選択的に結合して安定化させる重要な鉱物触媒として注目されている。",
    model3D: {
      atoms: [
        { type: "B", x: 0.00, y: 0.00, z: 0.00 },
        { type: "O", x: 0.00, y: 1.36, z: 0.00 },
        { type: "O", x: -1.18, y: -0.68, z: 0.00 },
        { type: "O", x: 1.18, y: -0.68, z: 0.00 },
        { type: "H", x: 0.85, y: 1.81, z: 0.00 },
        { type: "H", x: -1.99, y: -0.17, z: 0.00 },
        { type: "H", x: 1.14, y: -1.64, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "H4SiO4",
    formula: "H4SiO4",
    name: "オルトケイ酸 (Orthosilicic Acid)",
    geometry: "正四面体構造 (Si-O 約 1.63 Å)",
    signature: "H(O-1)|H(O-1)|H(O-1)|H(O-1)|O(H-1,Si-1)|O(H-1,Si-1)|O(H-1,Si-1)|O(H-1,Si-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "ケイ素原子に4つのヒドロキシ基が正四面体配置で結合したケイ酸塩鉱物の基本単位だ。熱水中で脱水縮合を繰り返すことでポリケイ酸や粘土鉱物の骨格を形成し、有機分子の吸着・濃縮の足場となる。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.00, y: 0.00, z: 0.00 },
        { type: "O", x: 0.94, y: 0.94, z: 0.94 },
        { type: "O", x: -0.94, y: -0.94, z: 0.94 },
        { type: "O", x: -0.94, y: 0.94, z: -0.94 },
        { type: "O", x: 0.94, y: -0.94, z: -0.94 },
        { type: "H", x: 1.78, y: 0.56, z: 1.20 },
        { type: "H", x: -1.78, y: -0.56, z: 1.20 },
        { type: "H", x: -1.78, y: 0.56, z: -1.20 },
        { type: "H", x: 1.78, y: -0.56, z: -1.20 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "AlH3O3",
    formula: "AlH3O3",
    name: "水酸化アルミニウム (Aluminum Hydroxide)",
    geometry: "平面三角形型配位 (Al-O 約 1.75 Å)",
    signature: "Al(O-1,O-1,O-1)|H(O-1)|H(O-1)|H(O-1)|O(Al-1,H-1)|O(Al-1,H-1)|O(Al-1,H-1)",
    desc: "アルミニウムに3つのヒドロキシ基が結合した両性水酸化物であり、天然ではギブサイトなどの粘土鉱物成分として産出する。酸性・塩基性の双方と反応し、ケイ酸塩と結びついてアルミノケイ酸塩層を構築する。",
    model3D: {
      atoms: [
        { type: "Al", x: 0.00, y: 0.00, z: 0.00 },
        { type: "O", x: 0.00, y: 1.75, z: 0.00 },
        { type: "O", x: -1.52, y: -0.88, z: 0.00 },
        { type: "O", x: 1.52, y: -0.88, z: 0.00 },
        { type: "H", x: 0.85, y: 2.20, z: 0.00 },
        { type: "H", x: -2.33, y: -0.37, z: 0.00 },
        { type: "H", x: 1.48, y: -1.84, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "CaH2O2",
    formula: "CaH2O2",
    name: "水酸化カルシウム (Calcium Hydroxide)",
    geometry: "折れ線型イオン配位 (Ca-O 約 2.10 Å)",
    signature: "Ca(O-1,O-1)|H(O-1)|H(O-1)|O(Ca-1,H-1)|O(Ca-1,H-1)",
    desc: "酸化カルシウムの水和によって生じるアルカリ土類金属水酸化物だ。強い塩基性を示し、熱水環境において二酸化炭素の固定や有機酸のカルシウム塩形成を通じて反応場のpHバランスを調整する。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.00, y: 0.25, z: 0.00 },
        { type: "O", x: -1.82, y: -0.55, z: 0.00 },
        { type: "O", x: 1.82, y: -0.55, z: 0.00 },
        { type: "H", x: -2.65, y: -0.07, z: 0.00 },
        { type: "H", x: 2.65, y: -0.07, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "H2O2Zn",
    formula: "H2O2Zn",
    name: "水酸化亜鉛 (Zinc Hydroxide)",
    geometry: "折れ線型配位 (Zn-O 約 1.95 Å)",
    signature: "H(O-1)|H(O-1)|O(H-1,Zn-1)|O(H-1,Zn-1)|Zn(O-1,O-1)",
    desc: "2価の亜鉛イオンに2つのヒドロキシ基が配位した両性水酸化物だ。亜鉛ワールドの熱水噴出環境において、硫化亜鉛と並んで有機分子の縮合やリン酸化を助ける金属酵素活性中心のモデルとなる。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.00, y: 0.22, z: 0.00 },
        { type: "O", x: -1.69, y: -0.50, z: 0.00 },
        { type: "O", x: 1.69, y: -0.50, z: 0.00 },
        { type: "H", x: -2.52, y: -0.02, z: 0.00 },
        { type: "H", x: 2.52, y: -0.02, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CH3Br",
    formula: "CH3Br",
    name: "ブロモメタン (Bromomethane)",
    geometry: "四面体構造 (C-Br 約 1.94 Å)",
    signature: "Br(C-1)|C(Br-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "メタンの水素原子1つが臭素に置換されたハロゲン化アルキルだ。海洋環境や熱水反応でも微量に自然生成し、炭素-臭素結合が適度に開裂しやすいため有機合成におけるメチル化剤として機能する。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: -0.35, z: 0.00 },
        { type: "Br", x: 0.00, y: 1.59, z: 0.00 },
        { type: "H", x: 0.00, y: -0.71, z: 1.03 },
        { type: "H", x: -0.89, y: -0.71, z: -0.51 },
        { type: "H", x: 0.89, y: -0.71, z: -0.51 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CH3I",
    formula: "CH3I",
    name: "ヨードメタン (Iodomethane)",
    geometry: "四面体構造 (C-I 約 2.14 Å)",
    signature: "C(H-1,H-1,H-1,I-1)|H(C-1)|H(C-1)|H(C-1)|I(C-1)",
    desc: "メタンの水素原子1つがヨウ素に置換された有機ヨウ素化合物だ。結合エネルギーが低い炭素-ヨウ素結合を持ち、光や熱で容易にメチルラジカルを放出して他の有機骨格へ炭素鎖を導入する。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: -0.40, z: 0.00 },
        { type: "I", x: 0.00, y: 1.74, z: 0.00 },
        { type: "H", x: 0.00, y: -0.76, z: 1.03 },
        { type: "H", x: -0.89, y: -0.76, z: -0.51 },
        { type: "H", x: 0.89, y: -0.76, z: -0.51 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
{
    id: "H6Si2O7",
    formula: "H6Si2O7",
    name: "ジケイ酸 / ピロケイ酸 (Disilicic Acid)",
    geometry: "架橋二四面体構造 (Si-O-Si 角 約140° / Si-O 約 1.63 Å)",
    signature: "H(O-1)|H(O-1)|H(O-1)|H(O-1)|H(O-1)|H(O-1)|O(H-1,Si-1)|O(H-1,Si-1)|O(H-1,Si-1)|O(H-1,Si-1)|O(H-1,Si-1)|O(H-1,Si-1)|O(Si-1,Si-1)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "2分子のオルトケイ酸が脱水縮合し、1つの架橋酸素を共有して結びついたケイ酸塩の二量体だ。ソローケイ酸塩鉱物の基本骨格であり、さらに重合が進むことで鎖状・層状の粘土鉱物ネットワークへと発達する。",
    model3D: {
      atoms: [
        { type: "O", x: 0.00, y: 0.25, z: 0.00 },
        { type: "Si", x: -1.53, y: -0.31, z: 0.00 },
        { type: "Si", x: 1.53, y: -0.31, z: 0.00 },
        { type: "O", x: -1.53, y: -1.94, z: 0.00 },
        { type: "O", x: -2.28, y: 0.23, z: 1.33 },
        { type: "O", x: -2.28, y: 0.23, z: -1.33 },
        { type: "O", x: 1.53, y: -1.94, z: 0.00 },
        { type: "O", x: 2.28, y: 0.23, z: 1.33 },
        { type: "O", x: 2.28, y: 0.23, z: -1.33 },
        { type: "H", x: -2.35, y: -2.38, z: 0.00 },
        { type: "H", x: -3.15, y: -0.15, z: 1.48 },
        { type: "H", x: -3.15, y: -0.15, z: -1.48 },
        { type: "H", x: 2.35, y: -2.38, z: 0.00 },
        { type: "H", x: 3.15, y: -0.15, z: 1.48 },
        { type: "H", x: 3.15, y: -0.15, z: -1.48 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 7, to: 13, order: 1 },
        { from: 8, to: 14, order: 1 }
      ]
    }
  },
  {
    id: "H4B2O5",
    formula: "H4B2O5",
    name: "二ホウ酸 / ピロホウ酸 (Diboronic / Pyroboric Acid)",
    geometry: "架橋二平面構造 (B-O-B 角 約130° / B-O 約 1.36 Å)",
    signature: "B(O-1,O-1,O-1)|B(O-1,O-1,O-1)|H(O-1)|H(O-1)|H(O-1)|H(O-1)|O(B-1,B-1)|O(B-1,H-1)|O(B-1,H-1)|O(B-1,H-1)|O(B-1,H-1)",
    desc: "2分子のホウ酸が脱水縮合し、架橋酸素（B-O-B）で連結されたホウ酸塩の二量体だ。熱水環境での濃縮過程で生じ、さらに縮合が進むことで環状の四ホウ酸骨格やホウ酸塩鉱物を形成する。",
    model3D: {
      atoms: [
        { type: "O", x: 0.00, y: 0.35, z: 0.00 },
        { type: "B", x: -1.23, y: -0.22, z: 0.00 },
        { type: "B", x: 1.23, y: -0.22, z: 0.00 },
        { type: "O", x: -1.35, y: -1.57, z: 0.00 },
        { type: "O", x: -2.36, y: 0.54, z: 0.00 },
        { type: "O", x: 1.35, y: -1.57, z: 0.00 },
        { type: "O", x: 2.36, y: 0.54, z: 0.00 },
        { type: "H", x: -2.24, y: -1.92, z: 0.00 },
        { type: "H", x: -3.18, y: 0.04, z: 0.00 },
        { type: "H", x: 2.24, y: -1.92, z: 0.00 },
        { type: "H", x: 3.18, y: 0.04, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 5, to: 9, order: 1 },
        { from: 6, to: 10, order: 1 }
      ]
    }
  },
  {
    id: "H2B4O7",
    formula: "H2B4O7",
    name: "四ホウ酸 (Tetraboric Acid)",
    geometry: "縮合二環式構造 (B3O3 共有六員環骨格 / B-O 約 1.37 Å)",
    signature: "B(O-1,O-1,O-1)|B(O-1,O-1,O-1)|B(O-1,O-1,O-1)|B(O-1,O-1,O-1)|H(O-1)|H(O-1)|O(B-1,B-1)|O(B-1,B-1)|O(B-1,B-1)|O(B-1,B-1)|O(B-1,B-1)|O(B-1,H-1)|O(B-1,H-1)",
    desc: "ホウ酸4分子から5分子の水が脱離して形成される縮合二環式の多ホウ酸骨格だ。ホウ砂（ボラックス）などのホウ酸塩鉱物の基本構造単位であり、糖分子の安定化や原始地球の蒸発岩環境における化学進化に関与する。",
    model3D: {
      atoms: [
        { type: "O", x: 0.00, y: 0.00, z: 0.00 },
        { type: "B", x: 0.00, y: 1.37, z: 0.00 },
        { type: "B", x: 0.00, y: -1.37, z: 0.00 },
        { type: "O", x: -1.19, y: 2.05, z: 0.00 },
        { type: "O", x: -1.19, y: -2.05, z: 0.00 },
        { type: "B", x: -2.37, y: 0.00, z: 0.00 },
        { type: "O", x: 1.19, y: 2.05, z: 0.00 },
        { type: "O", x: 1.19, y: -2.05, z: 0.00 },
        { type: "B", x: 2.37, y: 0.00, z: 0.00 },
        { type: "O", x: -3.74, y: 0.00, z: 0.00 },
        { type: "O", x: 3.74, y: 0.00, z: 0.00 },
        { type: "H", x: -4.18, y: 0.85, z: 0.00 },
        { type: "H", x: 4.18, y: 0.85, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 6, to: 8, order: 1 },
        { from: 7, to: 8, order: 1 },
        { from: 5, to: 9, order: 1 },
        { from: 8, to: 10, order: 1 },
        { from: 9, to: 11, order: 1 },
        { from: 10, to: 12, order: 1 }
      ]
    }
  },
{
    id: "H3O",
    formula: "H3O",
    name: "オキソニウムラジカル (Oxonium Radical)",
    geometry: "浅い三角錐構造 (O-H 約 0.98 Å / H-O-H 角 約112°)",
    signature: "H(O-1)|H(O-1)|H(O-1)|O(H-1,H-1,H-1)",
    desc: "水分子の酸素原子が励起状態となり、3つ目の水素原子を捕捉して生じる過渡的なオニウムラジカル中間体だ。水素移動反応や還元反応の媒介として働き、他の分子へ水素を受け渡して水へと戻る。",
    model3D: {
      atoms: [
        { type: "O", x: 0.00, y: 0.18, z: 0.00 },
        { type: "H", x: 0.00, y: -0.18, z: 0.91 },
        { type: "H", x: -0.79, y: -0.18, z: -0.46 },
        { type: "H", x: 0.79, y: -0.18, z: -0.46 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "H4N",
    formula: "H4N",
    name: "アンモニウムラジカル (Ammonium Radical)",
    geometry: "正四面体構造 (N-H 約 1.03 Å)",
    signature: "H(N-1)|H(N-1)|H(N-1)|H(N-1)|N(H-1,H-1,H-1,H-1)",
    desc: "アンモニアの窒素原子が励起シフトによって4配位となり、水素原子を4つ結合させた高エネルギー中間体だ。極めて不安定なリドベルグ型ラジカルであり、周囲の分子に水素を供給して反応を駆動する。",
    model3D: {
      atoms: [
        { type: "N", x: 0.00, y: 0.00, z: 0.00 },
        { type: "H", x: 0.59, y: 0.59, z: 0.59 },
        { type: "H", x: -0.59, y: -0.59, z: 0.59 },
        { type: "H", x: -0.59, y: 0.59, z: -0.59 },
        { type: "H", x: 0.59, y: -0.59, z: -0.59 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "H4P",
    formula: "H4P",
    name: "ホスホラニルラジカル (Phosphoranyl Radical)",
    geometry: "シーソー型 / 三方両錐構造 (P-H 約 1.44 Å)",
    signature: "H(P-1)|H(P-1)|H(P-1)|H(P-1)|P(H-1,H-1,H-1,H-1)",
    desc: "ホスフィンのリン原子が励起して超原子価の4配位状態をとることで生じるリン系ラジカル中間体だ。前生物化学におけるリン酸化反応や高エネルギーリン酸結合形成の途上で過渡的に現れる。",
    model3D: {
      atoms: [
        { type: "P", x: 0.00, y: 0.00, z: 0.00 },
        { type: "H", x: 0.00, y: 1.44, z: 0.00 },
        { type: "H", x: 0.00, y: -1.44, z: 0.00 },
        { type: "H", x: 1.22, y: 0.00, z: 0.70 },
        { type: "H", x: -1.22, y: 0.00, z: 0.70 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "H5SiO5",
    formula: "H5SiO5",
    name: "五配位ケイ酸中間体 (Pentacoordinate Silicic Intermediate)",
    geometry: "三方両錐構造 (超原子価5配位 / Si-O 約 1.70 Å)",
    signature: "H(O-1)|H(O-1)|H(O-1)|H(O-1)|H(O-1)|O(H-1,Si-1)|O(H-1,Si-1)|O(H-1,Si-1)|O(H-1,Si-1)|O(H-1,Si-1)|Si(O-1,O-1,O-1,O-1,O-1)",
    desc: "深部熱水環境でオルトケイ酸のケイ素原子が励起し、5つ目のヒドロキシ基を配位させた超原子価中間体だ。ケイ酸塩の脱水縮合や結合組み替え反応において重要な遷移状態モデルとなる。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.00, y: 0.00, z: 0.00 },
        { type: "O", x: 0.00, y: 1.70, z: 0.00 },
        { type: "O", x: 0.00, y: -1.70, z: 0.00 },
        { type: "O", x: 1.66, y: 0.00, z: 0.00 },
        { type: "O", x: -0.83, y: 0.00, z: 1.44 },
        { type: "O", x: -0.83, y: 0.00, z: -1.44 },
        { type: "H", x: 0.85, y: 2.15, z: 0.00 },
        { type: "H", x: -0.85, y: -2.15, z: 0.00 },
        { type: "H", x: 2.12, y: 0.84, z: 0.00 },
        { type: "H", x: -1.29, y: -0.84, z: 1.67 },
        { type: "H", x: -1.29, y: 0.84, z: -1.67 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 }
      ]
    }
  },
  {
    id: "H4BO4",
    formula: "H4BO4",
    name: "テトラヒドロキシホウ酸中間体 (Tetrahydroxyborate Intermediate)",
    geometry: "正四面体構造 (sp3 4配位 / B-O 約 1.48 Å)",
    signature: "B(O-1,O-1,O-1,O-1)|H(O-1)|H(O-1)|H(O-1)|H(O-1)|O(B-1,H-1)|O(B-1,H-1)|O(B-1,H-1)|O(B-1,H-1)",
    desc: "平面三角形のホウ酸が励起状態で4つ目のヒドロキシ基を取り込み、正四面体型の4配位構造へ変化した活性型ホウ酸種だ。リボースなどの糖骨格とエステル架橋を形成する際の直接の活性種として働く。",
    model3D: {
      atoms: [
        { type: "B", x: 0.00, y: 0.00, z: 0.00 },
        { type: "O", x: 0.85, y: 0.85, z: 0.85 },
        { type: "O", x: -0.85, y: -0.85, z: 0.85 },
        { type: "O", x: -0.85, y: 0.85, z: -0.85 },
        { type: "O", x: 0.85, y: -0.85, z: -0.85 },
        { type: "H", x: 1.68, y: 0.48, z: 1.10 },
        { type: "H", x: -1.68, y: -0.48, z: 1.10 },
        { type: "H", x: -1.68, y: 0.48, z: -1.10 },
        { type: "H", x: 1.68, y: -0.48, z: -1.10 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 }
      ]
    }
  },
{
    id: "HN",
    formula: "HN",
    name: "イミドゲン / ニトレンラジカル (Imidogen Radical)",
    geometry: "直線構造 (二原子ラジカル / N-H 約 1.04 Å)",
    signature: "H(N-1)|N(H-1)",
    desc: "窒素原子と水素原子が1対1で結合した極めて反応性の高い二原子ラジカル中間体だ。星間空間や熱水プルーム内の光解離過程で生じ、さらなる水素付加によってアミノラジカルやアンモニアへと成長する。",
    model3D: {
      atoms: [
        { type: "N", x: -0.26, y: 0.00, z: 0.00 },
        { type: "H", x: 0.78, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "CH2",
    formula: "CH2",
    name: "メチレン / カルベンラジカル (Methylene Radical)",
    geometry: "広角折れ線構造 (三重項カルベン / 結合角 約134°)",
    signature: "C(H-1,H-1)|H(C-1)|H(C-1)",
    desc: "炭素原子に2つの水素原子が結合した最も単純なカルベン中間体だ。2つの不対電子を持つため非常に高い反応性を示し、炭素鎖の伸長反応や環状有機骨格の形成において重要なビルディングブロックとなる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.21, z: 0.00 },
        { type: "H", x: -0.99, y: -0.21, z: 0.00 },
        { type: "H", x: 0.99, y: -0.21, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "H2P",
    formula: "H2P",
    name: "ホスフィノラジカル (Phosphino Radical)",
    geometry: "折れ線構造 (ラジカル中間体 / 結合角 約92°)",
    signature: "H(P-1)|H(P-1)|P(H-1,H-1)",
    desc: "リン原子に2つの水素原子が結合したリン系フリーラジカルだ。亜鉛や鉄の触媒キックによってホスフィンが開裂した際に生じ、有機骨格へリン原子を導入する初期反応を媒介する。",
    model3D: {
      atoms: [
        { type: "P", x: 0.00, y: 0.49, z: 0.00 },
        { type: "H", x: -1.02, y: -0.50, z: 0.00 },
        { type: "H", x: 1.02, y: -0.50, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "HO2",
    formula: "HO2",
    name: "ヒドロペルオキシルラジカル (Hydroperoxyl Radical)",
    geometry: "折れ線構造 (O-O 約 1.33 Å / O-H 約 0.97 Å)",
    signature: "H(O-1)|O(H-1,O-1)|O(O-1)",
    desc: "酸素二量体に水素原子が1つ結合した活性酸素種だ。光化学反応や熱水環境での酸化プロセスにおいて重要な役割を果たし、水素原子を1つ受け取ることで過酸化水素へと変化する。",
    model3D: {
      atoms: [
        { type: "O", x: -0.66, y: 0.15, z: 0.00 },
        { type: "O", x: 0.66, y: -0.05, z: 0.00 },
        { type: "H", x: 1.05, y: 0.84, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "H2O2",
    formula: "H2O2",
    name: "過酸化水素 (Hydrogen Peroxide)",
    geometry: "非平面ゴーシュ構造 (二面角 約111° / O-O 約 1.47 Å)",
    signature: "H(O-1)|H(O-1)|O(H-1,O-1)|O(H-1,O-1)",
    desc: "2つのヒドロキシラジカルが再結合して生じる最も単純な過酸化物だ。2つのO-H結合がねじれた立体配座をとり、熱水環境における酸化還元サイクルや鉄イオンとのフェントン反応の駆動源となる。",
    model3D: {
      atoms: [
        { type: "O", x: -0.74, y: 0.00, z: 0.00 },
        { type: "O", x: 0.74, y: 0.00, z: 0.00 },
        { type: "H", x: -0.96, y: 0.82, z: 0.46 },
        { type: "H", x: 0.96, y: -0.52, z: 0.79 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "H4N2",
    formula: "H4N2",
    name: "ヒドラジン (Hydrazine)",
    geometry: "ゴーシュ型二三角錐構造 (N-N 約 1.45 Å / N-H 約 1.02 Å)",
    signature: "H(N-1)|H(N-1)|H(N-1)|H(N-1)|N(H-1,H-1,N-1)|N(H-1,H-1,N-1)",
    desc: "2つのアミノラジカル（H2N）が窒素-窒素単結合で結びついて生じる窒素水素化物だ。高い還元力と反応エネルギーを持ち、前生物化学における含窒素複素環や核酸塩基前駆体の合成経路に関与する。",
    model3D: {
      atoms: [
        { type: "N", x: -0.72, y: 0.00, z: 0.00 },
        { type: "N", x: 0.72, y: 0.00, z: 0.00 },
        { type: "H", x: -1.08, y: 0.82, z: 0.48 },
        { type: "H", x: -1.08, y: -0.82, z: 0.48 },
        { type: "H", x: 1.08, y: 0.48, z: -0.82 },
        { type: "H", x: 1.08, y: -0.82, z: -0.48 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 }
      ]
    }
  },

{
    id: "C2H5",
    formula: "C2H5",
    name: "エチルラジカル (Ethyl Radical)",
    geometry: "四面体メチル基 ＋ 平面メチレンラジカル中心 (C-C 約 1.50 Å)",
    signature: "C(C-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "メチルラジカルとメチレンの結合、またはエタンからの水素引き抜きによって生じる2炭素のアルキルラジカルだ。炭素鎖が2個以上へ成長する際の最初の分岐点となり、エタノールやエチルアミンなどの前駆体になる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.75, y: 0.00, z: 0.00 },
        { type: "C", x: 0.75, y: 0.00, z: 0.00 },
        { type: "H", x: -1.12, y: 1.03, z: 0.00 },
        { type: "H", x: -1.12, y: -0.51, z: 0.89 },
        { type: "H", x: -1.12, y: -0.51, z: -0.89 },
        { type: "H", x: 1.29, y: 0.94, z: 0.00 },
        { type: "H", x: 1.29, y: -0.94, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "C2H6",
    formula: "C2H6",
    name: "エタン (Ethane)",
    geometry: "二四面体ねじれ形構造 (D3d対称 / C-C 約 1.54 Å)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "2つのメチルラジカル（CH3）が炭素-炭素単結合で結びついて生じる最も単純なアルカン二量体だ。2つのメチル基が立体反発を避けてねじれ形配座をとる安定した飽和炭化水素である。",
    model3D: {
      atoms: [
        { type: "C", x: -0.77, y: 0.00, z: 0.00 },
        { type: "C", x: 0.77, y: 0.00, z: 0.00 },
        { type: "H", x: -1.14, y: 1.03, z: 0.00 },
        { type: "H", x: -1.14, y: -0.51, z: 0.89 },
        { type: "H", x: -1.14, y: -0.51, z: -0.89 },
        { type: "H", x: 1.14, y: -1.03, z: 0.00 },
        { type: "H", x: 1.14, y: 0.51, z: -0.89 },
        { type: "H", x: 1.14, y: 0.51, z: 0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "H2NCH2OH",
    formula: "CH5NO",
    name: "アミノメタノール (Aminomethanol)",
    geometry: "四面体炭素中心 (ヘミアミナール構造 / C-N 約 1.45 Å / C-O 約 1.42 Å)",
    signature: "C(H-1,H-1,N-1,O-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|N(C-1,H-1,H-1)|O(C-1,H-1)",
    desc: "1つの炭素原子にアミノ基とヒドロキシ基が同時に単結合で結びついたヘミアミナール中間体だ。星間氷や熱水環境でのアミン・アルコールラジカル再結合で生じ、アミノ酸やホルムアミドへ至る前駆体となる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.25, z: 0.00 },
        { type: "N", x: -1.18, y: -0.59, z: 0.00 },
        { type: "O", x: 1.16, y: -0.57, z: 0.00 },
        { type: "H", x: 0.00, y: 0.88, z: 0.89 },
        { type: "H", x: 0.00, y: 0.88, z: -0.89 },
        { type: "H", x: -1.65, y: -0.59, z: 0.89 },
        { type: "H", x: -1.65, y: -0.59, z: -0.89 },
        { type: "H", x: 1.96, y: -0.02, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "HOCH2OH",
    formula: "CH4O2",
    name: "メタンジオール (Methanediol)",
    geometry: "四面体炭素中心 (ジェミナルジオール構造 / C-O 約 1.42 Å)",
    signature: "C(H-1,H-1,O-1,O-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|O(C-1,H-1)|O(C-1,H-1)",
    desc: "メチレン骨格に2つのヒドロキシ基が結合した最も単純なジェミナルジオールだ。水溶液中でホルムアルデヒドが水和した形態と等価であり、単結合の逐次付加による糖類前駆体（ホルモース反応）の起点となる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.25, z: 0.00 },
        { type: "O", x: -1.16, y: -0.57, z: 0.00 },
        { type: "O", x: 1.16, y: -0.57, z: 0.00 },
        { type: "H", x: 0.00, y: 0.88, z: 0.89 },
        { type: "H", x: 0.00, y: 0.88, z: -0.89 },
        { type: "H", x: -1.96, y: -0.02, z: 0.00 },
        { type: "H", x: 1.96, y: -0.02, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "H2NCH2SH",
    formula: "CH5NS",
    name: "アミノメタンチオール (Aminomethanethiol)",
    geometry: "四面体炭素中心 (ヘミチオアミナール構造 / C-N 約 1.45 Å / C-S 約 1.82 Å)",
    signature: "C(H-1,H-1,N-1,S-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(S-1)|N(C-1,H-1,H-1)|S(C-1,H-1)",
    desc: "アミノメタノールの酸素が硫黄に置換された含硫黄有機中間体だ。亜鉛ワールドや熱水噴出環境においてアミノラジカルとスルファニルラジカルが炭素骨格へ同時に付加することで生じ、含硫黄アミノ酸の前駆体となる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.25, z: 0.00 },
        { type: "N", x: -1.18, y: -0.59, z: 0.00 },
        { type: "S", x: 1.49, y: -0.80, z: 0.00 },
        { type: "H", x: 0.00, y: 0.88, z: 0.89 },
        { type: "H", x: 0.00, y: 0.88, z: -0.89 },
        { type: "H", x: -1.65, y: -0.59, z: 0.89 },
        { type: "H", x: -1.65, y: -0.59, z: -0.89 },
        { type: "H", x: 2.38, y: 0.20, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 }
      ]
    }
  },

  {
    id: "N2",
    formula: "N2",
    name: "窒素 (Nitrogen)",
    geometry: "直線構造 (二原子分子 / 三重結合)",
    signature: "N(N-3)|N(N-3)",
    desc: "地球大気の約78%を占める気体だ。2つの窒素原子が極めて強固な三重結合（約945 kJ/mol）で結ばれているため化学的に非常に安定しており、常温ではほとんど反応しない。",
    model3D: {
      atoms: [
        { type: "N", x: -0.55, y: 0.00, z: 0.00 },
        { type: "N", x: 0.55, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 3 }
      ]
    }
  },
  {
    id: "F2",
    formula: "F2",
    name: "フッ素 (Fluorine)",
    geometry: "直線構造 (二原子分子 / 単結合)",
    signature: "F(F-1)|F(F-1)",
    desc: "淡黄色の気体で、全元素の中で最大の電気陰性度を持つ。孤立電子対同士の反発によりF-F結合が弱く（約155 kJ/mol）切れやすいため、極めて高い反応性と酸化力を示す。",
    model3D: {
      atoms: [
        { type: "F", x: -0.71, y: 0.00, z: 0.00 },
        { type: "F", x: 0.71, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "Cl2",
    formula: "Cl2",
    name: "塩素 (Chlorine)",
    geometry: "直線構造 (二原子分子 / 単結合)",
    signature: "Cl(Cl-1)|Cl(Cl-1)",
    desc: "黄緑色で刺激臭のある気体だ。強い酸化作用を持ち、水道水の殺菌消毒や漂白剤、塩化ビニル樹脂などの工業原料として幅広く利用される。",
    model3D: {
      atoms: [
        { type: "Cl", x: -0.99, y: 0.00, z: 0.00 },
        { type: "Cl", x: 1.00, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "Br2",
    formula: "Br2",
    name: "臭素 (Bromine)",
    geometry: "直線構造 (二原子分子 / 単結合)",
    signature: "Br(Br-1)|Br(Br-1)",
    desc: "非金属元素の中で唯一、常温・常圧で液体として存在する赤褐色の分子だ。揮発性が高く、難燃剤や医薬・農薬の中間体合成などに用いられる。",
    model3D: {
      atoms: [
        { type: "Br", x: -1.14, y: 0.00, z: 0.00 },
        { type: "Br", x: 1.14, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "I2",
    formula: "I2",
    name: "ヨウ素 (Iodine)",
    geometry: "直線構造 (二原子分子 / 単結合)",
    signature: "I(I-1)|I(I-1)",
    desc: "常温では黒紫色の金属光沢を持つ固体で、加熱すると液体を経ずに紫色の気体へ昇華する。デンプンと反応して青紫色を示すヨウ素デンプン反応や、消毒薬・うがい薬として知られる。",
    model3D: {
      atoms: [
        { type: "I", x: -1.33, y: 0.00, z: 0.00 },
        { type: "I", x: 1.34, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
{
    id: "ClF",
    formula: "ClF",
    name: "一フッ化塩素 (Chlorine Monofluoride)",
    geometry: "直線構造 (二原子分子 / 単結合)",
    signature: "Cl(F-1)|F(Cl-1)",
    desc: "塩素とフッ素が結びついた無色の気体だ。ハロゲン間化合物の中で最も軽く、フッ素の強い電気陰性度によって極性を持つ。強力なフッ素化剤・酸化剤として反応する。",
    model3D: {
      atoms: [
        { type: "Cl", x: -0.81, y: 0.00, z: 0.00 },
        { type: "F", x: 0.82, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "BrF",
    formula: "BrF",
    name: "一フッ化臭素 (Bromine Monofluoride)",
    geometry: "直線構造 (二原子分子 / 単結合)",
    signature: "Br(F-1)|F(Br-1)",
    desc: "臭素とフッ素からなる不安定な赤褐色の化合物だ。常温では不均化反応を起こして三フッ化臭素（BrF3）や臭素単体へ変化しやすいが、強いフッ素化能を持つ。",
    model3D: {
      atoms: [
        { type: "Br", x: -0.88, y: 0.00, z: 0.00 },
        { type: "F", x: 0.88, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "IF",
    formula: "IF",
    name: "一フッ化ヨウ素 (Iodine Monofluoride)",
    geometry: "直線構造 (二原子分子 / 単結合)",
    signature: "F(I-1)|I(F-1)",
    desc: "ヨウ素とフッ素が結びついた極めて不安定なハロゲン間化合物だ。室温では速やかにヨウ素（I2）と五フッ化ヨウ素（IF5）へ分解するため、極低温下でのみ観測・利用される。",
    model3D: {
      atoms: [
        { type: "I", x: -0.95, y: 0.00, z: 0.00 },
        { type: "F", x: 0.96, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "BrCl",
    formula: "BrCl",
    name: "一塩化臭素 (Bromine Monochloride)",
    geometry: "直線構造 (二原子分子 / 単結合)",
    signature: "Br(Cl-1)|Cl(Br-1)",
    desc: "臭素と塩素からなる赤黄色の気体（低温では液体）だ。強い酸化力を持ち、工業用の殺菌剤や水処理剤、有機合成における臭素化試薬として利用される。",
    model3D: {
      atoms: [
        { type: "Br", x: -1.07, y: 0.00, z: 0.00 },
        { type: "Cl", x: 1.07, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "ICl",
    formula: "ICl",
    name: "一塩化ヨウ素 (Iodine Monochloride)",
    geometry: "直線構造 (二原子分子 / 単結合)",
    signature: "Cl(I-1)|I(Cl-1)",
    desc: "常温付近で赤褐色の液体または固体として存在するハロゲン間化合物だ。電気陰性度の差によりヨウ素側が正に帯電しているため、有機合成のヨウ素化試薬や油脂のヨウ素価測定（ウィイス試薬）に使われる。",
    model3D: {
      atoms: [
        { type: "I", x: -1.16, y: 0.00, z: 0.00 },
        { type: "Cl", x: 1.16, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "IBr",
    formula: "IBr",
    name: "一臭化ヨウ素 (Iodine Monobromide)",
    geometry: "直線構造 (二原子分子 / 単結合)",
    signature: "Br(I-1)|I(Br-1)",
    desc: "ヨウ素と臭素が結びついた暗灰色の結晶（固体）だ。ヨウ素価の測定や有機合成におけるヨウ素化試薬として利用され、水と反応すると分解する性質を持つ。",
    model3D: {
      atoms: [
        { type: "I", x: -1.23, y: 0.00, z: 0.00 },
        { type: "Br", x: 1.24, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
{
    id: "HCN",
    formula: "HCN",
    name: "シアン化水素 (Hydrogen Cyanide)",
    geometry: "直線構造 (結合角 180度)",
    signature: "C(H-1,N-3)|H(C-1)|N(C-3)",
    desc: "炭素と窒素が強固な三重結合で結ばれた直線分子だ。極めて強い毒性を持つ一方、原始地球でのアミノ酸や核酸塩基の生成（化学進化）において重要な出発物質になったと考えられている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "H", x: -1.07, y: 0.00, z: 0.00 },
        { type: "N", x: 1.15, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 3 }
      ]
    }
  },
  {
    id: "COS",
    formula: "COS",
    name: "硫化カルボニル (Carbonyl Sulfide)",
    geometry: "直線構造 (結合角 180度)",
    signature: "C(O-2,S-2)|O(C-2)|S(C-2)",
    desc: "二酸化炭素（CO2）の酸素1つを硫黄に置き換えた直線分子だ。大気中に最も多く存在する硫黄化合物であり、火山ガスや海洋から放出されて成層圏のエアロゾル形成に関与している。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "O", x: -1.16, y: 0.00, z: 0.00 },
        { type: "S", x: 1.56, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 2 }
      ]
    }
  },
  {
    id: "OF2",
    formula: "OF2",
    name: "二フッ化酸素 (Oxygen Difluoride)",
    geometry: "折れ線構造 (結合角 103.3度)",
    signature: "F(O-1)|F(O-1)|O(F-1,F-1)",
    desc: "水（H2O）の水素をすべてフッ素に置き換えた折れ線分子だ。フッ素の方が酸素より電気陰性度が高いため酸素の酸化数が+2という珍しい状態になり、極めて強い酸化力を示す。",
    model3D: {
      atoms: [
        { type: "O", x: 0.00, y: 0.44, z: 0.00 },
        { type: "F", x: -1.10, y: -0.43, z: 0.00 },
        { type: "F", x: 1.10, y: -0.43, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "Cl2O",
    formula: "Cl2O",
    name: "一酸化二塩素 (Dichlorine Monoxide)",
    geometry: "折れ線構造 (結合角 110.9度)",
    signature: "Cl(O-1)|Cl(O-1)|O(Cl-1,Cl-1)",
    desc: "酸素の両側に塩素が結びついた黄褐色の気体だ。水に溶けると次亜塩素酸（HOCl）を生成する酸無水物であり、漂白剤や殺菌剤の原料として工業的に利用される。",
    model3D: {
      atoms: [
        { type: "O", x: 0.00, y: 0.48, z: 0.00 },
        { type: "Cl", x: -1.40, y: -0.48, z: 0.00 },
        { type: "Cl", x: 1.40, y: -0.48, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "HOCl",
    formula: "HOCl",
    name: "次亜塩素酸 (Hypochlorous Acid)",
    geometry: "折れ線構造 (結合角 103度)",
    signature: "Cl(O-1)|H(O-1)|O(Cl-1,H-1)",
    desc: "水（H2O）の水素1つを塩素に置き換えた構造を持つ弱酸だ。強い酸化作用による殺菌・漂白効果を持ち、水道水の消毒や白血球が体内で病原体を攻撃する際にも生成される。",
    model3D: {
      atoms: [
        { type: "O", x: 0.00, y: 0.40, z: 0.00 },
        { type: "H", x: -0.76, y: -0.20, z: 0.00 },
        { type: "Cl", x: 1.32, y: -0.66, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "SCl2",
    formula: "SCl2",
    name: "二塩化硫黄 (Sulfur Dichloride)",
    geometry: "折れ線構造 (結合角 102.7度)",
    signature: "Cl(S-1)|Cl(S-1)|S(Cl-1,Cl-1)",
    desc: "硫化水素（H2S）の水素を塩素に置き換えた桜赤色の液体だ。ゴムの加硫（弾力性を高める処理）や有機硫黄化合物の合成試薬として広く利用される。",
    model3D: {
      atoms: [
        { type: "S", x: 0.00, y: 0.62, z: 0.00 },
        { type: "Cl", x: -1.57, y: -0.63, z: 0.00 },
        { type: "Cl", x: 1.57, y: -0.63, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
{
    id: "NOCl",
    formula: "NOCl",
    name: "塩化ニトロシル (Nitrosyl Chloride)",
    geometry: "折れ線構造 (結合角 113.3度)",
    signature: "Cl(N-1)|N(Cl-1,O-2)|O(N-2)",
    desc: "濃塩酸と濃硝酸を混ぜた「王水」が金や白金を溶かす際に発生する黄色の気体だ。窒素と酸素の二重結合（N=O）に塩素が結びついた折れ線構造を持ち、強い酸化力を示す。",
    model3D: {
      atoms: [
        { type: "N", x: 0.00, y: 0.35, z: 0.00 },
        { type: "O", x: -0.95, y: -0.28, z: 0.00 },
        { type: "Cl", x: 1.65, y: -0.73, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "NOF",
    formula: "NOF",
    name: "フッ化ニトロシル (Nitrosyl Fluoride)",
    geometry: "折れ線構造 (結合角 110度)",
    signature: "F(N-1)|N(F-1,O-2)|O(N-2)",
    desc: "窒素・酸素・フッ素からなる無色の気体だ。極めて反応性が高く、金属や非金属を激しくフッ素化・酸化する性質を持つため、ロケット推進剤の酸化剤として研究された歴史がある。",
    model3D: {
      atoms: [
        { type: "N", x: 0.00, y: 0.35, z: 0.00 },
        { type: "O", x: -0.93, y: -0.31, z: 0.00 },
        { type: "F", x: 1.25, y: -0.51, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "ClCN",
    formula: "ClCN",
    name: "塩化シアン (Cyanogen Chloride)",
    geometry: "直線構造 (結合角 180度)",
    signature: "C(Cl-1,N-3)|Cl(C-1)|N(C-3)",
    desc: "シアン化水素（HCN）の水素を塩素に置き換えた直線分子だ。擬ハロゲン化合物の一種であり、農薬や樹脂原料となる塩化シアヌルの工業的な中間体として合成される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Cl", x: -1.63, y: 0.00, z: 0.00 },
        { type: "N", x: 1.16, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 3 }
      ]
    }
  },
  {
    id: "SF2",
    formula: "SF2",
    name: "二フッ化硫黄 (Sulfur Difluoride)",
    geometry: "折れ線構造 (結合角 98度)",
    signature: "F(S-1)|F(S-1)|S(F-1,F-1)",
    desc: "硫黄に2つのフッ素が結びついた折れ線分子だ。非常に不安定で、常温では速やかに二量化・分解して二フッ化二硫黄（S2F2）や四フッ化硫黄（SF4）へ変化しやすい過渡的な分子として知られる。",
    model3D: {
      atoms: [
        { type: "S", x: 0.00, y: 0.52, z: 0.00 },
        { type: "F", x: -1.20, y: -0.52, z: 0.00 },
        { type: "F", x: 1.20, y: -0.52, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },






  {
    id: "CH4",
    formula: "CH4",
    name: "メタン (Methane)",
    geometry: "正四面体構造 (結合角 109.5度)",
    signature: "C(H-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "都市ガスの主成分であり、最もシンプルな炭化水素だ。完全な正四面体の対称性ゆえ極性はゼロだが、実は二酸化炭素の約25倍もの温室効果を持つ一面がある。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "H", x: 0.63, y: 0.63, z: 0.63 },
        { type: "H", x: -0.63, y: -0.63, z: 0.63 },
        { type: "H", x: -0.63, y: 0.63, z: -0.63 },
        { type: "H", x: 0.63, y: -0.63, z: -0.63 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
 {
    id: "CH2CL2",
    formula: "CH2Cl2",
    name: "ジクロロメタン (Dichloromethane)",
    geometry: "歪んだ四面体構造 (極性ハロゲン化アルキル)",
    signature: "C(Cl-1,Cl-1,H-1,H-1)|Cl(C-1)|Cl(C-1)|H(C-1)|H(C-1)",
    desc: "医薬品精製や塗料剥離剤として重宝される低沸点溶媒だ。水より重く燃えにくい性質を持ち、かつてはコーヒー豆からカフェインだけを抽出するデカフェ処理にも利用されていた。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.15, z: 0.00 },
        { type: "Cl", x: 1.45, y: -0.82, z: 0.00 },
        { type: "Cl", x: -1.45, y: -0.82, z: 0.00 },
        { type: "H", x: 0.00, y: 0.80, z: 0.89 },
        { type: "H", x: 0.00, y: 0.80, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },


{
id: "CHCl3",
    formula: "CHCl3",
    name: "トリクロロメタン / クロロホルム (Chloroform)",
    geometry: "歪んだ四面体構造 (C3v対称)",
    signature: "C(Cl-1,Cl-1,Cl-1,H-1)|Cl(C-1)|Cl(C-1)|Cl(C-1)|H(C-1)",
    desc: "メタンの水素3つが塩素に置き換わった分子で、クロロホルムの名で広く知られる有機溶媒だ。3つの塩素原子が電子を引き寄せるため分子全体に極性が生じ、水より重く揮発しやすい性質を持つ。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "H", x: 0.63, y: 0.63, z: 0.63 },
        { type: "Cl", x: -1.02, y: -1.02, z: 1.02 },
        { type: "Cl", x: -1.02, y: 1.02, z: -1.02 },
        { type: "Cl", x: 1.02, y: -1.02, z: -1.02 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CCl4",
    formula: "CCl4",
    name: "テトラクロロメタン / 四塩化炭素 (Carbon Tetrachloride)",
    geometry: "正四面体構造 (結合角 109.5度)",
    signature: "C(Cl-1,Cl-1,Cl-1,Cl-1)|Cl(C-1)|Cl(C-1)|Cl(C-1)|Cl(C-1)",
    desc: "メタンの水素4つすべてが塩素に置き換わった分子だ。個々のC-Cl結合には強い極性があるものの、正四面体の完全な対称配置によって打ち消し合うため、メタンと同じく分子全体では無極性に戻る。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Cl", x: 1.02, y: 1.02, z: 1.02 },
        { type: "Cl", x: -1.02, y: -1.02, z: 1.02 },
        { type: "Cl", x: -1.02, y: 1.02, z: -1.02 },
        { type: "Cl", x: 1.02, y: -1.02, z: -1.02 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
{
    id: "CH3F",
    formula: "CH3F",
    name: "フルオロメタン (Fluoromethane)",
    geometry: "歪んだ四面体構造 (C3v対称)",
    signature: "C(F-1,H-1,H-1,H-1)|F(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "メタンの水素1つがフッ素に置き換わった気体分子だ。強固なC-F結合を持ち、フッ素の高い電気陰性度によって分子全体に強い極性が生じる。半導体のエッチングガスなどに利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "F", x: 0.80, y: 0.80, z: 0.80 },
        { type: "H", x: -0.63, y: -0.63, z: 0.63 },
        { type: "H", x: -0.63, y: 0.63, z: -0.63 },
        { type: "H", x: 0.63, y: -0.63, z: -0.63 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CH2F2",
    formula: "CH2F2",
    name: "ジフルオロメタン (Difluoromethane)",
    geometry: "歪んだ四面体構造 (C2v対称)",
    signature: "C(F-1,F-1,H-1,H-1)|F(C-1)|F(C-1)|H(C-1)|H(C-1)",
    desc: "メタンの水素2つがフッ素に置き換わった分子で、冷媒（HFC-32 / R-32）としてエアコンなどに広く使われている。オゾン層を破壊しない代替フロンとして実用化されている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "F", x: 0.80, y: 0.80, z: 0.80 },
        { type: "F", x: -0.80, y: -0.80, z: 0.80 },
        { type: "H", x: -0.63, y: 0.63, z: -0.63 },
        { type: "H", x: 0.63, y: -0.63, z: -0.63 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CHF3",
    formula: "CHF3",
    name: "トリフルオロメタン / フルオロホルム (Fluoroform)",
    geometry: "歪んだ四面体構造 (C3v対称)",
    signature: "C(F-1,F-1,F-1,H-1)|F(C-1)|F(C-1)|F(C-1)|H(C-1)",
    desc: "メタンの水素3つがフッ素に置き換わった分子だ。クロロホルムのフッ素版にあたり、非常に安定で不燃性だが、極めて高い温室効果係数を持つため排出管理が重視される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "H", x: 0.63, y: 0.63, z: 0.63 },
        { type: "F", x: -0.80, y: -0.80, z: 0.80 },
        { type: "F", x: -0.80, y: 0.80, z: -0.80 },
        { type: "F", x: 0.80, y: -0.80, z: -0.80 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
 {
    id: "CH2Br2",
    formula: "CH2Br2",
    name: "ジブロモメタン / 臭化メチレン (Dibromomethane)",
    geometry: "歪んだ四面体構造 (C2v対称)",
    signature: "Br(C-1)|Br(C-1)|C(Br-1,Br-1,H-1,H-1)|H(C-1)|H(C-1)",
    desc: "メタンの水素2つが臭素に置き換わった無色の液体だ。重い臭素原子を2つ持つため密度が水の約2.5倍と非常に高く、有機合成の試薬や溶媒として利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Br", x: 1.12, y: 1.12, z: 1.12 },
        { type: "Br", x: -1.12, y: -1.12, z: 1.12 },
        { type: "H", x: -0.63, y: 0.63, z: -0.63 },
        { type: "H", x: 0.63, y: -0.63, z: -0.63 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
{
    id: "CHBr3",
    formula: "CHBr3",
    name: "トリブロモメタン / ブロモホルム (Bromoform)",
    geometry: "歪んだ四面体構造 (C3v対称)",
    signature: "Br(C-1)|Br(C-1)|Br(C-1)|C(Br-1,Br-1,Br-1,H-1)|H(C-1)",
    desc: "メタンの水素3つが臭素に置き換わった無色の液体だ。クロロホルムの臭素版にあたり、密度が約2.89 g/cm3と極めて高いため、鉱物の比重選別用の重液や有機合成の試薬として利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "H", x: 0.63, y: 0.63, z: 0.63 },
        { type: "Br", x: -1.12, y: -1.12, z: 1.12 },
        { type: "Br", x: -1.12, y: 1.12, z: -1.12 },
        { type: "Br", x: 1.12, y: -1.12, z: -1.12 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CBr4",
    formula: "CBr4",
    name: "テトラブロモメタン / 四臭化炭素 (Carbon Tetrabromide)",
    geometry: "正四面体構造 (結合角 109.5度)",
    signature: "Br(C-1)|Br(C-1)|Br(C-1)|Br(C-1)|C(Br-1,Br-1,Br-1,Br-1)",
    desc: "メタンの水素すべてが臭素に置き換わった分子だ。分子量が非常に大きいため常温では無色の結晶（固体）として存在し、正四面体の完全な対称性により分子全体としては無極性となる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Br", x: 1.12, y: 1.12, z: 1.12 },
        { type: "Br", x: -1.12, y: -1.12, z: 1.12 },
        { type: "Br", x: -1.12, y: 1.12, z: -1.12 },
        { type: "Br", x: 1.12, y: -1.12, z: -1.12 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CH2I2",
    formula: "CH2I2",
    name: "ジヨードメタン / ヨウ化メチレン (Diiodomethane)",
    geometry: "歪んだ四面体構造 (C2v対称)",
    signature: "C(H-1,H-1,I-1,I-1)|H(C-1)|H(C-1)|I(C-1)|I(C-1)",
    desc: "メタンの水素2つがヨウ素に置き換わった液体だ。密度が約3.32 g/cm3と非常に高く屈折率も大きいため、宝石の鑑別や鉱物の比重選別用の重液として利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "I", x: 1.24, y: 1.24, z: 1.24 },
        { type: "I", x: -1.24, y: -1.24, z: 1.24 },
        { type: "H", x: -0.63, y: 0.63, z: -0.63 },
        { type: "H", x: 0.63, y: -0.63, z: -0.63 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CHI3",
    formula: "CHI3",
    name: "トリヨードメタン / ヨードホルム (Iodoform)",
    geometry: "歪んだ四面体構造 (C3v対称)",
    signature: "C(H-1,I-1,I-1,I-1)|H(C-1)|I(C-1)|I(C-1)|I(C-1)",
    desc: "特有の臭気を持つ黄色い結晶（固体）だ。高校化学でも有名な「ヨードホルム反応」の生成物であり、かつては殺菌・消毒薬としても広く使われていた。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "H", x: 0.63, y: 0.63, z: 0.63 },
        { type: "I", x: -1.24, y: -1.24, z: 1.24 },
        { type: "I", x: -1.24, y: 1.24, z: -1.24 },
        { type: "I", x: 1.24, y: -1.24, z: -1.24 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CI4",
    formula: "CI4",
    name: "テトラヨードメタン / 四ヨウ化炭素 (Carbon Tetraiodide)",
    geometry: "正四面体構造 (結合角 109.5度)",
    signature: "C(I-1,I-1,I-1,I-1)|I(C-1)|I(C-1)|I(C-1)|I(C-1)",
    desc: "メタンの水素すべてが巨大なヨウ素原子に置き換わった暗赤色の結晶だ。正四面体の対称性を持つが、周囲のヨウ素同士が立体的に混み合っているため熱や光で分解しやすい性質を持つ。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "I", x: 1.24, y: 1.24, z: 1.24 },
        { type: "I", x: -1.24, y: -1.24, z: 1.24 },
        { type: "I", x: -1.24, y: 1.24, z: -1.24 },
        { type: "I", x: 1.24, y: -1.24, z: -1.24 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },








  {
    id: "NH3",
    formula: "NH3",
    name: "アンモニア (Ammonia)",
    geometry: "三角錐形 (結合角 107.0度)",
    signature: "H(N-1)|H(N-1)|H(N-1)|N(H-1,H-1,H-1)",
    desc: "化学肥料や医薬品の出発点となる極めて重要な窒素源だ。20世紀初頭にこの分子を空気と水素から大量合成する技術が確立され、人類の食糧生産は劇的に拡大した。",
    model3D: {
      atoms: [
        { type: "N", x: 0.00, y: -0.25, z: 0.00 },
        { type: "H", x: 0.94, y: 0.15, z: 0.00 },
        { type: "H", x: -0.47, y: 0.15, z: 0.81 },
        { type: "H", x: -0.47, y: 0.15, z: -0.81 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
{
    id: "BF3",
    formula: "BF3",
    name: "三フッ化ホウ素 (Boron Trifluoride)",
    geometry: "平面三角形構造 (結合角 120度)",
    signature: "B(F-1,F-1,F-1)|F(B-1)|F(B-1)|F(B-1)",
    desc: "ホウ素を中心に3つのフッ素が正三角形に並ぶ無色の気体だ。中心のホウ素はオクテット則に電子が2個足りないため、電子対を受け取りやすい強力なルイス酸として有機合成の触媒に広く使われる。",
    model3D: {
      atoms: [
        { type: "B", x: 0.00, y: 0.00, z: 0.00 },
        { type: "F", x: 0.00, y: 1.31, z: 0.00 },
        { type: "F", x: -1.13, y: -0.66, z: 0.00 },
        { type: "F", x: 1.13, y: -0.66, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "BCl3",
    formula: "BCl3",
    name: "三塩化ホウ素 (Boron Trichloride)",
    geometry: "平面三角形構造 (結合角 120度)",
    signature: "B(Cl-1,Cl-1,Cl-1)|Cl(B-1)|Cl(B-1)|Cl(B-1)",
    desc: "ホウ素と塩素からなる平面三角形の分子だ。BF3と同様に強いルイス酸性を示し、半導体製造におけるアルミニウム配線のドライエッチングガスや有機合成試薬として利用される。",
    model3D: {
      atoms: [
        { type: "B", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Cl", x: 0.00, y: 1.74, z: 0.00 },
        { type: "Cl", x: -1.51, y: -0.87, z: 0.00 },
        { type: "Cl", x: 1.51, y: -0.87, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "NF3",
    formula: "NF3",
    name: "三フッ化窒素 (Nitrogen Trifluoride)",
    geometry: "三角錐構造 (結合角 102.2度)",
    signature: "F(N-1)|F(N-1)|F(N-1)|N(F-1,F-1,F-1)",
    desc: "アンモニアの水素をすべてフッ素に置き換えた三角錐分子だ。半導体や液晶パネル製造装置のクリーニングガスとして重要だが、極めて強い温室効果を持つため排出管理が厳格に行われている。",
    model3D: {
      atoms: [
        { type: "N", x: 0.00, y: 0.45, z: 0.00 },
        { type: "F", x: 0.00, y: -0.25, z: 1.18 },
        { type: "F", x: -1.02, y: -0.25, z: -0.59 },
        { type: "F", x: 1.02, y: -0.25, z: -0.59 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "PF3",
    formula: "PF3",
    name: "三フッ化リン (Phosphorus Trifluoride)",
    geometry: "三角錐構造 (結合角 97.7度)",
    signature: "F(P-1)|F(P-1)|F(P-1)|P(F-1,F-1,F-1)",
    desc: "リンとフッ素からなる無色の気体だ。一酸化炭素（CO）に似た電子受容性を持つため、遷移金属錯体の配位子として金属カルボニルに匹敵する安定な錯体を形成する。",
    model3D: {
      atoms: [
        { type: "P", x: 0.00, y: 0.55, z: 0.00 },
        { type: "F", x: 0.00, y: -0.32, z: 1.30 },
        { type: "F", x: -1.13, y: -0.32, z: -0.65 },
        { type: "F", x: 1.13, y: -0.32, z: -0.65 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "PBr3",
    formula: "PBr3",
    name: "三臭化リン (Phosphorus Tribromide)",
    geometry: "三角錐構造 (結合角 101度)",
    signature: "Br(P-1)|Br(P-1)|Br(P-1)|P(Br-1,Br-1,Br-1)",
    desc: "リンに3つの臭素が結びついた無色の液体だ。水と激しく反応して発煙する性質があり、有機合成においてアルコールの水酸基（-OH）を臭素（-Br）へ変換する臭素化試薬として定番の化合物だ。",
    model3D: {
      atoms: [
        { type: "P", x: 0.00, y: 0.72, z: 0.00 },
        { type: "Br", x: 0.00, y: -0.42, z: 1.90 },
        { type: "Br", x: -1.65, y: -0.42, z: -0.95 },
        { type: "Br", x: 1.65, y: -0.42, z: -0.95 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "COF2",
    formula: "COF2",
    name: "フッ化カルボニル (Carbonyl Fluoride)",
    geometry: "平面三角形構造 (C2v対称)",
    signature: "C(F-1,F-1,O-2)|F(C-1)|F(C-1)|O(C-2)",
    desc: "ホルムアルデヒドの水素をすべてフッ素に置き換えた平面分子だ。フッ素系樹脂の高温分解などで生じることがあり、水と反応すると速やかに二酸化炭素とフッ化水素へ分解する。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "O", x: 0.00, y: 1.17, z: 0.00 },
        { type: "F", x: -1.07, y: -0.77, z: 0.00 },
        { type: "F", x: 1.07, y: -0.77, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "H2S2",
    formula: "H2S2",
    name: "二硫化水素 (Hydrogen Disulfide)",
    geometry: "ねじれ鎖状構造 (二面角 約90度)",
    signature: "H(S-1)|H(S-1)|S(H-1,S-1)|S(H-1,S-1)",
    desc: "過酸化水素（H2O2）の酸素を硫黄に置き換えた黄色の液体だ。2つの硫黄が単結合でつながり、本を開いたような約90度のねじれ立体配置をとる。常温では硫化水素と硫黄へ徐々に分解しやすい。",
    model3D: {
      atoms: [
        { type: "S", x: -1.03, y: 0.00, z: 0.00 },
        { type: "S", x: 1.03, y: 0.00, z: 0.00 },
        { type: "H", x: -1.08, y: 1.35, z: 0.00 },
        { type: "H", x: 1.08, y: 0.00, z: 1.35 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "S2Cl2",
    formula: "S2Cl2",
    name: "一塩化硫黄 (Disulfur Dichloride)",
    geometry: "ねじれ鎖状構造 (二面角 約85度)",
    signature: "Cl(S-1)|Cl(S-1)|S(Cl-1,S-1)|S(Cl-1,S-1)",
    desc: "二硫化水素の水素を塩素に置き換えた黄赤色の液体だ。過酸化水素型のねじれ構造を持ち、ゴムの冷加硫や硫黄を含む有機化合物の合成試薬として工業的に利用される。",
    model3D: {
      atoms: [
        { type: "S", x: -0.97, y: 0.00, z: 0.00 },
        { type: "S", x: 0.97, y: 0.00, z: 0.00 },
        { type: "Cl", x: -1.58, y: 1.98, z: 0.00 },
        { type: "Cl", x: 1.58, y: 0.17, z: 1.97 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "C2N2",
    formula: "C2N2",
    name: "ジシアン (Cyanogen)",
    geometry: "直線構造 (結合角 180度)",
    signature: "C(C-1,N-3)|C(C-1,N-3)|N(C-3)|N(C-3)",
    desc: "2つのシアノ基（-CN）が単結合で結びついた対称な直線分子だ。ハロゲン単体に似た反応性を示す「擬ハロゲン」の代表格であり、酸素と混ぜて燃やすと約4500度を超える極めて高温の炎を生じる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.69, y: 0.00, z: 0.00 },
        { type: "C", x: 0.69, y: 0.00, z: 0.00 },
        { type: "N", x: -1.85, y: 0.00, z: 0.00 },
        { type: "N", x: 1.85, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 3 },
        { from: 1, to: 3, order: 3 }
      ]
    }
  },


{
    id: "O2",
    formula: "O2",
    name: "酸素 (Oxygen)",
    geometry: "直線構造 (二原子分子 / 二重結合)",
    signature: "O(O-2)|O(O-2)",
    desc: "2つの酸素原子が強固な二重結合（約498 kJ/mol）で結ばれた分子だ。地球大気の約21%を占めて好気性生物の呼吸を支える一方、分子軌道上に不対電子を持つため常磁性（磁石に引かれる性質）を示す。",
    model3D: {
      atoms: [
        { type: "O", x: -0.60, y: 0.00, z: 0.00 },
        { type: "O", x: 0.61, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }
      ]
    }
  },


  {
    id: "CO2",
    formula: "CO2",
    name: "二酸化炭素 (Carbon Dioxide)",
    geometry: "直線形 (結合角 180.0度)",
    signature: "C(O-2,O-2)|O(C-2)|O(C-2)",
    desc: "植物の光合成に不可欠な炭素の循環媒体だ。個々のC=O結合は強い極性を持つが、180度の直線配置が双極子を完全に打ち消すため、分子全体では無極性となる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "O", x: -1.16, y: 0.00, z: 0.00 },
        { type: "O", x: 1.16, y: 0.00, z: 0.00 }
      ],
     bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 2 }
      ]
    }
  },
  {
    id: "B3N3H6",
    formula: "B3N3H6",
    name: "ボラジン (Borazine)",
    geometry: "正六角形平面構造 (無機ベンゼン)",
    signature: "B(H-1,N-1,N-1)|B(H-1,N-1,N-1)|B(H-1,N-1,N-1)|H(B-1)|H(B-1)|H(B-1)|H(N-1)|H(N-1)|H(N-1)|N(B-1,B-1,H-1)|N(B-1,B-1,H-1)|N(B-1,B-1,H-1)",
    desc: "ホウ素(B)と窒素(N)が交互に六員環を作る「無機ベンゼン」だ。ベンゼンと全く同じ等電子構造と平面対称性を持ちながら、B-N間の極性ゆえに反応性は大きく異なる。",
    model3D: {
      atoms: [
        { type: "B", x: 1.43, y: -0.00, z: 0.00 },
        { type: "N", x: 0.72, y: 1.24, z: 0.00 },
        { type: "B", x: -0.71, y: 1.24, z: 0.00 },
        { type: "N", x: -1.43, y: 0.00, z: 0.00 },
        { type: "B", x: -0.72, y: -1.24, z: 0.00 },
        { type: "N", x: 0.72, y: -1.24, z: 0.00 },
        { type: "H", x: 2.52, y: -0.00, z: 0.00 },
        { type: "H", x: 1.26, y: 2.18, z: 0.00 },
        { type: "H", x: -1.26, y: 2.18, z: 0.00 },
        { type: "H", x: -2.52, y: 0.00, z: 0.00 },
        { type: "H", x: -1.26, y: -2.18, z: 0.00 },
        { type: "H", x: 1.26, y: -2.18, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 0, order: 1 },
        { from: 5, to: 11, order: 1 }
      ]
    }
  },
  {
    id: "SiC4H12",
    formula: "C4H12Si",
    name: "テトラメチルシラン (TMS)",
    geometry: "正四面体構造 (ケイ素中心対称)",
    signature: "C(H-1,H-1,H-1,Si-1)|C(H-1,H-1,H-1,Si-1)|C(H-1,H-1,H-1,Si-1)|C(H-1,H-1,H-1,Si-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Si(C-1,C-1,C-1,C-1)",
    desc: "核磁気共鳴(NMR)スペクトルで化学シフト0.00ppmの基準物質として使われる有機ケイ素化合物だ。ケイ素の低い電気陰性度により12個の水素が強く遮蔽されている。",
    model3D: {
      atoms: [
        { type: "Si", x: -0.00, y: 0.00, z: 0.00 },
        { type: "C", x: 1.08, y: 1.08, z: 1.08 },
        { type: "H", x: 1.71, y: 1.71, z: 0.45 },
        { type: "H", x: 1.71, y: 0.45, z: 1.71 },
        { type: "H", x: 0.45, y: 1.71, z: 1.71 },
        { type: "C", x: -1.08, y: -1.08, z: 1.08 },
        { type: "H", x: -1.71, y: -1.71, z: 0.45 },
        { type: "H", x: -0.45, y: -1.71, z: 1.71 },
        { type: "H", x: -1.71, y: -0.45, z: 1.71 },
        { type: "C", x: -1.08, y: 1.08, z: -1.08 },
        { type: "H", x: -1.71, y: 0.45, z: -1.71 },
        { type: "H", x: -0.45, y: 1.71, z: -1.71 },
        { type: "H", x: -1.71, y: 1.71, z: -0.45 },
        { type: "C", x: 1.08, y: -1.08, z: -1.08 },
        { type: "H", x: 0.45, y: -1.71, z: -1.71 },
        { type: "H", x: 1.71, y: -0.45, z: -1.71 },
        { type: "H", x: 1.71, y: -1.71, z: -0.45 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 5, to: 7, order: 1 },
        { from: 5, to: 8, order: 1 },
        { from: 0, to: 9, order: 1 },
        { from: 9, to: 10, order: 1 },
        { from: 9, to: 11, order: 1 },
        { from: 9, to: 12, order: 1 },
        { from: 0, to: 13, order: 1 },
        { from: 13, to: 14, order: 1 },
        { from: 13, to: 15, order: 1 },
        { from: 13, to: 16, order: 1 }
      ]
    }
  },
  {
    id: "C2HBrClF3",
    formula: "C2HBrClF3",
    name: "ハロタン (Halothane)",
    geometry: "エタン型四面体構造 (不斉炭素含有)",
    signature: "Br(C-1)|C(Br-1,C-1,Cl-1,H-1)|C(C-1,F-1,F-1,F-1)|Cl(C-1)|F(C-1)|F(C-1)|F(C-1)|H(C-1)",
    desc: "炭素・水素・フッ素・塩素・臭素の5元素が1分子に同居する吸入麻酔薬だ。強いC-F結合が分子全体の化学的安定性を高め、医療現場に革命をもたらした。",
    model3D: {
      atoms: [
        { type: "C", x: -0.77, y: 0.08, z: 0.00 },
        { type: "C", x: 0.75, y: 0.08, z: 0.00 },
        { type: "F", x: -1.26, y: 1.32, z: 0.00 },
        { type: "F", x: -1.26, y: -0.54, z: 1.07 },
        { type: "F", x: -1.26, y: -0.54, z: -1.07 },
        { type: "H", x: 1.14, y: 1.10, z: 0.00 },
        { type: "Cl", x: 1.34, y: -0.74, z: 1.42 },
        { type: "Br", x: 1.34, y: -0.74, z: -1.42 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "PC3H9",
    formula: "C3H9P",
    name: "トリメチルホスフィン (Trimethylphosphine)",
    geometry: "三角錐形 (リン中心 + メチル基x3)",
    signature: "C(H-1,H-1,H-1,P-1)|C(H-1,H-1,H-1,P-1)|C(H-1,H-1,H-1,P-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|P(C-1,C-1,C-1)",
    desc: "3価のリン原子に3つのメチル基が結合した有機リン配位子だ。リンの非共有電子対が金属触媒へ強く配位するため、現代のクロスカップリング反応を支える重要試薬となっている。",
    model3D: {
      atoms: [
        { type: "P", x: 0.00, y: 0.73, z: -0.00 },
        { type: "C", x: 1.65, y: -0.07, z: -0.00 },
        { type: "H", x: 1.36, y: 0.38, z: -0.80 },
        { type: "H", x: 2.50, y: -0.92, z: -0.00 },
        { type: "H", x: 1.36, y: 0.38, z: 0.80 },
        { type: "C", x: -0.82, y: -0.07, z: 1.43 },
        { type: "H", x: 0.01, y: 0.38, z: 1.58 },
        { type: "H", x: -1.25, y: -0.92, z: 2.17 },
        { type: "H", x: -1.37, y: 0.38, z: 0.78 },
        { type: "C", x: -0.83, y: -0.07, z: -1.43 },
        { type: "H", x: -1.37, y: 0.38, z: -0.78 },
        { type: "H", x: -1.25, y: -0.92, z: -2.17 },
        { type: "H", x: 0.01, y: 0.38, z: -1.58 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 5, to: 7, order: 1 },
        { from: 5, to: 8, order: 1 },
        { from: 0, to: 9, order: 1 },
        { from: 9, to: 10, order: 1 },
        { from: 9, to: 11, order: 1 },
        { from: 9, to: 12, order: 1 }
      ]
    }
  },
  {
    id: "C2H6S",
    formula: "C2H6S",
    name: "ジメチルスルフィド (Dimethyl Sulfide)",
    geometry: "折れ線形 (C-S-C結合角 99度)",
    signature: "C(H-1,H-1,H-1,S-1)|C(H-1,H-1,H-1,S-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|S(C-1,C-1)",
    desc: "海洋の植物プランクトンが生成し、「磯の香り」の正体として知られる含硫有機化合物だ。大気中へ放出されると雲の凝結核を作り、地球の気候調節にも関わっている。",
    model3D: {
      atoms: [
        { type: "S", x: 0.00, y: 1.04, z: 0.00 },
        { type: "C", x: -1.42, y: 0.04, z: 0.00 },
        { type: "C", x: 1.42, y: 0.04, z: 0.00 },
        { type: "H", x: -2.32, y: 0.64, z: 0.00 },
        { type: "H", x: -1.42, y: -0.59, z: 0.89 },
        { type: "H", x: -1.42, y: -0.59, z: -0.89 },
        { type: "H", x: 2.32, y: 0.64, z: 0.00 },
        { type: "H", x: 1.42, y: -0.59, z: 0.89 },
        { type: "H", x: 1.42, y: -0.59, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "CH4N2O",
    formula: "CH4N2O",
    name: "尿素 (Urea)",
    geometry: "平面三角形骨格 (アミド共鳴安定化)",
    signature: "C(N-1,N-1,O-2)|H(N-1)|H(N-1)|H(N-1)|H(N-1)|N(C-1,H-1,H-1)|N(C-1,H-1,H-1)|O(C-2)",
    desc: "1828年にヴェーラーが無機物から初めて人工合成し、「生命力説」を覆した歴史的分子だ。生体内では有害なアンモニアを無毒化して排出する代謝の要を担う。",
    model3D: {
      atoms: [
        { type: "C", x: -0.00, y: 0.50, z: 0.00 },
        { type: "O", x: -0.00, y: 1.75, z: 0.00 },
        { type: "N", x: -1.18, y: -0.20, z: 0.00 },
        { type: "N", x: 1.18, y: -0.20, z: 0.00 },
        { type: "H", x: -2.05, y: 0.30, z: 0.00 },
        { type: "H", x: -1.18, y: -1.21, z: 0.00 },
        { type: "H", x: 2.05, y: 0.30, z: 0.00 },
        { type: "H", x: 1.18, y: -1.21, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "C2H5NO2",
    formula: "C2H5NO2",
    name: "グリシン (Glycine)",
    geometry: "四面体α炭素 + 平面カルボキシ基",
    signature: "C(C-1,H-1,H-1,N-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "タンパク質を構成する20種類のアミノ酸の中で最も小さく、唯一不斉炭素を持たない分子だ。コラーゲンの約3分の1を占め、中枢神経では抑制性神経伝達物質としても働く。",
    model3D: {
      atoms: [
        { type: "N", x: -1.61, y: -0.18, z: 0.26 },
        { type: "C", x: -0.31, y: 0.49, z: 0.01 },
        { type: "C", x: 0.89, y: -0.41, z: 0.01 },
        { type: "O", x: 0.89, y: -1.63, z: 0.01 },
        { type: "O", x: 2.06, y: 0.29, z: 0.01 },
        { type: "H", x: -2.34, y: 0.49, z: 0.01 },
        { type: "H", x: -1.71, y: -0.98, z: -0.37 },
        { type: "H", x: -0.31, y: 1.15, z: 0.88 },
        { type: "H", x: -0.31, y: 1.15, z: -0.86 },
        { type: "H", x: 2.79, y: -0.35, z: 0.01 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 }
      ]
    }
  },
  {
    id: "C3H7NO2S",
    formula: "C3H7NO2S",
    name: "システイン (Cysteine)",
    geometry: "キラル四面体骨格 (チオール側鎖 -SH)",
    signature: "C(C-1,C-1,H-1,N-1)|C(C-1,H-1,H-1,S-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|H(S-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-2)|S(C-1,H-1)",
    desc: "側鎖に反応性の高いチオール基(-SH)を持つ含硫アミノ酸だ。システイン同士が酸化されて作るジスルフィド結合(S-S)は、タンパク質の立体構造を強固に固定する。",
    model3D: {
      atoms: [
        { type: "N", x: -1.52, y: -0.95, z: 0.12 },
        { type: "C", x: -0.22, y: -0.28, z: -0.33 },
        { type: "C", x: 0.98, y: -1.18, z: -0.48 },
        { type: "O", x: 0.98, y: -2.38, z: -0.68 },
        { type: "O", x: 2.15, y: -0.48, z: -0.28 },
        { type: "C", x: -0.22, y: 0.88, z: 0.65 },
        { type: "S", x: -0.22, y: 2.48, z: -0.21 },
        { type: "H", x: -2.25, y: -0.28, z: -0.11 },
        { type: "H", x: -1.62, y: -1.78, z: -0.45 },
        { type: "H", x: -0.22, y: 0.12, z: -1.35 },
        { type: "H", x: 2.88, y: -1.12, z: -0.38 },
        { type: "H", x: -1.09, y: 0.88, z: 1.32 },
        { type: "H", x: 0.65, y: 0.88, z: 1.32 },
        { type: "H", x: -0.22, y: 3.25, z: 0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 0, to: 7, order: 1 },
        { from: 0, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 }
      ]
    }
  },
  {
    id: "C8H8_CUBANE",
    formula: "C8H8",
    name: "キュバン (Cubane)",
    geometry: "正六面体 / 立方体構造 (結合角 90度)",
    signature: "C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "8個の炭素原子が完璧な立方体の頂点を形作るプラトン炭化水素だ。本来の正四面体角109.5度から90度へ極限まで曲げられた結合ひずみにより、極めて高いエネルギーを蓄えている。",
    model3D: {
      atoms: [
        { type: "C", x: -0.78, y: -0.78, z: -0.78 },
        { type: "C", x: 0.78, y: -0.78, z: -0.78 },
        { type: "C", x: 0.78, y: 0.78, z: -0.78 },
        { type: "C", x: -0.78, y: 0.78, z: -0.78 },
        { type: "C", x: -0.78, y: -0.78, z: 0.78 },
        { type: "C", x: 0.78, y: -0.78, z: 0.78 },
        { type: "C", x: 0.78, y: 0.78, z: 0.78 },
        { type: "C", x: -0.78, y: 0.78, z: 0.78 },
        { type: "H", x: -1.42, y: -1.42, z: -1.42 },
        { type: "H", x: 1.42, y: -1.42, z: -1.42 },
        { type: "H", x: 1.42, y: 1.42, z: -1.42 },
        { type: "H", x: -1.42, y: 1.42, z: -1.42 },
        { type: "H", x: -1.42, y: -1.42, z: 1.42 },
        { type: "H", x: 1.42, y: -1.42, z: 1.42 },
        { type: "H", x: 1.42, y: 1.42, z: 1.42 },
        { type: "H", x: -1.42, y: 1.42, z: 1.42 }
      ],
      bonds: [
        { from: 0, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 5, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 7, to: 15, order: 1 },
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 0, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 4, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "C4H4N2O2",
    formula: "C4H4N2O2",
    name: "ウラシル (Uracil)",
    geometry: "ピリミジン平面六員環 (RNA塩基)",
    signature: "C(C-1,C-2,H-1)|C(C-1,N-1,O-2)|C(C-2,H-1,N-1)|C(N-1,N-1,O-2)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|N(C-1,C-1,H-1)|N(C-1,C-1,H-1)|O(C-2)|O(C-2)",
    desc: "RNA(リボ核酸)を構成する4種の核酸塩基の一つで、アデニンと2本の水素結合で相補的に対合する。DNAでは化学的安定性を高めるためメチル化されたチミンに置き換わっている。",
    model3D: {
      atoms: [
        { type: "N", x: -1.19, y: -0.68, z: 0.00 },
        { type: "C", x: -0.01, y: -1.36, z: 0.00 },
        { type: "N", x: 1.17, y: -0.68, z: 0.00 },
        { type: "C", x: 1.17, y: 0.68, z: 0.00 },
        { type: "C", x: -0.01, y: 1.36, z: 0.00 },
        { type: "C", x: -1.19, y: 0.68, z: 0.00 },
        { type: "O", x: -0.01, y: -2.58, z: 0.00 },
        { type: "O", x: 2.23, y: 1.29, z: 0.00 },
        { type: "H", x: -2.06, y: -1.18, z: 0.00 },
        { type: "H", x: 2.04, y: -1.18, z: 0.00 },
        { type: "H", x: -0.01, y: 2.44, z: 0.00 },
        { type: "H", x: -2.13, y: 1.22, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 2 },
        { from: 3, to: 7, order: 2 },
        { from: 0, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 }
      ]
    }
  },
  {
    id: "C8H10N4O2",
    formula: "C8H10N4O2",
    name: "カフェイン (Caffeine)",
    geometry: "プリン二環性平面骨格 + メチル基x3",
    signature: "C(C-1,C-2,N-1)|C(C-1,N-1,O-2)|C(C-2,N-1,N-1)|C(H-1,H-1,H-1,N-1)|C(H-1,H-1,H-1,N-1)|C(H-1,H-1,H-1,N-1)|C(H-1,N-1,N-2)|C(N-1,N-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|N(C-1,C-1,C-1)|N(C-1,C-1,C-1)|N(C-1,C-1,C-1)|N(C-1,C-2)|O(C-2)|O(C-2)",
    desc: "コーヒーや茶葉に含まれる代表的なプリンアルカロイドだ。睡眠を促すアデノシンと酷似した立体骨格を持つため、脳内のアデノシン受容体に先回りして結合し覚醒作用をもたらす。",
    model3D: {
      atoms: [
        { type: "N", x: -1.29, y: 1.24, z: 0.00 },
        { type: "C", x: -0.09, y: 1.94, z: 0.00 },
        { type: "N", x: 1.11, y: 1.24, z: 0.00 },
        { type: "C", x: 1.11, y: -0.16, z: 0.00 },
        { type: "C", x: -0.09, y: -0.86, z: 0.00 },
        { type: "C", x: -1.29, y: -0.16, z: 0.00 },
        { type: "N", x: 0.33, y: -2.18, z: 0.00 },
        { type: "C", x: 1.66, y: -2.18, z: 0.00 },
        { type: "N", x: 2.13, y: -0.94, z: 0.00 },
        { type: "O", x: -0.09, y: 3.16, z: 0.00 },
        { type: "O", x: -2.35, y: -0.78, z: 0.00 },
        { type: "C", x: -2.54, y: 1.96, z: 0.00 },
        { type: "C", x: 2.36, y: 1.96, z: 0.00 },
        { type: "C", x: -0.54, y: -3.34, z: 0.00 },
        { type: "H", x: 2.29, y: -3.06, z: 0.00 },
        { type: "H", x: -3.41, y: 1.30, z: 0.00 },
        { type: "H", x: -2.54, y: 2.59, z: 0.89 },
        { type: "H", x: -2.54, y: 2.59, z: -0.89 },
        { type: "H", x: 3.23, y: 1.30, z: 0.00 },
        { type: "H", x: 2.36, y: 2.59, z: 0.89 },
        { type: "H", x: 2.36, y: 2.59, z: -0.89 },
        { type: "H", x: -1.57, y: -3.01, z: 0.00 },
        { type: "H", x: -0.34, y: -3.94, z: 0.89 },
        { type: "H", x: -0.34, y: -3.94, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 1 },
        { from: 4, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 2 },
        { from: 8, to: 3, order: 1 },
        { from: 1, to: 9, order: 2 },
        { from: 5, to: 10, order: 2 },
        { from: 0, to: 11, order: 1 },
        { from: 2, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 },
        { from: 7, to: 14, order: 1 },
        { from: 11, to: 15, order: 1 },
        { from: 11, to: 16, order: 1 },
        { from: 11, to: 17, order: 1 },
        { from: 12, to: 18, order: 1 },
        { from: 12, to: 19, order: 1 },
        { from: 12, to: 20, order: 1 },
        { from: 13, to: 21, order: 1 },
        { from: 13, to: 22, order: 1 },
        { from: 13, to: 23, order: 1 }
      ]
    }
  },

  {
    id: "C7H6O",
    formula: "C7H6O",
    name: "ベンズアルデヒド (Benzaldehyde)",
    geometry: "芳香族平面構造 (フェニル基 + アルデヒド基)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,H-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-2)",
    desc: "アーモンドや杏仁豆腐特有の甘い香りの主成分だ。ベンゼン環にアルデヒド基(-CHO)が直結した最もシンプルな芳香族アルデヒドであり、香料や医薬品の出発原料となる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.87, y: -0.01, z: 0.00 },
        { type: "C", x: 0.17, y: 1.21, z: 0.00 },
        { type: "C", x: -1.23, y: 1.21, z: 0.00 },
        { type: "C", x: -1.93, y: -0.01, z: 0.00 },
        { type: "C", x: -1.23, y: -1.22, z: 0.00 },
        { type: "C", x: 0.17, y: -1.22, z: 0.00 },
        { type: "H", x: 0.71, y: 2.14, z: 0.00 },
        { type: "H", x: -1.77, y: 2.14, z: 0.00 },
        { type: "H", x: -3.01, y: -0.01, z: 0.00 },
        { type: "H", x: -1.77, y: -2.15, z: 0.00 },
        { type: "H", x: 0.71, y: -2.15, z: 0.00 },
        { type: "C", x: 2.35, y: -0.01, z: 0.00 },
        { type: "O", x: 3.02, y: 1.03, z: 0.00 },
        { type: "H", x: 2.89, y: -0.97, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 },
        { from: 0, to: 11, order: 1 },
        { from: 11, to: 12, order: 2 },
        { from: 11, to: 13, order: 1 }
      ]
    }
  },
  {
    id: "C7H6O2",
    formula: "C7H6O2",
    name: "安息香酸 (Benzoic Acid)",
    geometry: "芳香族平面構造 (フェニル基 + カルボキシ基)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)|O(C-2)",
    desc: "ベリー類などの植物にも天然に含まれる最も基本的な芳香族カルボン酸だ。静菌作用を持つため食品保存料(安息香酸ナトリウム)としても広く利用されている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.61, y: 0.06, z: 0.00 },
        { type: "C", x: -0.09, y: 1.27, z: 0.00 },
        { type: "C", x: -1.49, y: 1.27, z: 0.00 },
        { type: "C", x: -2.19, y: 0.06, z: 0.00 },
        { type: "C", x: -1.49, y: -1.15, z: 0.00 },
        { type: "C", x: -0.09, y: -1.15, z: 0.00 },
        { type: "H", x: 0.45, y: 2.21, z: 0.00 },
        { type: "H", x: -2.03, y: 2.21, z: 0.00 },
        { type: "H", x: -3.27, y: 0.06, z: 0.00 },
        { type: "H", x: -2.03, y: -2.09, z: 0.00 },
        { type: "H", x: 0.45, y: -2.09, z: 0.00 },
        { type: "C", x: 2.09, y: 0.06, z: 0.00 },
        { type: "O", x: 2.73, y: 1.12, z: 0.00 },
        { type: "O", x: 2.73, y: -1.00, z: 0.00 },
        { type: "H", x: 3.69, y: -0.86, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 },
        { from: 0, to: 11, order: 1 },
        { from: 11, to: 12, order: 2 },
        { from: 11, to: 13, order: 1 },
        { from: 13, to: 14, order: 1 }
      ]
    }
  },
  {
    id: "C6H6S",
    formula: "C6H6S",
    name: "チオフェノール (Thiophenol)",
    geometry: "芳香族平面 + 折れ線形チオール基(-SH)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,S-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(S-1)|S(C-1,H-1)",
    desc: "フェノールの酸素原子を硫黄(S)に置き換えた芳香族チオールだ。O-H結合より弱いS-H結合ゆえにフェノールよりも強い酸性を示し、金属表面への自己組織化単分子膜にも使われる。",
    model3D: {
      atoms: [
        { type: "C", x: 1.07, y: -0.10, z: 0.00 },
        { type: "C", x: 0.37, y: 1.12, z: 0.00 },
        { type: "C", x: -1.03, y: 1.12, z: 0.00 },
        { type: "C", x: -1.73, y: -0.10, z: 0.00 },
        { type: "C", x: -1.03, y: -1.31, z: 0.00 },
        { type: "C", x: 0.37, y: -1.31, z: 0.00 },
        { type: "H", x: 0.91, y: 2.05, z: 0.00 },
        { type: "H", x: -1.57, y: 2.05, z: 0.00 },
        { type: "H", x: -2.81, y: -0.10, z: 0.00 },
        { type: "H", x: -1.57, y: -2.24, z: 0.00 },
        { type: "H", x: 0.91, y: -2.24, z: 0.00 },
        { type: "S", x: 2.83, y: -0.10, z: 0.00 },
        { type: "H", x: 3.32, y: 1.14, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 },
        { from: 0, to: 11, order: 1 },
        { from: 11, to: 12, order: 1 }
      ]
    }
  },
  {
    id: "C7H6O3",
    formula: "C7H6O3",
    name: "サリチル酸 (Salicylic Acid)",
    geometry: "オルト二置換ベンゼン環 (分子内水素結合)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "ヤナギの樹皮から見出された鎮痛・角質軟化成分だ。隣り合う-OH基と-COOH基が分子内で水素結合を形成して平面性を保ち、アスピリン合成の直接の原料となる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.50, y: -0.09, z: 0.00 },
        { type: "C", x: -0.20, y: 1.12, z: 0.00 },
        { type: "C", x: -1.60, y: 1.12, z: 0.00 },
        { type: "C", x: -2.30, y: -0.09, z: 0.00 },
        { type: "C", x: -1.60, y: -1.30, z: 0.00 },
        { type: "C", x: -0.20, y: -1.30, z: 0.00 },
        { type: "H", x: -2.14, y: 2.06, z: 0.00 },
        { type: "H", x: -3.38, y: -0.09, z: 0.00 },
        { type: "H", x: -2.14, y: -2.24, z: 0.00 },
        { type: "H", x: 0.34, y: -2.24, z: 0.00 },
        { type: "C", x: 1.98, y: -0.09, z: 0.00 },
        { type: "O", x: 2.62, y: 0.97, z: 0.00 },
        { type: "O", x: 2.62, y: -1.15, z: 0.00 },
        { type: "H", x: 3.58, y: -1.01, z: 0.00 },
        { type: "O", x: 0.48, y: 2.30, z: 0.00 },
        { type: "H", x: 1.42, y: 2.06, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 5, to: 9, order: 1 },
        { from: 0, to: 10, order: 1 },
        { from: 10, to: 11, order: 2 },
        { from: 10, to: 12, order: 1 },
        { from: 12, to: 13, order: 1 },
        { from: 1, to: 14, order: 1 },
        { from: 14, to: 15, order: 1 }
      ]
    }
  },
  {
    id: "C9H8O4",
    formula: "C9H8O4",
    name: "アスピリン (Aspirin)",
    geometry: "オルト置換芳香環 (カルボキシ基 + アセトキシ基)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,C-1)|O(C-1,H-1)|O(C-2)|O(C-2)",
    desc: "サリチル酸のフェノール性水酸基をアセチル化して胃への刺激を和らげた世界初の合成医薬品だ。シクロオキシゲナーゼ酵素を阻害して痛みや炎症を鎮める。",
    model3D: {
      atoms: [
        { type: "C", x: 0.49, y: -1.36, z: 0.00 },
        { type: "C", x: -0.21, y: -0.15, z: 0.00 },
        { type: "C", x: -1.61, y: -0.15, z: 0.00 },
        { type: "C", x: -2.31, y: -1.36, z: 0.00 },
        { type: "C", x: -1.61, y: -2.57, z: 0.00 },
        { type: "C", x: -0.21, y: -2.57, z: 0.00 },
        { type: "H", x: -2.15, y: 0.79, z: 0.00 },
        { type: "H", x: -3.39, y: -1.36, z: 0.00 },
        { type: "H", x: -2.15, y: -3.51, z: 0.00 },
        { type: "H", x: 0.33, y: -3.51, z: 0.00 },
        { type: "C", x: 1.97, y: -1.36, z: 0.00 },
        { type: "O", x: 2.61, y: -2.42, z: 0.00 },
        { type: "O", x: 2.61, y: -0.30, z: 0.00 },
        { type: "H", x: 3.57, y: -0.44, z: 0.00 },
        { type: "O", x: 0.47, y: 1.03, z: 0.00 },
        { type: "C", x: -0.19, y: 2.22, z: 0.00 },
        { type: "O", x: -1.41, y: 2.29, z: 0.00 },
        { type: "C", x: 0.65, y: 3.46, z: 0.00 },
        { type: "H", x: 1.71, y: 3.19, z: 0.00 },
        { type: "H", x: 0.44, y: 4.06, z: 0.89 },
        { type: "H", x: 0.44, y: 4.06, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 5, to: 9, order: 1 },
        { from: 0, to: 10, order: 1 },
        { from: 10, to: 11, order: 2 },
        { from: 10, to: 12, order: 1 },
        { from: 12, to: 13, order: 1 },
        { from: 1, to: 14, order: 1 },
        { from: 14, to: 15, order: 1 },
        { from: 15, to: 16, order: 2 },
        { from: 15, to: 17, order: 1 },
        { from: 17, to: 18, order: 1 },
        { from: 17, to: 19, order: 1 },
        { from: 17, to: 20, order: 1 }
      ]
    }
  },
  {
    id: "C8H8O3",
    formula: "C8H8O3",
    name: "バニリン (Vanillin)",
    geometry: "三置換ベンゼン環 (-CHO / -OCH3 / -OH)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|C(C-1,H-1,O-2)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,C-1)|O(C-1,H-1)|O(C-2)",
    desc: "バニラビーンズの芳醇な甘い香りを決定づける天然芳香族アルデヒドだ。ベンゼン環上にアルデヒド基・メトキシ基・ヒドロキシ基が絶妙な位置関係で配置されている。",
    model3D: {
      atoms: [
        { type: "C", x: 1.32, y: -0.78, z: 0.00 },
        { type: "C", x: 0.62, y: 0.43, z: 0.00 },
        { type: "C", x: -0.78, y: 0.43, z: 0.00 },
        { type: "C", x: -1.48, y: -0.78, z: 0.00 },
        { type: "C", x: -0.78, y: -2.00, z: 0.00 },
        { type: "C", x: 0.62, y: -2.00, z: 0.00 },
        { type: "H", x: 1.16, y: 1.36, z: 0.00 },
        { type: "H", x: -1.32, y: -2.93, z: 0.00 },
        { type: "H", x: 1.16, y: -2.93, z: 0.00 },
        { type: "C", x: 2.80, y: -0.78, z: 0.00 },
        { type: "O", x: 3.47, y: 0.26, z: 0.00 },
        { type: "H", x: 3.34, y: -1.74, z: 0.00 },
        { type: "O", x: -2.84, y: -0.78, z: 0.00 },
        { type: "H", x: -3.30, y: -1.63, z: 0.00 },
        { type: "O", x: -1.46, y: 1.61, z: 0.00 },
        { type: "C", x: -0.76, y: 2.84, z: 0.00 },
        { type: "H", x: -1.50, y: 3.64, z: 0.00 },
        { type: "H", x: -0.13, y: 2.90, z: 0.89 },
        { type: "H", x: -0.13, y: 2.90, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 4, to: 7, order: 1 },
        { from: 5, to: 8, order: 1 },
        { from: 0, to: 9, order: 1 },
        { from: 9, to: 10, order: 2 },
        { from: 9, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 },
        { from: 12, to: 13, order: 1 },
        { from: 2, to: 14, order: 1 },
        { from: 14, to: 15, order: 1 },
        { from: 15, to: 16, order: 1 },
        { from: 15, to: 17, order: 1 },
        { from: 15, to: 18, order: 1 }
      ]
    }
  },
  {
    id: "C8H9NO2",
    formula: "C8H9NO2",
    name: "アセトアミノフェン (Acetaminophen)",
    geometry: "パラ二置換ベンゼン環 (-OH / -NHCOCH3)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,N-1)|C(C-1,C-2,O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,N-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(O-1)|N(C-1,C-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "世界で最も広く使われる解熱鎮痛薬の一つ(別名パラセタモール)だ。ベンゼン環の両端にヒドロキシ基とアセトアミド基が直線状に並ぶシンプルな分子構造を持つ。",
    model3D: {
      atoms: [
        { type: "C", x: -0.00, y: 0.28, z: 0.00 },
        { type: "C", x: -0.70, y: 1.50, z: 0.00 },
        { type: "C", x: -2.10, y: 1.50, z: 0.00 },
        { type: "C", x: -2.80, y: 0.28, z: 0.00 },
        { type: "C", x: -2.10, y: -0.93, z: 0.00 },
        { type: "C", x: -0.70, y: -0.93, z: 0.00 },
        { type: "H", x: -0.16, y: 2.43, z: 0.00 },
        { type: "H", x: -2.64, y: 2.43, z: 0.00 },
        { type: "H", x: -2.64, y: -1.86, z: 0.00 },
        { type: "H", x: -0.16, y: -1.86, z: 0.00 },
        { type: "O", x: -4.16, y: 0.28, z: 0.00 },
        { type: "H", x: -4.62, y: 1.13, z: 0.00 },
        { type: "N", x: 1.40, y: 0.28, z: 0.00 },
        { type: "H", x: 1.90, y: 1.16, z: 0.00 },
        { type: "C", x: 2.15, y: -0.88, z: 0.00 },
        { type: "O", x: 1.62, y: -2.00, z: 0.00 },
        { type: "C", x: 3.65, y: -0.74, z: 0.00 },
        { type: "H", x: 4.12, y: -1.73, z: 0.00 },
        { type: "H", x: 3.98, y: -0.18, z: 0.89 },
        { type: "H", x: 3.98, y: -0.18, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 5, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 10, to: 11, order: 1 },
        { from: 0, to: 12, order: 1 },
        { from: 12, to: 13, order: 1 },
        { from: 12, to: 14, order: 1 },
        { from: 14, to: 15, order: 2 },
        { from: 14, to: 16, order: 1 },
        { from: 16, to: 17, order: 1 },
        { from: 16, to: 18, order: 1 },
        { from: 16, to: 19, order: 1 }
      ]
    }
  },
  {
    id: "C8H11NO2",
    formula: "C8H11NO2",
    name: "ドーパミン (Dopamine)",
    geometry: "カテコール環 + エチルアミン側鎖",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,H-1,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|C(C-1,H-1,H-1,N-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|H(O-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-1,H-1)",
    desc: "脳内で意欲・快感・運動調節を担うカテコールアミン系神経伝達物質だ。2つのヒドロキシ基を持つベンゼン環にエチルアミン鎖が伸びた構造を持つ。",
    model3D: {
      atoms: [
        { type: "C", x: 0.16, y: 0.37, z: 0.00 },
        { type: "C", x: -0.54, y: 1.58, z: 0.00 },
        { type: "C", x: -1.94, y: 1.58, z: 0.00 },
        { type: "C", x: -2.64, y: 0.37, z: 0.00 },
        { type: "C", x: -1.94, y: -0.84, z: 0.00 },
        { type: "C", x: -0.54, y: -0.84, z: 0.00 },
        { type: "H", x: -0.00, y: 2.52, z: 0.00 },
        { type: "H", x: -2.48, y: 2.52, z: 0.00 },
        { type: "H", x: -0.00, y: -1.78, z: 0.00 },
        { type: "O", x: -4.00, y: 0.37, z: 0.00 },
        { type: "H", x: -4.46, y: 1.22, z: 0.00 },
        { type: "O", x: -2.62, y: -2.02, z: 0.00 },
        { type: "H", x: -3.56, y: -1.78, z: 0.00 },
        { type: "C", x: 1.66, y: 0.37, z: 0.00 },
        { type: "H", x: 2.04, y: 0.99, z: 0.82 },
        { type: "H", x: 2.04, y: 0.99, z: -0.82 },
        { type: "C", x: 2.41, y: -0.95, z: 0.00 },
        { type: "H", x: 2.04, y: -1.57, z: 0.82 },
        { type: "H", x: 2.04, y: -1.57, z: -0.82 },
        { type: "N", x: 3.86, y: -0.88, z: 0.00 },
        { type: "H", x: 4.24, y: -0.31, z: 0.76 },
        { type: "H", x: 4.24, y: -0.31, z: -0.76 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 5, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 9, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 0, to: 13, order: 1 },
        { from: 13, to: 14, order: 1 },
        { from: 13, to: 15, order: 1 },
        { from: 13, to: 16, order: 1 },
        { from: 16, to: 17, order: 1 },
        { from: 16, to: 18, order: 1 },
        { from: 16, to: 19, order: 1 },
        { from: 19, to: 20, order: 1 },
        { from: 19, to: 21, order: 1 }
      ]
    }
  },
  {
    id: "C9H8O",
    formula: "C9H8O",
    name: "シンナムアルデヒド (Cinnamaldehyde)",
    geometry: "共役トランス平面構造 (フェニル基 + アクロレイン鎖)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,H-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-2)",
    desc: "シナモン(桂皮)特有のスパイシーで甘い香りの主成分だ。ベンゼン環から二重結合とアルデヒド基まで共役系が一直線に伸びた平面構造をとる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.08, y: 0.33, z: 0.00 },
        { type: "C", x: -0.78, y: 1.54, z: 0.00 },
        { type: "C", x: -2.18, y: 1.54, z: 0.00 },
        { type: "C", x: -2.88, y: 0.33, z: 0.00 },
        { type: "C", x: -2.18, y: -0.89, z: 0.00 },
        { type: "C", x: -0.78, y: -0.89, z: 0.00 },
        { type: "H", x: -0.24, y: 2.47, z: 0.00 },
        { type: "H", x: -2.72, y: 2.47, z: 0.00 },
        { type: "H", x: -3.96, y: 0.33, z: 0.00 },
        { type: "H", x: -2.72, y: -1.82, z: 0.00 },
        { type: "H", x: -0.24, y: -1.82, z: 0.00 },
        { type: "C", x: 1.38, y: 0.33, z: 0.00 },
        { type: "H", x: 1.92, y: 1.27, z: 0.00 },
        { type: "C", x: 2.08, y: -0.83, z: 0.00 },
        { type: "H", x: 1.54, y: -1.77, z: 0.00 },
        { type: "C", x: 3.54, y: -0.83, z: 0.00 },
        { type: "O", x: 4.20, y: -1.85, z: 0.00 },
        { type: "H", x: 4.08, y: 0.13, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 },
        { from: 0, to: 11, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 11, to: 13, order: 2 },
        { from: 13, to: 14, order: 1 },
        { from: 13, to: 15, order: 1 },
        { from: 15, to: 16, order: 2 },
        { from: 15, to: 17, order: 1 }
      ]
    }
  },

{
    id: "C6H6",
    formula: "C6H6",
    name: "ベンゼン (Benzene)",
    geometry: "正六角形平面構造 (6π電子芳香族)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "6個の炭素原子が正六角形に結合した最も基本的な芳香族炭化水素だ。6個のπ電子が環全体に非局在化しており、高い共鳴安定性を持つ。",
    model3D: {
      atoms: [
        { type: "C", x: 1.40, y: 0.00, z: 0.00 },
        { type: "C", x: 0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -1.40, y: 0.00, z: 0.00 },
        { type: "C", x: -0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 0.70, y: -1.21, z: 0.00 },
        { type: "H", x: 2.48, y: 0.00, z: 0.00 },
        { type: "H", x: 1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -2.48, y: 0.00, z: 0.00 },
        { type: "H", x: -1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 1.24, y: -2.15, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 }
      ]
    }
  },



  {
    id: "C10H8",
    formula: "C10H8",
    name: "ナフタレン (Naphthalene)",
    geometry: "縮合二環式芳香族平面構造 (10π電子系)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "2つのベンゼン環が一辺を共有して縮合した最も基本的な多環芳香族炭化水素だ。10個のπ電子が二環全体に非局在化しており、昇華性を持つ。",
    model3D: {
      atoms: [
        { type: "C", x: -2.45, y: 0.60, z: 0.00 },
        { type: "C", x: -1.75, y: 1.81, z: 0.00 },
        { type: "C", x: -0.35, y: 1.81, z: 0.00 },
        { type: "C", x: 0.35, y: 0.60, z: 0.00 },
        { type: "C", x: -0.35, y: -0.60, z: 0.00 },
        { type: "C", x: -1.75, y: -0.60, z: 0.00 },
        { type: "C", x: 1.75, y: 0.60, z: 0.00 },
        { type: "C", x: 2.45, y: -0.60, z: 0.00 },
        { type: "C", x: 1.75, y: -1.81, z: 0.00 },
        { type: "C", x: 0.35, y: -1.81, z: 0.00 },
        { type: "H", x: -3.53, y: 0.60, z: 0.00 },
        { type: "H", x: -2.29, y: 2.75, z: 0.00 },
        { type: "H", x: 0.19, y: 2.75, z: 0.00 },
        { type: "H", x: -2.29, y: -1.54, z: 0.00 },
        { type: "H", x: 2.29, y: 1.54, z: 0.00 },
        { type: "H", x: 3.53, y: -0.60, z: 0.00 },
        { type: "H", x: 2.29, y: -2.75, z: 0.00 },
        { type: "H", x: -0.19, y: -2.75, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 7, to: 8, order: 1 },
        { from: 8, to: 9, order: 2 },
        { from: 9, to: 4, order: 1 },
        { from: 0, to: 10, order: 1 },
        { from: 1, to: 11, order: 1 },
        { from: 2, to: 12, order: 1 },
        { from: 5, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 7, to: 15, order: 1 },
        { from: 8, to: 16, order: 1 },
        { from: 9, to: 17, order: 1 }
      ]
    }
  },
  {
    id: "C10H20O",
    formula: "C10H20O",
    name: "メントール (Menthol)",
    geometry: "いす型シクロヘキサン環 (環状モノテルペンアルコール)",
    signature: "C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "ハッカ(ミント)の清涼感を生み出す環状アルコールだ。いす型六員環のエクアトリアル位にヒドロキシ基・イソプロピル基・メチル基の3つがすべて張り出した安定立体構造をとる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.96, y: 0.39, z: -0.71 },
        { type: "C", x: 0.23, y: -0.05, z: 0.55 },
        { type: "C", x: -1.21, y: 0.39, z: 0.55 },
        { type: "C", x: -1.94, y: -0.05, z: -0.71 },
        { type: "C", x: -1.21, y: 0.39, z: -1.97 },
        { type: "C", x: 0.23, y: -0.05, z: -1.97 },
        { type: "O", x: 2.29, y: -0.08, z: -0.71 },
        { type: "H", x: 2.86, y: 0.69, z: -0.71 },
        { type: "H", x: 0.96, y: 1.47, z: -0.71 },
        { type: "C", x: 0.93, y: 0.42, z: 1.84 },
        { type: "H", x: 0.23, y: -1.13, z: 0.55 },
        { type: "H", x: 0.93, y: 1.50, z: 1.84 },
        { type: "C", x: 2.36, y: -0.08, z: 1.84 },
        { type: "C", x: 0.23, y: -0.08, z: 3.11 },
        { type: "H", x: 3.31, y: 0.27, z: 1.84 },
        { type: "H", x: 2.71, y: -1.03, z: 2.36 },
        { type: "H", x: 2.71, y: -1.03, z: 1.32 },
        { type: "H", x: 0.23, y: 0.27, z: 4.06 },
        { type: "H", x: -0.42, y: -0.93, z: 3.46 },
        { type: "H", x: 0.88, y: -0.93, z: 3.46 },
        { type: "H", x: -1.21, y: 1.47, z: 0.55 },
        { type: "H", x: -1.76, y: -0.06, z: 1.37 },
        { type: "H", x: -2.89, y: 0.40, z: -0.71 },
        { type: "H", x: -1.94, y: -1.13, z: -0.71 },
        { type: "H", x: 0.78, y: 0.40, z: -2.79 },
        { type: "H", x: 0.23, y: -1.13, z: -1.97 },
        { type: "C", x: -1.91, y: -0.08, z: -3.26 },
        { type: "H", x: -1.21, y: 1.47, z: -1.97 },
        { type: "H", x: -2.86, y: 0.27, z: -3.26 },
        { type: "H", x: -2.26, y: -1.03, z: -2.74 },
        { type: "H", x: -2.26, y: -1.03, z: -3.78 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 0, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 9, to: 11, order: 1 },
        { from: 9, to: 12, order: 1 },
        { from: 9, to: 13, order: 1 },
        { from: 12, to: 14, order: 1 },
        { from: 12, to: 15, order: 1 },
        { from: 12, to: 16, order: 1 },
        { from: 13, to: 17, order: 1 },
        { from: 13, to: 18, order: 1 },
        { from: 13, to: 19, order: 1 },
        { from: 2, to: 20, order: 1 },
        { from: 2, to: 21, order: 1 },
        { from: 3, to: 22, order: 1 },
        { from: 3, to: 23, order: 1 },
        { from: 5, to: 24, order: 1 },
        { from: 5, to: 25, order: 1 },
        { from: 4, to: 26, order: 1 },
        { from: 4, to: 27, order: 1 },
        { from: 26, to: 28, order: 1 },
        { from: 26, to: 29, order: 1 },
        { from: 26, to: 30, order: 1 }
      ]
    }
  },
  {
    id: "C10H16",
    formula: "C10H16",
    name: "リモネン (Limonene)",
    geometry: "シクロヘキセン環 (環状モノテルペン炭化水素)",
    signature: "C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-2,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-2,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "レモンやオレンジなど柑橘類の果皮に豊富に含まれる爽やかな香気成分だ。2つの二重結合と不斉炭素を持つ天然テルペンで、植物の防御物質としても働く。",
    model3D: {
      atoms: [
        { type: "C", x: 2.19, y: 0.16, z: -0.06 },
        { type: "C", x: 1.48, y: 1.39, z: -0.06 },
        { type: "C", x: 0.04, y: 1.39, z: 0.18 },
        { type: "C", x: -0.68, y: 0.16, z: -0.30 },
        { type: "C", x: 0.04, y: -1.07, z: 0.18 },
        { type: "C", x: 1.48, y: -1.07, z: -0.24 },
        { type: "C", x: 3.67, y: 0.16, z: -0.06 },
        { type: "H", x: 4.19, y: 1.08, z: -0.06 },
        { type: "H", x: 4.19, y: -0.30, z: 0.74 },
        { type: "H", x: 4.19, y: -0.30, z: -0.86 },
        { type: "H", x: 2.02, y: 2.33, z: -0.06 },
        { type: "H", x: -0.41, y: 2.04, z: 0.93 },
        { type: "H", x: -0.41, y: 2.04, z: -0.57 },
        { type: "H", x: -1.13, y: 0.16, z: -1.28 },
        { type: "C", x: -2.11, y: 0.16, z: 0.19 },
        { type: "C", x: -2.78, y: 1.30, z: 0.19 },
        { type: "C", x: -2.81, y: -1.17, z: 0.19 },
        { type: "H", x: -3.86, y: 1.30, z: 0.19 },
        { type: "H", x: -2.24, y: 2.25, z: 0.19 },
        { type: "H", x: -3.86, y: -1.42, z: 0.19 },
        { type: "H", x: -3.06, y: -1.82, z: 1.04 },
        { type: "H", x: -3.06, y: -1.82, z: -0.66 },
        { type: "H", x: -0.41, y: -1.72, z: 0.93 },
        { type: "H", x: -0.41, y: -1.72, z: -0.57 },
        { type: "H", x: 1.93, y: -1.72, z: 0.51 },
        { type: "H", x: 1.93, y: -1.72, z: -0.99 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 6, to: 8, order: 1 },
        { from: 6, to: 9, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
        { from: 2, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 },
        { from: 3, to: 14, order: 1 },
        { from: 14, to: 15, order: 2 },
        { from: 14, to: 16, order: 1 },
        { from: 15, to: 17, order: 1 },
        { from: 15, to: 18, order: 1 },
        { from: 16, to: 19, order: 1 },
        { from: 16, to: 20, order: 1 },
        { from: 16, to: 21, order: 1 },
        { from: 4, to: 22, order: 1 },
        { from: 4, to: 23, order: 1 },
       { from: 5, to: 24, order: 1 },
        { from: 5, to: 25, order: 1 }
      ]
    }
  },
  {
    id: "C3H7NO2",
    formula: "C3H7NO2",
    name: "アラニン (Alanine)",
    geometry: "キラル四面体骨格 (メチル側鎖アミノ酸)",
    signature: "C(C-1,C-1,H-1,N-1)|C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "グリシンの次にシンプルなタンパク質構成アミノ酸だ。側鎖にメチル基(-CH3)を持つ疎水性アミノ酸であり、筋肉のエネルギー代謝(グルコース・アラニン回路)でも重要な役割を果たす。",
    model3D: {
      atoms: [
        { type: "C", x: -0.23, y: -0.01, z: -0.25 },
        { type: "N", x: -1.58, y: -0.56, z: 0.10 },
        { type: "C", x: 0.92, y: -0.93, z: -0.40 },
        { type: "O", x: 0.92, y: -2.13, z: -0.60 },
        { type: "O", x: 2.09, y: -0.23, z: -0.20 },
        { type: "C", x: -0.18, y: 1.17, z: 0.70 },
        { type: "H", x: -0.23, y: 0.41, z: -1.27 },
        { type: "H", x: -2.31, y: 0.11, z: -0.13 },
        { type: "H", x: -1.68, y: -1.39, z: -0.47 },
        { type: "H", x: 2.82, y: -0.87, z: -0.30 },
        { type: "H", x: -1.08, y: 1.81, z: 0.60 },
        { type: "H", x: 0.69, y: 1.79, z: 0.47 },
        { type: "H", x: -0.11, y: 0.81, z: 1.73 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 }
      ]
    }
  },
  {
    id: "C3H7NO3",
    formula: "C3H7NO3",
    name: "セリン (Serine)",
    geometry: "キラル四面体骨格 (ヒドロキシメチル側鎖)",
    signature: "C(C-1,C-1,H-1,N-1)|C(C-1,H-1,H-1,O-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|H(O-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "側鎖にヒドロキシ基(-OH)を持つ極性アミノ酸だ。多くの消化酵素やシグナル伝達タンパク質の活性中心に位置し、リン酸化によって酵素のオン・オフを切り替えるスイッチとなる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.22, y: -0.25, z: -0.29 },
        { type: "N", x: -1.57, y: -0.80, z: 0.06 },
        { type: "C", x: 0.93, y: -1.18, z: -0.44 },
        { type: "O", x: 0.93, y: -2.38, z: -0.64 },
        { type: "O", x: 2.10, y: -0.47, z: -0.24 },
        { type: "C", x: -0.17, y: 0.93, z: 0.66 },
        { type: "O", x: -0.17, y: 2.17, z: -0.07 },
        { type: "H", x: -0.22, y: 0.17, z: -1.31 },
        { type: "H", x: -2.30, y: -0.13, z: -0.17 },
        { type: "H", x: -1.67, y: -1.63, z: -0.51 },
        { type: "H", x: 2.83, y: -1.11, z: -0.34 },
        { type: "H", x: -1.04, y: 0.93, z: 1.33 },
        { type: "H", x: 0.70, y: 0.93, z: 1.33 },
        { type: "H", x: -0.17, y: 2.87, z: 0.60 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 0, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 }
      ]
    }
  },
  {
    id: "C3H6O3",
    formula: "C3H6O3",
    name: "乳酸 (Lactic Acid)",
    geometry: "キラルα-ヒドロキシ酸構造",
    signature: "C(C-1,C-1,H-1,O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "生体内の解糖系や乳酸菌の発酵によって生じる代表的なヒドロキシ酸だ。一つの炭素にヒドロキシ基・カルボキシ基・メチル基・水素の4種すべてが結合した不斉中心を持つ。",
    model3D: {
      atoms: [
        { type: "C", x: -0.39, y: -0.13, z: -0.29 },
        { type: "O", x: -1.67, y: -0.65, z: 0.06 },
        { type: "C", x: 0.76, y: -1.05, z: -0.44 },
        { type: "O", x: 0.76, y: -2.25, z: -0.64 },
        { type: "O", x: 1.93, y: -0.35, z: -0.24 },
        { type: "C", x: -0.34, y: 1.05, z: 0.66 },
        { type: "H", x: -0.39, y: 0.29, z: -1.31 },
        { type: "H", x: -2.34, y: 0.02, z: -0.17 },
        { type: "H", x: 2.66, y: -0.99, z: -0.34 },
        { type: "H", x: -1.24, y: 1.69, z: 0.56 },
        { type: "H", x: 0.53, y: 1.67, z: 0.43 },
        { type: "H", x: -0.27, y: 0.69, z: 1.69 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 5, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 }
      ]
    }
  },
  {
    id: "C6H8O7",
    formula: "C6H8O7",
    name: "クエン酸 (Citric Acid)",
    geometry: "対称トリカルボン酸分岐骨格",
    signature: "C(C-1,C-1,C-1,O-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,O-1,O-2)|C(C-1,O-1,O-2)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|H(O-1)|H(O-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-2)|O(C-2)|O(C-2)",
    desc: "レモンや梅干しに含まれる酸味の主成分であり、全好気性生物のエネルギー産生回路「クエン酸回路(TCAサイクル)」の出発物質だ。3つのカルボキシ基が放射状に広がる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.05, y: 0.14, z: 0.05 },
        { type: "O", x: -0.05, y: 1.49, z: 0.50 },
        { type: "C", x: -0.05, y: -0.51, z: -1.33 },
        { type: "O", x: -1.10, y: -0.51, z: -1.97 },
        { type: "O", x: 1.07, y: -1.04, z: -1.80 },
        { type: "C", x: -1.33, y: -0.31, z: 0.80 },
        { type: "C", x: -2.60, y: 0.39, z: 0.30 },
        { type: "O", x: -2.67, y: 1.59, z: 0.03 },
        { type: "O", x: -3.70, y: -0.38, z: 0.20 },
        { type: "C", x: 1.23, y: -0.31, z: 0.80 },
        { type: "C", x: 2.50, y: 0.39, z: 0.30 },
        { type: "O", x: 2.57, y: 1.59, z: 0.03 },
        { type: "O", x: 3.60, y: -0.38, z: 0.20 },
        { type: "H", x: -0.05, y: 2.09, z: -0.27 },
        { type: "H", x: 1.00, y: -1.44, z: -2.69 },
        { type: "H", x: -1.40, y: -1.38, z: 0.67 },
        { type: "H", x: -1.23, y: -0.11, z: 1.87 },
        { type: "H", x: -4.47, y: 0.12, z: -0.13 },
        { type: "H", x: 1.30, y: -1.38, z: 0.67 },
        { type: "H", x: 1.13, y: -0.11, z: 1.87 },
        { type: "H", x: 4.37, y: 0.12, z: -0.13 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 13, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 4, to: 14, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 5, to: 15, order: 1 },
        { from: 5, to: 16, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 6, to: 8, order: 1 },
        { from: 8, to: 17, order: 1 },
        { from: 0, to: 9, order: 1 },
        { from: 9, to: 18, order: 1 },
        { from: 9, to: 19, order: 1 },
        { from: 9, to: 10, order: 1 },
        { from: 10, to: 11, order: 2 },
        { from: 10, to: 12, order: 1 },
        { from: 12, to: 20, order: 1 }
      ]
    }
  },
  {
    id: "C5H5N5",
    formula: "C5H5N5",
    name: "アデニン (Adenine)",
    geometry: "プリン二環性芳香族平面構造 (DNA/RNA塩基)",
    signature: "C(C-1,C-2,N-1)|C(C-1,N-1,N-2)|C(C-2,N-1,N-1)|C(H-1,N-1,N-2)|C(H-1,N-1,N-2)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(N-1)|N(C-1,C-1,H-1)|N(C-1,C-2)|N(C-1,C-2)|N(C-1,C-2)|N(C-1,H-1,H-1)",
    desc: "DNAとRNAの遺伝暗号を構成するプリン塩基であり、生体のエネルギー通貨ATPの骨格でもある。酸素原子を一切含まず、シアン化水素5分子が重合した組成式(HCN)5を持つ。",
    model3D: {
      atoms: [
        { type: "N", x: -1.33, y: 1.62, z: 0.00 },
        { type: "C", x: -0.13, y: 2.32, z: 0.00 },
        { type: "N", x: 1.07, y: 1.62, z: 0.00 },
        { type: "C", x: 1.07, y: 0.22, z: 0.00 },
        { type: "C", x: -0.13, y: -0.48, z: 0.00 },
        { type: "C", x: -1.33, y: 0.22, z: 0.00 },
        { type: "N", x: 0.29, y: -1.80, z: 0.00 },
        { type: "C", x: 1.62, y: -1.80, z: 0.00 },
        { type: "N", x: 2.09, y: -0.56, z: 0.00 },
        { type: "N", x: -2.51, y: -0.46, z: 0.00 },
        { type: "H", x: -0.13, y: 3.40, z: 0.00 },
        { type: "H", x: 2.25, y: -2.68, z: 0.00 },
        { type: "H", x: 3.05, y: -0.23, z: 0.00 },
        { type: "H", x: -3.35, y: 0.10, z: 0.00 },
        { type: "H", x: -2.55, y: -1.46, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 4, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 7, to: 8, order: 1 },
        { from: 8, to: 3, order: 1 },
        { from: 5, to: 9, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 7, to: 11, order: 1 },
        { from: 8, to: 12, order: 1 },
        { from: 9, to: 13, order: 1 },
        { from: 9, to: 14, order: 1 }
      ]
    }
  },
  {
    id: "C5H6N2O2",
    formula: "C5H6N2O2",
    name: "チミン (Thymine)",
    geometry: "ピリミジン平面六員環 (DNA固有塩基)",
    signature: "C(C-1,C-1,C-2)|C(C-1,H-1,H-1,H-1)|C(C-1,N-1,O-2)|C(C-2,H-1,N-1)|C(N-1,N-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|N(C-1,C-1,H-1)|N(C-1,C-1,H-1)|O(C-2)|O(C-2)",
    desc: "DNA二重らせんの中でアデニンと特異的に対合するピリミジン塩基だ。ウラシルの5位にメチル基が付いた構造を持ち、遺伝情報の長期保存に適した化学的安定性を備える。",
    model3D: {
      atoms: [
        { type: "N", x: -1.19, y: -1.36, z: 0.01 },
        { type: "C", x: -0.01, y: -2.04, z: 0.01 },
        { type: "N", x: 1.17, y: -1.36, z: 0.01 },
        { type: "C", x: 1.17, y: 0.00, z: 0.01 },
        { type: "C", x: -0.01, y: 0.68, z: 0.01 },
        { type: "C", x: -1.19, y: 0.00, z: 0.01 },
        { type: "O", x: -0.01, y: -3.26, z: 0.01 },
        { type: "O", x: 2.23, y: 0.61, z: 0.01 },
        { type: "C", x: -0.01, y: 2.18, z: 0.01 },
        { type: "H", x: -2.06, y: -1.86, z: 0.01 },
        { type: "H", x: 2.04, y: -1.86, z: 0.01 },
        { type: "H", x: -2.13, y: 0.54, z: 0.01 },
        { type: "H", x: -0.01, y: 2.70, z: 0.97 },
        { type: "H", x: 0.87, y: 2.50, z: -0.51 },
        { type: "H", x: -0.89, y: 2.50, z: -0.51 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 2 },
        { from: 3, to: 7, order: 2 },
        { from: 4, to: 8, order: 1 },
        { from: 0, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 8, to: 12, order: 1 },
        { from: 8, to: 13, order: 1 },
        { from: 8, to: 14, order: 1 }
      ]
    }
  },
  {
    id: "C4H5N3O",
    formula: "C4H5N3O",
    name: "シトシン (Cytosine)",
    geometry: "ピリミジン平面六員環 (DNA/RNA塩基)",
    signature: "C(C-1,C-2,H-1)|C(C-1,N-1,N-2)|C(C-2,H-1,N-1)|C(N-1,N-1,O-2)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(N-1)|N(C-1,C-1,H-1)|N(C-1,C-2)|N(C-1,H-1,H-1)|O(C-2)",
    desc: "DNAおよびRNAに共通して含まれるピリミジン塩基で、グアニンと3本の強い水素結合で対合する。真核生物ではC5位のメチル化が遺伝子発現のエピジェネティック制御を担う。",
    model3D: {
      atoms: [
        { type: "N", x: -1.47, y: -1.02, z: 0.00 },
        { type: "C", x: -0.29, y: -1.70, z: 0.00 },
        { type: "N", x: 0.89, y: -1.02, z: 0.00 },
        { type: "C", x: 0.89, y: 0.34, z: 0.00 },
        { type: "C", x: -0.29, y: 1.02, z: 0.00 },
        { type: "C", x: -1.47, y: 0.34, z: 0.00 },
        { type: "O", x: -0.29, y: -2.92, z: 0.00 },
        { type: "N", x: 2.07, y: 1.02, z: 0.00 },
        { type: "H", x: -2.34, y: -1.52, z: 0.00 },
        { type: "H", x: -0.29, y: 2.10, z: 0.00 },
        { type: "H", x: -2.41, y: 0.88, z: 0.00 },
        { type: "H", x: 2.93, y: 0.48, z: 0.00 },
        { type: "H", x: 2.09, y: 2.02, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 2 },
        { from: 3, to: 7, order: 1 },
        { from: 0, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 },
        { from: 7, to: 11, order: 1 },
        { from: 7, to: 12, order: 1 }
      ]
    }
  },
  {
    id: "C5H5N5O",
    formula: "C5H5N5O",
    name: "グアニン (Guanine)",
    geometry: "プリン二環性芳香族平面構造 (DNA/RNA塩基)",
    signature: "C(C-1,C-2,N-1)|C(C-1,N-1,O-2)|C(C-2,N-1,N-1)|C(H-1,N-1,N-2)|C(N-1,N-1,N-2)|H(C-1)|H(N-1)|H(N-1)|H(N-1)|H(N-1)|N(C-1,C-1,H-1)|N(C-1,C-1,H-1)|N(C-1,C-2)|N(C-1,C-2)|N(C-1,H-1,H-1)|O(C-2)",
    desc: "遺伝暗号のGを担うプリン塩基で、シトシンと3本の水素結合を形成してDNA二重らせんを強固に安定化する。魚のウロコやタチウオの銀白色の光沢結晶の正体でもある。",
    model3D: {
      atoms: [
        { type: "N", x: -1.55, y: 0.85, z: 0.00 },
        { type: "C", x: -0.35, y: 1.55, z: 0.00 },
        { type: "N", x: 0.85, y: 0.85, z: 0.00 },
        { type: "C", x: 0.85, y: -0.55, z: 0.00 },
        { type: "C", x: -0.35, y: -1.25, z: 0.00 },
        { type: "C", x: -1.55, y: -0.55, z: 0.00 },
        { type: "N", x: 0.07, y: -2.57, z: 0.00 },
        { type: "C", x: 1.40, y: -2.57, z: 0.00 },
        { type: "N", x: 1.87, y: -1.33, z: 0.00 },
        { type: "O", x: -2.61, y: -1.17, z: 0.00 },
        { type: "N", x: -0.35, y: 2.91, z: 0.00 },
        { type: "H", x: -2.41, y: 1.35, z: 0.00 },
        { type: "H", x: 2.03, y: -3.45, z: 0.00 },
        { type: "H", x: 2.83, y: -1.00, z: 0.00 },
        { type: "H", x: -1.21, y: 3.43, z: 0.00 },
        { type: "H", x: 0.51, y: 3.43, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 1 },
        { from: 4, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 7, to: 8, order: 1 },
        { from: 8, to: 3, order: 1 },
        { from: 5, to: 9, order: 2 },
        { from: 1, to: 10, order: 1 },
        { from: 0, to: 11, order: 1 },
        { from: 7, to: 12, order: 1 },
        { from: 8, to: 13, order: 1 },
        { from: 10, to: 14, order: 1 },
        { from: 10, to: 15, order: 1 }
      ]
    }
  },
  {
    id: "C5H10O5",
    formula: "C5H10O5",
    name: "リボース (Ribose)",
    geometry: "フラノース五員環構造 (五炭糖)",
    signature: "C(C-1,C-1,H-1,O-1)|C(C-1,C-1,H-1,O-1)|C(C-1,C-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,O-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|H(O-1)|H(O-1)|O(C-1,C-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)",
    desc: "RNA(リボ核酸)やATP・NADHなど生命の根幹分子の背骨を形作る五炭糖だ。酸素1個と炭素4個が作る五員環の周囲に4つのヒドロキシ基が立体的に配置されている。",
    model3D: {
      atoms: [
        { type: "O", x: 0.49, y: 1.53, z: 0.20 },
        { type: "C", x: 1.65, y: 0.71, z: 0.00 },
        { type: "C", x: 1.21, y: -0.69, z: 0.22 },
        { type: "C", x: -0.23, y: -0.69, z: -0.06 },
        { type: "C", x: -0.67, y: 0.71, z: 0.16 },
        { type: "C", x: -1.99, y: 1.17, z: -0.40 },
        { type: "O", x: 2.81, y: 1.10, z: 0.70 },
        { type: "H", x: 3.54, y: 0.50, z: 0.50 },
        { type: "H", x: 1.87, y: 0.80, z: -1.06 },
        { type: "O", x: 1.97, y: -1.63, z: -0.50 },
        { type: "H", x: 1.61, y: -2.50, z: -0.27 },
        { type: "H", x: 1.34, y: -0.90, z: 1.28 },
        { type: "O", x: -0.99, y: -1.63, z: 0.66 },
        { type: "H", x: -0.63, y: -2.50, z: 0.43 },
        { type: "H", x: -0.36, y: -0.90, z: -1.12 },
        { type: "H", x: -0.73, y: 0.83, z: 1.24 },
        { type: "O", x: -2.96, y: 0.17, z: -0.17 },
        { type: "H", x: -3.79, y: 0.50, z: -0.50 },
        { type: "H", x: -1.89, y: 1.33, z: -1.47 },
        { type: "H", x: -2.29, y: 2.10, z: 0.10 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 0, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 9, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 },
        { from: 12, to: 13, order: 1 },
        { from: 3, to: 14, order: 1 },
        { from: 4, to: 15, order: 1 },
        { from: 5, to: 16, order: 1 },
        { from: 16, to: 17, order: 1 },
        { from: 5, to: 18, order: 1 },
        { from: 5, to: 19, order: 1 }
      ]
    }
  },
  {
    id: "C6H12O6",
    formula: "C6H12O6",
    name: "グルコース (Glucose)",
    geometry: "ピラノースいす型六員環構造 (六炭糖)",
    signature: "C(C-1,C-1,H-1,O-1)|C(C-1,C-1,H-1,O-1)|C(C-1,C-1,H-1,O-1)|C(C-1,C-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,O-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|H(O-1)|H(O-1)|H(O-1)|O(C-1,C-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)",
    desc: "光合成によって作られ、地球上のほぼすべての生物がエネルギー源として利用するブドウ糖だ。すべての置換基がいす型六員環のエクアトリアル位に並ぶ極めて安定な立体構造をとる。",
    model3D: {
      atoms: [
        { type: "C", x: 1.86, y: 0.23, z: 0.14 },
        { type: "C", x: 1.15, y: -0.21, z: 1.38 },
        { type: "C", x: -0.27, y: 0.23, z: 1.38 },
        { type: "C", x: -0.98, y: -0.21, z: 0.14 },
        { type: "C", x: -0.27, y: 0.23, z: -1.10 },
        { type: "O", x: 1.12, y: -0.19, z: -1.06 },
        { type: "O", x: 3.19, y: -0.24, z: 0.14 },
        { type: "H", x: 3.76, y: 0.53, z: 0.14 },
        { type: "H", x: 1.86, y: 1.31, z: 0.14 },
        { type: "O", x: 1.82, y: 0.26, z: 2.56 },
        { type: "H", x: 2.76, y: 0.06, z: 2.49 },
        { type: "H", x: 1.15, y: -1.29, z: 1.38 },
        { type: "O", x: -0.94, y: -0.24, z: 2.56 },
        { type: "H", x: -1.88, y: -0.04, z: 2.49 },
        { type: "H", x: -0.27, y: 1.31, z: 1.38 },
        { type: "O", x: -2.31, y: 0.26, z: 0.14 },
        { type: "H", x: -2.88, y: -0.51, z: 0.14 },
        { type: "H", x: -0.98, y: -1.29, z: 0.14 },
        { type: "C", x: -0.98, y: -0.24, z: -2.38 },
        { type: "H", x: -0.27, y: 1.31, z: -1.10 },
        { type: "O", x: -2.34, y: 0.16, z: -2.38 },
        { type: "H", x: -2.81, y: -0.24, z: -3.14 },
        { type: "H", x: -0.91, y: -1.32, z: -2.44 },
        { type: "H", x: -0.48, y: 0.19, z: -3.24 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 0, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 9, to: 10, order: 1 },
        { from: 1, to: 11, order: 1 },
        { from: 2, to: 12, order: 1 },
        { from: 12, to: 13, order: 1 },
        { from: 2, to: 14, order: 1 },
        { from: 3, to: 15, order: 1 },
        { from: 15, to: 16, order: 1 },
        { from: 3, to: 17, order: 1 },
        { from: 4, to: 18, order: 1 },
        { from: 4, to: 19, order: 1 },
        { from: 18, to: 20, order: 1 },
        { from: 20, to: 21, order: 1 },
        { from: 18, to: 22, order: 1 },
        { from: 18, to: 23, order: 1 }
      ]
    }
  },
  {
    id: "C10H16_ADAMANTANE",
    formula: "C10H16",
    name: "アダマンタン (Adamantane)",
    geometry: "ダイヤモンド格子かご型構造 (Td対称)",
    signature: "C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "ダイヤモンドの結晶格子から最小単位を切り出して水素で終端した「かご型炭化水素」だ。4つのいす型シクロヘキサン環が立体的に組み合わさった極めて美しい対称構造を持つ。",
    model3D: {
      atoms: [
        { type: "C", x: 0.88, y: 0.88, z: 0.88 },
        { type: "C", x: -0.88, y: -0.88, z: 0.88 },
        { type: "C", x: -0.88, y: 0.88, z: -0.88 },
        { type: "C", x: 0.88, y: -0.88, z: -0.88 },
        { type: "C", x: 0.00, y: 0.00, z: 1.76 },
        { type: "C", x: 0.00, y: 1.76, z: 0.00 },
        { type: "C", x: 1.76, y: 0.00, z: 0.00 },
        { type: "C", x: -1.76, y: 0.00, z: 0.00 },
        { type: "C", x: 0.00, y: -1.76, z: 0.00 },
        { type: "C", x: 0.00, y: 0.00, z: -1.76 },
        { type: "H", x: 1.51, y: 1.51, z: 1.51 },
        { type: "H", x: -1.51, y: -1.51, z: 1.51 },
        { type: "H", x: -1.51, y: 1.51, z: -1.51 },
        { type: "H", x: 1.51, y: -1.51, z: -1.51 },
        { type: "H", x: 0.63, y: -0.63, z: 2.39 },
        { type: "H", x: -0.63, y: 0.63, z: 2.39 },
        { type: "H", x: 0.63, y: 2.39, z: -0.63 },
        { type: "H", x: -0.63, y: 2.39, z: 0.63 },
        { type: "H", x: 2.39, y: 0.63, z: -0.63 },
        { type: "H", x: 2.39, y: -0.63, z: 0.63 },
        { type: "H", x: -2.39, y: 0.63, z: -0.63 },
        { type: "H", x: -2.39, y: -0.63, z: 0.63 },
        { type: "H", x: 0.63, y: -2.39, z: -0.63 },
        { type: "H", x: -0.63, y: -2.39, z: 0.63 },
        { type: "H", x: 0.63, y: 0.63, z: -2.39 },
        { type: "H", x: -0.63, y: -0.63, z: -2.39 }
      ],
      bonds: [
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 0, to: 10, order: 1 },
        { from: 1, to: 11, order: 1 },
        { from: 2, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 },
        { from: 4, to: 14, order: 1 },
        { from: 4, to: 15, order: 1 },
        { from: 5, to: 16, order: 1 },
        { from: 5, to: 17, order: 1 },
        { from: 6, to: 18, order: 1 },
        { from: 6, to: 19, order: 1 },
        { from: 7, to: 20, order: 1 },
        { from: 7, to: 21, order: 1 },
        { from: 8, to: 22, order: 1 },
        { from: 8, to: 23, order: 1 },
        { from: 9, to: 24, order: 1 },
        { from: 9, to: 25, order: 1 }
      ]
    }
  },
  {
    id: "C14H10",
    formula: "C14H10",
    name: "アントラセン (Anthracene)",
    geometry: "直線三環式芳香族平面構造 (14π電子系)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "3つのベンゼン環が直線状に縮合した多環芳香族炭化水素だ。14個のπ電子が分子全体にわたって非局在化しており、紫外線を当てると青紫色の美しい蛍光を発する。",
    model3D: {
      atoms: [
        { type: "C", x: -2.42, y: 1.40, z: 0.00 },
        { type: "C", x: -3.63, y: 0.70, z: 0.00 },
        { type: "C", x: -3.63, y: -0.70, z: 0.00 },
        { type: "C", x: -2.42, y: -1.40, z: 0.00 },
        { type: "C", x: -1.21, y: 0.70, z: 0.00 },
        { type: "C", x: -1.21, y: -0.70, z: 0.00 },
        { type: "C", x: -0.00, y: 1.40, z: 0.00 },
        { type: "C", x: -0.00, y: -1.40, z: 0.00 },
        { type: "C", x: 1.21, y: 0.70, z: 0.00 },
        { type: "C", x: 1.21, y: -0.70, z: 0.00 },
        { type: "C", x: 2.42, y: 1.40, z: 0.00 },
        { type: "C", x: 3.63, y: 0.70, z: 0.00 },
        { type: "C", x: 3.63, y: -0.70, z: 0.00 },
        { type: "C", x: 2.42, y: -1.40, z: 0.00 },
        { type: "H", x: -2.42, y: 2.48, z: 0.00 },
        { type: "H", x: -4.57, y: 1.24, z: 0.00 },
        { type: "H", x: -4.57, y: -1.24, z: 0.00 },
        { type: "H", x: -2.42, y: -2.48, z: 0.00 },
        { type: "H", x: -0.00, y: 2.48, z: 0.00 },
        { type: "H", x: -0.00, y: -2.48, z: 0.00 },
        { type: "H", x: 2.42, y: 2.48, z: 0.00 },
        { type: "H", x: 4.57, y: 1.24, z: 0.00 },
        { type: "H", x: 4.57, y: -1.24, z: 0.00 },
        { type: "H", x: 2.42, y: -2.48, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 5, order: 1 },
        { from: 5, to: 4, order: 2 },
        { from: 4, to: 0, order: 1 },
        { from: 4, to: 6, order: 1 },
        { from: 6, to: 8, order: 2 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 7, order: 2 },
        { from: 7, to: 5, order: 1 },
        { from: 8, to: 10, order: 1 },
        { from: 10, to: 11, order: 2 },
        { from: 11, to: 12, order: 1 },
        { from: 12, to: 13, order: 2 },
        { from: 13, to: 9, order: 1 },
        { from: 0, to: 14, order: 1 },
        { from: 1, to: 15, order: 1 },
        { from: 2, to: 16, order: 1 },
        { from: 3, to: 17, order: 1 },
        { from: 6, to: 18, order: 1 },
        { from: 7, to: 19, order: 1 },
        { from: 10, to: 20, order: 1 },
        { from: 11, to: 21, order: 1 },
       { from: 12, to: 22, order: 1 },
        { from: 13, to: 23, order: 1 }
      ]
    }
  },
  {
    id: "C5H11NO2",
    formula: "C5H11NO2",
    name: "バリン (Valine)",
    geometry: "キラル四面体骨格 (イソプロピル側鎖必須アミノ酸)",
    signature: "C(C-1,C-1,C-1,H-1)|C(C-1,C-1,H-1,N-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "筋肉の修復やエネルギー代謝を支える分岐鎖アミノ酸(BCAA)の一つだ。側鎖に二股に分かれたイソプロピル基を持つ疎水性アミノ酸で、タンパク質の立体構造の内部を安定化する。",
    model3D: {
      atoms: [
        { type: "C", x: -0.19, y: -0.59, z: -0.42 },
        { type: "N", x: -1.54, y: -1.14, z: -0.07 },
        { type: "C", x: 0.96, y: -1.51, z: -0.57 },
        { type: "O", x: 0.96, y: -2.71, z: -0.77 },
        { type: "O", x: 2.13, y: -0.81, z: -0.37 },
        { type: "C", x: -0.14, y: 0.59, z: 0.53 },
        { type: "C", x: -1.34, y: 1.53, z: 0.43 },
        { type: "C", x: 1.13, y: 1.39, z: 0.33 },
        { type: "H", x: -0.19, y: -0.17, z: -1.44 },
        { type: "H", x: -2.27, y: -0.47, z: -0.30 },
        { type: "H", x: -1.64, y: -1.97, z: -0.64 },
        { type: "H", x: 2.86, y: -1.45, z: -0.47 },
        { type: "H", x: -0.11, y: 0.23, z: 1.56 },
        { type: "H", x: -2.29, y: 1.98, z: 0.43 },
        { type: "H", x: -1.69, y: 0.88, z: 1.21 },
        { type: "H", x: -1.69, y: 0.88, z: -0.35 },
        { type: "H", x: 2.08, y: 1.84, z: 0.33 },
        { type: "H", x: 1.48, y: 0.74, z: 1.11 },
        { type: "H", x: 1.48, y: 0.74, z: -0.45 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 5, to: 7, order: 1 },
        { from: 0, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 6, to: 15, order: 1 },
        { from: 7, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 7, to: 18, order: 1 }
      ]
    }
  },
  {
    id: "C6H13NO2",
    formula: "C6H13NO2",
    name: "ロイシン (Leucine)",
    geometry: "キラル四面体骨格 (イソブチル側鎖必須アミノ酸)",
    signature: "C(C-1,C-1,C-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,N-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "タンパク質合成のスイッチ(mTOR経路)を直接活性化する重要な必須アミノ酸だ。側鎖に大きなイソブチル基を持ち、ロイシンジッパーと呼ばれるDNA結合タンパク質の立体構造を形成する。",
    model3D: {
      atoms: [
        { type: "C", x: -0.17, y: -1.25, z: -0.24 },
        { type: "N", x: -1.52, y: -1.80, z: 0.11 },
        { type: "C", x: 0.98, y: -2.17, z: -0.39 },
        { type: "O", x: 0.98, y: -3.37, z: -0.59 },
        { type: "O", x: 2.15, y: -1.47, z: -0.19 },
        { type: "C", x: -0.12, y: -0.07, z: 0.71 },
        { type: "C", x: -0.12, y: 1.23, z: -0.09 },
        { type: "C", x: -1.32, y: 2.10, z: 0.21 },
        { type: "C", x: 1.15, y: 2.00, z: 0.11 },
        { type: "H", x: -0.17, y: -0.83, z: -1.26 },
        { type: "H", x: -2.25, y: -1.13, z: -0.12 },
        { type: "H", x: -1.62, y: -2.63, z: -0.46 },
        { type: "H", x: 2.88, y: -2.11, z: -0.29 },
        { type: "H", x: -0.99, y: -0.07, z: 1.38 },
        { type: "H", x: 0.75, y: -0.07, z: 1.38 },
        { type: "H", x: -0.12, y: 0.97, z: -1.15 },
        { type: "H", x: -2.27, y: 2.55, z: 0.21 },
        { type: "H", x: -1.67, y: 1.45, z: 0.99 },
        { type: "H", x: -1.67, y: 1.45, z: -0.57 },
        { type: "H", x: 2.10, y: 2.45, z: 0.11 },
        { type: "H", x: 1.50, y: 1.35, z: 0.89 },
        { type: "H", x: 1.50, y: 1.35, z: -0.67 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 6, to: 8, order: 1 },
        { from: 0, to: 9, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 1, to: 11, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 5, to: 13, order: 1 },
        { from: 5, to: 14, order: 1 },
        { from: 6, to: 15, order: 1 },
        { from: 7, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 7, to: 18, order: 1 },
        { from: 8, to: 19, order: 1 },
        { from: 8, to: 20, order: 1 },
        { from: 8, to: 21, order: 1 }
      ]
    }
  },
  {
    id: "C5H9NO2",
    formula: "C5H9NO2",
    name: "プロリン (Proline)",
    geometry: "ピロリジン五員環骨格 (環状アミノ酸)",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,N-1)|C(C-1,H-1,H-1,N-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(O-1)|N(C-1,C-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "側鎖が自身の窒素原子と繋がって五員環を作る唯一無二の環状アミノ酸だ。結合角が固定されているためタンパク質鎖に急な折れ曲がりを作り、コラーゲンの三重らせん構造を支える。",
    model3D: {
      atoms: [
        { type: "N", x: -0.80, y: 0.94, z: -0.03 },
        { type: "C", x: 0.53, y: 0.41, z: -0.33 },
        { type: "C", x: 0.27, y: -1.06, z: -0.00 },
        { type: "C", x: -1.20, y: -1.16, z: -0.36 },
        { type: "C", x: -1.80, y: 0.14, z: 0.07 },
        { type: "C", x: 1.70, y: 1.04, z: 0.37 },
        { type: "O", x: 1.77, y: 2.21, z: 0.70 },
        { type: "O", x: 2.73, y: 0.17, z: 0.54 },
        { type: "H", x: -1.00, y: 1.87, z: -0.36 },
        { type: "H", x: 0.70, y: 0.54, z: -1.40 },
        { type: "H", x: 0.90, y: -1.76, z: -0.56 },
        { type: "H", x: 0.43, y: -1.23, z: 1.07 },
        { type: "H", x: -1.37, y: -1.26, z: -1.43 },
        { type: "H", x: -1.63, y: -2.03, z: 0.14 },
        { type: "H", x: -2.70, y: 0.37, z: -0.50 },
        { type: "H", x: -2.03, y: 0.07, z: 1.14 },
        { type: "H", x: 3.43, y: 0.67, z: 0.97 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 0, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 5, to: 6, order: 2 },
        { from: 5, to: 7, order: 1 },
        { from: 0, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 },
        { from: 4, to: 14, order: 1 },
        { from: 4, to: 15, order: 1 },
        { from: 7, to: 16, order: 1 }
      ]
    }
  },
  {
    id: "C6H9N3O2",
    formula: "C6H9N3O2",
    name: "ヒスチジン (Histidine)",
    geometry: "イミダゾール芳香環側鎖アミノ酸",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,N-1)|C(C-1,C-2,N-1)|C(C-1,O-1,O-2)|C(C-2,H-1,N-1)|C(H-1,N-1,N-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(N-1)|H(O-1)|N(C-1,C-1,H-1)|N(C-1,C-2)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "側鎖に窒素を2個含むイミダゾール五員環を持つ塩基性アミノ酸だ。中性付近でプロトンを受け渡しできる性質ゆえに、多くの酵素の触媒中心やヘモグロビンの鉄結合部位で活躍する。",
    model3D: {
      atoms: [
        { type: "C", x: -0.24, y: -1.49, z: 0.02 },
        { type: "N", x: -1.59, y: -2.04, z: 0.37 },
        { type: "C", x: 0.91, y: -2.41, z: -0.13 },
        { type: "O", x: 0.91, y: -3.61, z: -0.33 },
        { type: "O", x: 2.08, y: -1.71, z: 0.07 },
        { type: "C", x: -0.19, y: -0.31, z: 0.97 },
        { type: "C", x: -0.19, y: 0.99, z: 0.17 },
        { type: "N", x: -1.32, y: 1.73, z: -0.10 },
        { type: "C", x: -0.96, y: 2.96, z: -0.56 },
        { type: "N", x: 0.34, y: 3.06, z: -0.60 },
        { type: "C", x: 0.86, y: 1.83, z: -0.16 },
        { type: "H", x: -0.24, y: -1.07, z: -1.00 },
        { type: "H", x: -2.32, y: -1.37, z: 0.14 },
        { type: "H", x: -1.69, y: -2.87, z: -0.20 },
        { type: "H", x: 2.81, y: -2.35, z: -0.03 },
        { type: "H", x: -1.06, y: -0.31, z: 1.64 },
        { type: "H", x: 0.68, y: -0.31, z: 1.64 },
        { type: "H", x: -1.66, y: 3.76, z: -0.86 },
        { type: "H", x: 0.88, y: 3.89, z: -0.90 },
        { type: "H", x: 1.90, y: 1.59, z: -0.06 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 2 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 1 },
        { from: 10, to: 6, order: 2 },
        { from: 0, to: 11, order: 1 },
        { from: 1, to: 12, order: 1 },
        { from: 1, to: 13, order: 1 },
        { from: 4, to: 14, order: 1 },
        { from: 5, to: 15, order: 1 },
        { from: 5, to: 16, order: 1 },
        { from: 8, to: 17, order: 1 },
       { from: 9, to: 18, order: 1 },
        { from: 10, to: 19, order: 1 }
      ]
    }
  },
  {
    id: "C11H12N2O2",
    formula: "C11H12N2O2",
    name: "トリプトファン (Tryptophan)",
    geometry: "インドール二環性芳香族側鎖アミノ酸",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,N-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,N-1)|C(C-1,O-1,O-2)|C(C-2,H-1,N-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(N-1)|H(O-1)|N(C-1,C-1,H-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "20種類のアミノ酸の中で最大のインドール二環骨格を持つ必須アミノ酸だ。脳内では幸福感や精神安定をもたらす神経伝達物質セロトニンや、睡眠ホルモンメラトニンの原料となる。",
    model3D: {
      atoms: [
        { type: "C", x: -1.76, y: -1.60, z: -0.03 },
        { type: "N", x: -3.06, y: -2.10, z: 0.32 },
        { type: "C", x: -0.66, y: -2.53, z: -0.18 },
        { type: "O", x: -0.66, y: -3.73, z: -0.38 },
        { type: "O", x: 0.51, y: -1.83, z: 0.02 },
        { type: "C", x: -1.66, y: -0.37, z: 0.89 },
        { type: "C", x: -0.76, y: 0.73, z: 0.32 },
        { type: "C", x: -1.23, y: 2.00, z: 0.09 },
        { type: "N", x: -0.16, y: 2.83, z: -0.28 },
        { type: "C", x: 0.97, y: 2.07, z: -0.28 },
        { type: "C", x: 0.61, y: 0.73, z: 0.09 },
        { type: "C", x: 1.54, y: -0.30, z: 0.19 },
        { type: "C", x: 2.87, y: 0.03, z: -0.08 },
        { type: "C", x: 3.24, y: 1.37, z: -0.45 },
        { type: "C", x: 2.31, y: 2.40, z: -0.55 },
        { type: "H", x: -1.76, y: -1.20, z: -1.05 },
        { type: "H", x: -3.79, y: -1.43, z: 0.09 },
        { type: "H", x: -3.16, y: -2.93, z: -0.25 },
        { type: "H", x: 1.24, y: -2.47, z: -0.08 },
        { type: "H", x: -2.63, y: 0.03, z: 1.12 },
        { type: "H", x: -1.26, y: -0.70, z: 1.85 },
        { type: "H", x: -2.26, y: 2.30, z: 0.19 },
        { type: "H", x: -0.19, y: 3.81, z: -0.51 },
        { type: "H", x: 1.25, y: -1.33, z: 0.47 },
        { type: "H", x: 3.61, y: -0.77, z: -0.01 },
        { type: "H", x: 4.27, y: 1.60, z: -0.65 },
        { type: "H", x: 2.61, y: 3.43, z: -0.83 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 7, to: 8, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 2 },
        { from: 10, to: 6, order: 1 },
        { from: 10, to: 11, order: 1 },
        { from: 11, to: 12, order: 2 },
        { from: 12, to: 13, order: 1 },
        { from: 13, to: 14, order: 2 },
        { from: 14, to: 9, order: 1 },
        { from: 0, to: 15, order: 1 },
        { from: 1, to: 16, order: 1 },
        { from: 1, to: 17, order: 1 },
        { from: 4, to: 18, order: 1 },
        { from: 5, to: 19, order: 1 },
        { from: 5, to: 20, order: 1 },
        { from: 7, to: 21, order: 1 },
        { from: 8, to: 22, order: 1 },
        { from: 11, to: 23, order: 1 },
        { from: 12, to: 24, order: 1 },
        { from: 13, to: 25, order: 1 },
        { from: 14, to: 26, order: 1 }
      ]
    }
  },
  {
    id: "C6H6N2O",
    formula: "C6H6N2O",
    name: "ニコチンアミド (Nicotinamide)",
    geometry: "ピリジン芳香環 + アミド平面構造 (ビタミンB3)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,H-1,N-2)|C(C-1,N-1,O-2)|C(C-2,H-1,N-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|N(C-1,C-2)|N(C-1,H-1,H-1)|O(C-2)",
    desc: "ビタミンB3(ナイアシン)の一形態であり、細胞内の酸化還元反応を担う補酵素NAD+およびNADP+の核心パーツだ。ピリジン環にアミド基が結合した平面構造を持つ。",
    model3D: {
      atoms: [
        { type: "N", x: -1.88, y: -0.98, z: 0.00 },
        { type: "C", x: -1.18, y: 0.23, z: 0.00 },
        { type: "C", x: 0.22, y: 0.23, z: 0.00 },
        { type: "C", x: 0.92, y: -0.98, z: 0.00 },
        { type: "C", x: 0.22, y: -2.19, z: 0.00 },
        { type: "C", x: -1.18, y: -2.19, z: 0.00 },
        { type: "C", x: 0.97, y: 1.50, z: 0.00 },
        { type: "O", x: 2.20, y: 1.50, z: 0.00 },
        { type: "N", x: 0.27, y: 2.67, z: 0.00 },
        { type: "H", x: -1.72, y: 1.17, z: 0.00 },
        { type: "H", x: 2.00, y: -0.98, z: 0.00 },
        { type: "H", x: 0.76, y: -3.13, z: 0.00 },
        { type: "H", x: -1.72, y: -3.13, z: 0.00 },
        { type: "H", x: 0.80, y: 3.54, z: 0.00 },
        { type: "H", x: -0.74, y: 2.67, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 6, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 },
        { from: 8, to: 13, order: 1 },
        { from: 8, to: 14, order: 1 }
      ]
    }
  },
  {
    id: "C8H11NO3",
    formula: "C8H11NO3",
    name: "ピリドキシン (Pyridoxine)",
    geometry: "四置換ピリジン環構造 (ビタミンB6)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,N-2)|C(C-1,C-2,O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|C(C-2,H-1,N-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|H(O-1)|N(C-1,C-2)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)",
    desc: "アミノ酸の代謝や神経伝達物質の合成を助ける補酵素ピリドキサールリン酸の前駆体(ビタミンB6)だ。ピリジン環の周囲にメチル基・ヒドロキシ基・ヒドロキシメチル基が並ぶ。",
    model3D: {
      atoms: [
        { type: "N", x: -0.12, y: -2.31, z: 0.00 },
        { type: "C", x: -1.33, y: -1.61, z: 0.00 },
        { type: "C", x: -1.33, y: -0.21, z: 0.00 },
        { type: "C", x: -0.12, y: 0.49, z: 0.00 },
        { type: "C", x: 1.09, y: -0.21, z: 0.00 },
        { type: "C", x: 1.09, y: -1.61, z: 0.00 },
        { type: "C", x: -2.60, y: -2.36, z: 0.00 },
        { type: "H", x: -3.44, y: -1.67, z: 0.00 },
        { type: "H", x: -2.60, y: -2.99, z: 0.89 },
        { type: "H", x: -2.60, y: -2.99, z: -0.89 },
        { type: "O", x: -2.50, y: 0.47, z: 0.00 },
        { type: "H", x: -2.30, y: 1.41, z: 0.00 },
        { type: "C", x: -0.12, y: 1.97, z: 0.00 },
        { type: "O", x: 1.03, y: 2.64, z: 0.00 },
        { type: "H", x: 0.83, y: 3.57, z: 0.00 },
        { type: "H", x: -1.00, y: 2.34, z: 0.55 },
        { type: "H", x: -1.00, y: 2.34, z: -0.55 },
        { type: "C", x: 2.36, y: 0.54, z: 0.00 },
        { type: "O", x: 3.46, y: -0.26, z: 0.00 },
        { type: "H", x: 4.26, y: 0.27, z: 0.00 },
        { type: "H", x: 2.40, y: 1.21, z: 0.88 },
        { type: "H", x: 2.40, y: 1.21, z: -0.88 },
        { type: "H", x: 2.03, y: -2.15, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 6, to: 8, order: 1 },
        { from: 6, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 10, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 },
        { from: 12, to: 13, order: 1 },
        { from: 13, to: 14, order: 1 },
        { from: 12, to: 15, order: 1 },
        { from: 12, to: 16, order: 1 },
        { from: 4, to: 17, order: 1 },
        { from: 17, to: 18, order: 1 },
        { from: 18, to: 19, order: 1 },
        { from: 17, to: 20, order: 1 },
        { from: 17, to: 21, order: 1 },
        { from: 5, to: 22, order: 1 }
      ]
    }
  },
  {
    id: "C6H8O6",
    formula: "C6H8O6",
    name: "アスコルビン酸 (Ascorbic Acid)",
    geometry: "不飽和ラクトン五員環 + ジオール側鎖 (ビタミンC)",
    signature: "C(C-1,C-1,H-1,O-1)|C(C-1,C-1,H-1,O-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|C(C-1,H-1,H-1,O-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|H(O-1)|H(O-1)|O(C-1,C-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "コラーゲン合成や強力な抗酸化作用を担うビタミンCだ。五員環内のエンジオール構造(HO-C=C-OH)が電子を放出しやすいため、活性酸素を無毒化する優れた還元剤として働く。",
    model3D: {
      atoms: [
        { type: "O", x: 1.51, y: 1.17, z: -0.17 },
        { type: "C", x: 2.69, y: 0.41, z: -0.17 },
        { type: "C", x: 2.23, y: -0.96, z: -0.17 },
        { type: "C", x: 0.83, y: -0.96, z: -0.17 },
        { type: "C", x: 0.39, y: 0.41, z: -0.17 },
        { type: "O", x: 3.86, y: 0.83, z: -0.17 },
        { type: "O", x: 3.06, y: -2.04, z: -0.17 },
        { type: "H", x: 2.53, y: -2.83, z: -0.17 },
        { type: "O", x: -0.01, y: -2.04, z: -0.17 },
        { type: "H", x: -0.91, y: -1.69, z: -0.17 },
        { type: "H", x: 0.26, y: 0.60, z: -1.23 },
        { type: "C", x: -0.87, y: 0.86, z: 0.51 },
        { type: "O", x: -0.87, y: 2.26, z: 0.51 },
        { type: "H", x: -0.01, y: 2.63, z: 0.75 },
        { type: "H", x: -0.87, y: 0.51, z: 1.55 },
        { type: "C", x: -2.14, y: 0.24, z: -0.09 },
        { type: "O", x: -3.27, y: 0.70, z: 0.61 },
        { type: "H", x: -4.04, y: 0.24, z: 0.25 },
        { type: "H", x: -2.14, y: 0.51, z: -1.15 },
        { type: "H", x: -2.14, y: -0.83, z: 0.05 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 0, order: 1 },
        { from: 1, to: 5, order: 2 },
        { from: 2, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 12, to: 13, order: 1 },
        { from: 11, to: 14, order: 1 },
        { from: 11, to: 15, order: 1 },
        { from: 15, to: 16, order: 1 },
        { from: 16, to: 17, order: 1 },
       { from: 15, to: 18, order: 1 },
        { from: 15, to: 19, order: 1 }
      ]
    }
  },
  {
    id: "C10H14O",
    formula: "C10H14O",
    name: "チモール (Thymol)",
    geometry: "三置換ベンゼン環 (芳香族モノテルペンフェノール)",
    signature: "C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "ハーブのタイム(タチジャコウソウ)に含まれる爽やかでスパイシーな香気・殺菌成分だ。メントールと同じ炭素骨格を持ちながら、六員環が芳香族ベンゼン環になった構造をしている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.91, y: -0.91, z: 0.00 },
        { type: "C", x: 0.21, y: 0.31, z: 0.00 },
        { type: "C", x: -1.19, y: 0.31, z: 0.00 },
        { type: "C", x: -1.89, y: -0.91, z: 0.00 },
        { type: "C", x: -1.19, y: -2.12, z: 0.00 },
        { type: "C", x: 0.21, y: -2.12, z: 0.00 },
        { type: "O", x: 2.27, y: -0.91, z: 0.00 },
        { type: "H", x: 2.73, y: -1.76, z: 0.00 },
        { type: "C", x: 0.93, y: 1.57, z: 0.00 },
        { type: "H", x: 1.99, y: 1.34, z: 0.00 },
        { type: "C", x: 0.56, y: 2.44, z: 1.20 },
        { type: "C", x: 0.56, y: 2.44, z: -1.20 },
        { type: "H", x: 0.56, y: 3.39, z: 1.65 },
        { type: "H", x: 1.44, y: 2.69, z: 1.75 },
        { type: "H", x: 1.11, y: 2.69, z: 0.32 },
        { type: "H", x: 0.56, y: 3.39, z: -1.65 },
        { type: "H", x: 1.44, y: 2.69, z: -1.75 },
        { type: "H", x: 1.11, y: 2.69, z: -0.32 },
        { type: "H", x: -1.73, y: 1.24, z: 0.00 },
        { type: "H", x: -2.97, y: -0.91, z: 0.00 },
        { type: "C", x: -1.94, y: -3.39, z: 0.00 },
        { type: "H", x: -3.01, y: -3.19, z: 0.00 },
        { type: "H", x: -1.67, y: -3.99, z: 0.89 },
        { type: "H", x: -1.67, y: -3.99, z: -0.89 },
        { type: "H", x: 0.75, y: -3.06, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 8, to: 10, order: 1 },
        { from: 8, to: 11, order: 1 },
        { from: 10, to: 12, order: 1 },
        { from: 10, to: 13, order: 1 },
        { from: 10, to: 14, order: 1 },
        { from: 11, to: 15, order: 1 },
        { from: 11, to: 16, order: 1 },
        { from: 11, to: 17, order: 1 },
        { from: 2, to: 18, order: 1 },
        { from: 3, to: 19, order: 1 },
        { from: 4, to: 20, order: 1 },
        { from: 20, to: 21, order: 1 },
        { from: 20, to: 22, order: 1 },
        { from: 20, to: 23, order: 1 },
        { from: 5, to: 24, order: 1 }
      ]
    }
  },
  {
    id: "C10H12O2",
    formula: "C10H12O2",
    name: "オイゲノール (Eugenol)",
    geometry: "三置換ベンゼン環 (-OH / -OCH3 / アリル基)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,H-1,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|C(C-2,H-1,H-1)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,C-1)|O(C-1,H-1)",
    desc: "クローブ(丁子)やシナモンリーフに含まれる温かみのあるスパイシーな芳香成分だ。バニリンと非常によく似たベンゼン環骨格を持ち、歯科領域では鎮痛・消毒剤としても利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 2.37, y: -0.34, z: 0.00 },
        { type: "C", x: 1.67, y: 0.87, z: 0.00 },
        { type: "C", x: 0.28, y: 0.87, z: 0.00 },
        { type: "C", x: -0.43, y: -0.34, z: 0.00 },
        { type: "C", x: 0.27, y: -1.55, z: 0.00 },
        { type: "C", x: 1.67, y: -1.55, z: 0.00 },
        { type: "O", x: 3.73, y: -0.34, z: 0.00 },
        { type: "H", x: 4.20, y: -1.19, z: 0.00 },
        { type: "O", x: 2.35, y: 2.05, z: 0.00 },
        { type: "C", x: 1.65, y: 3.28, z: 0.00 },
        { type: "H", x: 2.39, y: 4.08, z: 0.00 },
        { type: "H", x: 1.02, y: 3.34, z: 0.89 },
        { type: "H", x: 1.02, y: 3.34, z: -0.89 },
        { type: "H", x: -0.27, y: 1.81, z: 0.00 },
        { type: "C", x: -1.91, y: -0.34, z: 0.00 },
        { type: "H", x: -2.31, y: 0.28, z: 0.82 },
        { type: "H", x: -2.31, y: 0.28, z: -0.82 },
        { type: "C", x: -2.58, y: -1.66, z: 0.00 },
        { type: "H", x: -1.98, y: -2.56, z: 0.00 },
        { type: "C", x: -3.91, y: -1.76, z: 0.00 },
        { type: "H", x: -4.45, y: -2.70, z: 0.00 },
        { type: "H", x: -4.51, y: -0.86, z: 0.00 },
        { type: "H", x: -0.27, y: -2.49, z: 0.00 },
        { type: "H", x: 2.21, y: -2.49, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 1 },
        { from: 9, to: 11, order: 1 },
        { from: 9, to: 12, order: 1 },
        { from: 2, to: 13, order: 1 },
        { from: 3, to: 14, order: 1 },
        { from: 14, to: 15, order: 1 },
        { from: 14, to: 16, order: 1 },
        { from: 14, to: 17, order: 1 },
        { from: 17, to: 18, order: 1 },
        { from: 17, to: 19, order: 2 },
        { from: 19, to: 20, order: 1 },
        { from: 19, to: 21, order: 1 },
        { from: 4, to: 22, order: 1 },
        { from: 5, to: 23, order: 1 }
      ]
    }
  },
  {
    id: "C14H10_PHENANTHRENE",
    formula: "C14H10",
    name: "フェナントレン (Phenanthrene)",
    geometry: "折れ曲がり三環式芳香族平面構造 (アントラセン異性体)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "3つのベンゼン環が「くの字」に折れ曲がって縮合した多環芳香族炭化水素だ。直線状のアントラセンの構造異性体であり、ステロイドやモルヒネなど多くの生体・天然物骨格の基本単位となる。",
    model3D: {
      atoms: [
        { type: "C", x: -1.97, y: 0.61, z: 0.00 },
        { type: "C", x: -3.18, y: -0.09, z: 0.00 },
        { type: "C", x: -3.18, y: -1.49, z: 0.00 },
        { type: "C", x: -1.97, y: -2.19, z: 0.00 },
        { type: "C", x: -0.76, y: -0.09, z: 0.00 },
        { type: "C", x: -0.76, y: -1.49, z: 0.00 },
        { type: "C", x: 0.45, y: 0.61, z: 0.00 },
        { type: "C", x: 0.45, y: -2.19, z: 0.00 },
        { type: "C", x: 1.66, y: -0.09, z: 0.00 },
        { type: "C", x: 1.66, y: -1.49, z: 0.00 },
        { type: "C", x: 0.45, y: 2.01, z: 0.00 },
        { type: "C", x: 1.66, y: 2.71, z: 0.00 },
        { type: "C", x: 2.87, y: 2.01, z: 0.00 },
        { type: "C", x: 2.87, y: 0.61, z: 0.00 },
        { type: "H", x: -1.97, y: 1.69, z: 0.00 },
        { type: "H", x: -4.12, y: 0.45, z: 0.00 },
        { type: "H", x: -4.12, y: -2.03, z: 0.00 },
        { type: "H", x: -1.97, y: -3.27, z: 0.00 },
        { type: "H", x: 0.45, y: -3.27, z: 0.00 },
        { type: "H", x: 2.60, y: -2.03, z: 0.00 },
        { type: "H", x: -0.49, y: 2.55, z: 0.00 },
        { type: "H", x: 1.66, y: 3.79, z: 0.00 },
        { type: "H", x: 3.81, y: 2.55, z: 0.00 },
        { type: "H", x: 3.81, y: 0.07, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 5, order: 1 },
        { from: 5, to: 4, order: 2 },
        { from: 4, to: 0, order: 1 },
        { from: 4, to: 6, order: 1 },
        { from: 6, to: 8, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 7, order: 2 },
        { from: 7, to: 5, order: 1 },
        { from: 6, to: 10, order: 2 },
        { from: 10, to: 11, order: 1 },
        { from: 11, to: 12, order: 2 },
        { from: 12, to: 13, order: 1 },
        { from: 13, to: 8, order: 2 },
        { from: 0, to: 14, order: 1 },
        { from: 1, to: 15, order: 1 },
        { from: 2, to: 16, order: 1 },
        { from: 3, to: 17, order: 1 },
        { from: 7, to: 18, order: 1 },
        { from: 9, to: 19, order: 1 },
        { from: 10, to: 20, order: 1 },
        { from: 11, to: 21, order: 1 },
        { from: 12, to: 22, order: 1 },
        { from: 13, to: 23, order: 1 }
      ]
    }
  },
  {
    id: "C18H15P",
    formula: "C18H15P",
    name: "トリフェニルホスフィン (Triphenylphosphine)",
    geometry: "プロペラ型三角錐構造 (リン中心 + フェニル基x3)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,P-1)|C(C-1,C-2,P-1)|C(C-1,C-2,P-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|P(C-1,C-1,C-1)",
    desc: "3価のリン原子に3つのベンゼン環がプロペラのように羽を広げて結合した有機リン化合物だ。ノーベル化学賞を受賞したウィッティヒ反応やパラジウム触媒反応に欠かせない代表的配位子である。",
    model3D: {
      atoms: [
        { type: "P", x: 0.00, y: 1.27, z: -0.00 },
        { type: "C", x: 1.83, y: 0.37, z: -0.00 },
        { type: "C", x: 2.53, y: 0.89, z: 0.99 },
        { type: "C", x: 3.93, y: 0.54, z: 0.99 },
        { type: "C", x: 4.63, y: -0.33, z: -0.00 },
        { type: "C", x: 3.93, y: -0.85, z: -0.99 },
        { type: "C", x: 2.53, y: -0.50, z: -0.99 },
        { type: "H", x: 1.99, y: 1.56, z: 1.76 },
        { type: "H", x: 4.47, y: 0.94, z: 1.76 },
        { type: "H", x: 5.71, y: -0.60, z: -0.00 },
        { type: "H", x: 4.47, y: -1.53, z: -1.76 },
        { type: "H", x: 1.99, y: -0.91, z: -1.76 },
        { type: "C", x: -0.91, y: 0.37, z: 1.58 },
        { type: "C", x: -2.12, y: 0.89, z: 1.70 },
        { type: "C", x: -2.82, y: 0.54, z: 2.91 },
        { type: "C", x: -2.31, y: -0.33, z: 4.01 },
        { type: "C", x: -1.11, y: -0.85, z: 3.90 },
        { type: "C", x: -0.41, y: -0.50, z: 2.69 },
        { type: "H", x: -2.52, y: 1.56, z: 0.84 },
        { type: "H", x: -3.76, y: 0.94, z: 2.99 },
        { type: "H", x: -2.85, y: -0.60, z: 4.95 },
        { type: "H", x: -0.71, y: -1.53, z: 4.75 },
        { type: "H", x: 0.53, y: -0.91, z: 2.60 },
        { type: "C", x: -0.92, y: 0.37, z: -1.58 },
        { type: "C", x: -0.41, y: 0.89, z: -2.69 },
        { type: "C", x: -1.11, y: 0.54, z: -3.90 },
        { type: "C", x: -2.32, y: -0.33, z: -4.01 },
        { type: "C", x: -2.82, y: -0.85, z: -2.91 },
        { type: "C", x: -2.12, y: -0.50, z: -1.70 },
        { type: "H", x: 0.53, y: 1.56, z: -2.60 },
        { type: "H", x: -0.71, y: 0.94, z: -4.75 },
        { type: "H", x: -2.86, y: -0.60, z: -4.95 },
        { type: "H", x: -3.76, y: -1.53, z: -2.99 },
        { type: "H", x: -2.52, y: -0.91, z: -0.84 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 6, order: 2 },
        { from: 6, to: 1, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 },
        { from: 6, to: 11, order: 1 },
        { from: 0, to: 12, order: 1 },
        { from: 12, to: 13, order: 2 },
        { from: 13, to: 14, order: 1 },
        { from: 14, to: 15, order: 2 },
        { from: 15, to: 16, order: 1 },
        { from: 16, to: 17, order: 2 },
        { from: 17, to: 12, order: 1 },
        { from: 13, to: 18, order: 1 },
        { from: 14, to: 19, order: 1 },
        { from: 15, to: 20, order: 1 },
        { from: 16, to: 21, order: 1 },
        { from: 17, to: 22, order: 1 },
        { from: 0, to: 23, order: 1 },
        { from: 23, to: 24, order: 2 },
        { from: 24, to: 25, order: 1 },
        { from: 25, to: 26, order: 2 },
        { from: 26, to: 27, order: 1 },
        { from: 27, to: 28, order: 2 },
        { from: 28, to: 23, order: 1 },
        { from: 24, to: 29, order: 1 },
        { from: 25, to: 30, order: 1 },
        { from: 26, to: 31, order: 1 },
       { from: 27, to: 32, order: 1 },
        { from: 28, to: 33, order: 1 }
      ]
    }
  },
  {
    id: "C4H4O",
    formula: "C4H4O",
    name: "フラン (Furan)",
    geometry: "含酸素五員環芳香族構造 (6π電子複素環)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-2,H-1,O-1)|C(C-2,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,C-1)",
    desc: "酸素原子1個と炭素原子4個が作る五員環芳香族化合物だ。酸素の非共有電子対が環のπ電子系に参加して芳香族性を獲得しており、多くの天然物や医薬品の基本骨格に含まれる。",
    model3D: {
      atoms: [
        { type: "O", x: 0.00, y: 1.41, z: 0.00 },
        { type: "C", x: 1.12, y: 0.61, z: 0.00 },
        { type: "C", x: 0.71, y: -0.70, z: 0.00 },
        { type: "C", x: -0.71, y: -0.70, z: 0.00 },
        { type: "C", x: -1.12, y: 0.61, z: 0.00 },
        { type: "H", x: 2.14, y: 0.96, z: 0.00 },
        { type: "H", x: 1.35, y: -1.57, z: 0.00 },
        { type: "H", x: -1.35, y: -1.57, z: 0.00 },
        { type: "H", x: -2.14, y: 0.96, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 0, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "C4H4S",
    formula: "C4H4S",
    name: "チオフェン (Thiophene)",
    geometry: "含硫黄五員環芳香族構造 (6π電子複素環)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-2,H-1,S-1)|C(C-2,H-1,S-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|S(C-1,C-1)",
    desc: "硫黄原子を含む五員環芳香族化合物で、ベンゼンに極めて似た高い芳香族安定性と物性を持つ。導電性高分子(ポリチオフェン)や有機EL材料の重要な構成単位である。",
    model3D: {
      atoms: [
        { type: "S", x: 0.00, y: 1.55, z: 0.00 },
        { type: "C", x: 1.22, y: 0.59, z: 0.00 },
        { type: "C", x: 0.73, y: -0.71, z: 0.00 },
        { type: "C", x: -0.73, y: -0.71, z: 0.00 },
        { type: "C", x: -1.22, y: 0.59, z: 0.00 },
        { type: "H", x: 2.24, y: 0.93, z: 0.00 },
        { type: "H", x: 1.36, y: -1.58, z: 0.00 },
        { type: "H", x: -1.36, y: -1.58, z: 0.00 },
        { type: "H", x: -2.24, y: 0.93, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 0, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "C4H4N2",
    formula: "C4H4N2",
    name: "ピリミジン (Pyrimidine)",
    geometry: "ジアジン六員環芳香族構造 (核酸塩基母核)",
    signature: "C(C-1,C-2,H-1)|C(C-1,H-1,N-2)|C(C-2,H-1,N-1)|C(H-1,N-1,N-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|N(C-1,C-2)|N(C-1,C-2)",
    desc: "ベンゼン環の1位と3位の炭素を窒素に置き換えた六員環複素芳香族化合物だ。DNAやRNAのシトシン・チミン・ウラシルの共通母核であり、ビタミンB1にも含まれる。",
    model3D: {
      atoms: [
        { type: "N", x: -1.18, y: -0.92, z: 0.00 },
        { type: "C", x: 0.00, y: -1.60, z: 0.00 },
        { type: "N", x: 1.18, y: -0.92, z: 0.00 },
        { type: "C", x: 1.18, y: 0.44, z: 0.00 },
        { type: "C", x: 0.00, y: 1.12, z: 0.00 },
        { type: "C", x: -1.18, y: 0.44, z: 0.00 },
        { type: "H", x: 0.00, y: -2.68, z: 0.00 },
        { type: "H", x: 2.12, y: 0.98, z: 0.00 },
        { type: "H", x: 0.00, y: 2.20, z: 0.00 },
        { type: "H", x: -2.12, y: 0.98, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 5, to: 9, order: 1 }
      ]
    }
  },
  {
    id: "C8H7N",
    formula: "C8H7N",
    name: "インドール (Indole)",
    geometry: "ベンゼン環・ピロール環縮合二環構造 (10π電子系)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,N-1)|C(C-2,H-1,N-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|N(C-1,C-1,H-1)",
    desc: "ベンゼン環とピロール五員環が縮合した芳香族複素環化合物だ。トリプトファンやセロトニン、植物ホルモンのオーキシンなど数多くの生理活性物質の核心骨格をなす。",
    model3D: {
      atoms: [
        { type: "C", x: -1.65, y: 1.11, z: 0.00 },
        { type: "C", x: -2.45, y: -0.01, z: 0.00 },
        { type: "N", x: -1.65, y: -1.12, z: 0.00 },
        { type: "C", x: -0.32, y: -0.71, z: 0.00 },
        { type: "C", x: -0.32, y: 0.69, z: 0.00 },
        { type: "C", x: 0.89, y: 1.40, z: 0.00 },
        { type: "C", x: 2.10, y: 0.69, z: 0.00 },
        { type: "C", x: 2.10, y: -0.71, z: 0.00 },
        { type: "C", x: 0.89, y: -1.41, z: 0.00 },
        { type: "H", x: -2.00, y: 2.13, z: 0.00 },
        { type: "H", x: -3.53, y: -0.01, z: 0.00 },
        { type: "H", x: -1.98, y: -2.06, z: 0.00 },
        { type: "H", x: 0.89, y: 2.48, z: 0.00 },
        { type: "H", x: 3.04, y: 1.23, z: 0.00 },
        { type: "H", x: 3.04, y: -1.25, z: 0.00 },
        { type: "H", x: 0.89, y: -2.48, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 0, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 6, order: 2 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 2 },
        { from: 8, to: 3, order: 1 },
        { from: 0, to: 9, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 },
        { from: 7, to: 14, order: 1 },
        { from: 8, to: 15, order: 1 }
      ]
    }
  },
  {
    id: "C9H7N",
    formula: "C9H7N",
    name: "キノリン (Quinoline)",
    geometry: "ベンゼン環・ピリジン環縮合二環構造 (10π電子系)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,N-1)|C(C-1,H-1,N-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|N(C-1,C-2)",
    desc: "ナフタレンの1位の炭素を窒素に置き換えた二環性芳香族化合物だ。抗マラリア薬キニーネやキノロン系抗菌薬、有機EL発光材料など幅広い分野で重要な母核となっている。",
    model3D: {
      atoms: [
        { type: "N", x: -1.55, y: 1.28, z: 0.00 },
        { type: "C", x: -0.85, y: 2.49, z: 0.00 },
        { type: "C", x: 0.55, y: 2.49, z: 0.00 },
        { type: "C", x: 1.25, y: 1.28, z: 0.00 },
        { type: "C", x: 0.55, y: 0.07, z: 0.00 },
        { type: "C", x: -0.85, y: 0.07, z: 0.00 },
        { type: "C", x: 1.25, y: -1.14, z: 0.00 },
        { type: "C", x: 0.55, y: -2.35, z: 0.00 },
        { type: "C", x: -0.85, y: -2.35, z: 0.00 },
        { type: "C", x: -1.55, y: -1.14, z: 0.00 },
        { type: "H", x: -1.39, y: 3.43, z: 0.00 },
        { type: "H", x: 1.09, y: 3.43, z: 0.00 },
        { type: "H", x: 2.33, y: 1.28, z: 0.00 },
        { type: "H", x: 2.33, y: -1.14, z: 0.00 },
        { type: "H", x: 1.09, y: -3.29, z: 0.00 },
        { type: "H", x: -1.39, y: -3.29, z: 0.00 },
        { type: "H", x: -2.63, y: -1.14, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 4, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 7, to: 8, order: 1 },
        { from: 8, to: 9, order: 2 },
        { from: 9, to: 5, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 },
        { from: 7, to: 14, order: 1 },
        { from: 8, to: 15, order: 1 },
        { from: 9, to: 16, order: 1 }
      ]
    }
  },
  {
    id: "C6H6O2",
    formula: "C6H6O2",
    name: "ヒドロキノン (Hydroquinone)",
    geometry: "パラ二置換ベンゼン環 (1,4-ジヒドロキシベンゼン)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|O(C-1,H-1)|O(C-1,H-1)",
    desc: "ベンゼン環の対角線上(パラ位)に2つのヒドロキシ基を持つ二価フェノールだ。容易に酸化されてベンゾキノンへ変化する可逆的な酸化還元能を持ち、写真現像液や美白成分としても知られる。",
    model3D: {
      atoms: [
        { type: "C", x: 1.40, y: -0.00, z: 0.00 },
        { type: "C", x: 0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -1.40, y: 0.00, z: 0.00 },
        { type: "C", x: -0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 0.70, y: -1.21, z: 0.00 },
        { type: "O", x: 2.76, y: -0.00, z: 0.00 },
        { type: "H", x: 3.22, y: 0.85, z: 0.00 },
        { type: "O", x: -2.76, y: -0.00, z: 0.00 },
        { type: "H", x: -3.22, y: -0.85, z: 0.00 },
        { type: "H", x: 1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 1.24, y: -2.15, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
       { from: 4, to: 12, order: 1 },
        { from: 5, to: 13, order: 1 }
      ]
    }
  },
  {
    id: "C4H5N",
    formula: "C4H5N",
    name: "ピロール (Pyrrole)",
    geometry: "含窒素五員環芳香族構造 (ヘム・クロロフィル構成単位)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-2,H-1,N-1)|C(C-2,H-1,N-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|N(C-1,C-1,H-1)",
    desc: "窒素原子1個と炭素原子4個が作る五員環芳香族化合物だ。4つのピロール環が繋がったポルフィリン環は、血液のヘモグロビンや植物のクロロフィルの中心骨格を形成する。",
    model3D: {
      atoms: [
        { type: "N", x: 0.00, y: 1.17, z: 0.00 },
        { type: "C", x: 1.12, y: 0.37, z: 0.00 },
        { type: "C", x: 0.71, y: -0.94, z: 0.00 },
        { type: "C", x: -0.71, y: -0.94, z: 0.00 },
        { type: "C", x: -1.12, y: 0.37, z: 0.00 },
        { type: "H", x: 0.00, y: 2.18, z: 0.00 },
        { type: "H", x: 2.14, y: 0.72, z: 0.00 },
        { type: "H", x: 1.35, y: -1.81, z: 0.00 },
        { type: "H", x: -1.35, y: -1.81, z: 0.00 },
        { type: "H", x: -2.14, y: 0.72, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 0, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 }
      ]
    }
  },
  {
    id: "C10H14N2",
    formula: "C10H14N2",
    name: "ニコチン (Nicotine)",
    geometry: "ピリジン環 + N-メチルピロリジン環二環構造",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,N-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,H-1,H-1,N-1)|C(C-1,H-1,N-2)|C(C-2,H-1,N-1)|C(H-1,H-1,H-1,N-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|N(C-1,C-1,C-1)|N(C-1,C-2)",
    desc: "タバコ属植物が害虫から身を守るために生合成する天然アルカロイドだ。平面のピリジン環と立体的なピロリジン五員環が単結合で繋がった構造を持ち、神経系の受容体に強く作用する。",
    model3D: {
      atoms: [
        { type: "N", x: -3.03, y: -1.77, z: -0.20 },
        { type: "C", x: -2.33, y: -0.56, z: -0.20 },
        { type: "C", x: -0.93, y: -0.56, z: -0.20 },
        { type: "C", x: -0.23, y: -1.77, z: -0.20 },
        { type: "C", x: -0.93, y: -2.98, z: -0.20 },
        { type: "C", x: -2.33, y: -2.98, z: -0.20 },
        { type: "H", x: -2.87, y: 0.38, z: -0.20 },
        { type: "H", x: 0.85, y: -1.77, z: -0.20 },
        { type: "H", x: -0.39, y: -3.92, z: -0.20 },
        { type: "H", x: -2.87, y: -3.92, z: -0.20 },
        { type: "C", x: -0.16, y: 0.71, z: 0.05 },
        { type: "N", x: 1.24, y: 0.48, z: -0.35 },
        { type: "C", x: 1.87, y: 1.78, z: -0.05 },
        { type: "C", x: 0.74, y: 2.75, z: -0.35 },
        { type: "C", x: -0.50, y: 1.98, z: 0.05 },
        { type: "C", x: 1.84, y: -0.69, z: 0.32 },
        { type: "H", x: -0.30, y: 0.95, z: 1.11 },
        { type: "H", x: -1.36, y: 2.35, z: -0.52 },
        { type: "H", x: -0.76, y: 2.05, z: 1.11 },
        { type: "H", x: 0.87, y: 3.68, z: 0.22 },
        { type: "H", x: 0.70, y: 3.01, z: -1.41 },
        { type: "H", x: 2.77, y: 1.95, z: -0.65 },
        { type: "H", x: 2.14, y: 1.81, z: 1.01 },
        { type: "H", x: 2.90, y: -0.75, z: 0.05 },
        { type: "H", x: 1.74, y: -0.62, z: 1.41 },
        { type: "H", x: 1.34, y: -1.59, z: -0.05 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 5, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 10, to: 11, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 12, to: 13, order: 1 },
        { from: 13, to: 14, order: 1 },
        { from: 14, to: 10, order: 1 },
        { from: 11, to: 15, order: 1 },
        { from: 10, to: 16, order: 1 },
        { from: 14, to: 17, order: 1 },
        { from: 14, to: 18, order: 1 },
        { from: 13, to: 19, order: 1 },
        { from: 13, to: 20, order: 1 },
        { from: 12, to: 21, order: 1 },
        { from: 12, to: 22, order: 1 },
        { from: 15, to: 23, order: 1 },
        { from: 15, to: 24, order: 1 },
        { from: 15, to: 25, order: 1 }
      ]
    }
  },
  {
    id: "C9H13NO3",
    formula: "C9H13NO3",
    name: "アドレナリン (Adrenaline)",
    geometry: "カテコール環 + キラルβ-ヒドロキシ側鎖",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,H-1,O-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|C(C-1,H-1,H-1,N-1)|C(H-1,H-1,H-1,N-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(O-1)|H(O-1)|H(O-1)|N(C-1,C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)",
    desc: "副腎髄質から分泌されるホルモン兼神経伝達物質(別名エピネフリン)だ。ドーパミンにヒドロキシ基とメチル基が加わった構造を持ち、心拍数や血糖値を高めて身体を臨戦態勢へ導く。",
    model3D: {
      atoms: [
        { type: "C", x: -0.53, y: 0.67, z: -0.08 },
        { type: "C", x: -1.23, y: 1.88, z: -0.08 },
        { type: "C", x: -2.63, y: 1.88, z: -0.08 },
        { type: "C", x: -3.33, y: 0.67, z: -0.08 },
        { type: "C", x: -2.63, y: -0.54, z: -0.08 },
        { type: "C", x: -1.23, y: -0.54, z: -0.08 },
        { type: "H", x: -0.69, y: 2.82, z: -0.08 },
        { type: "H", x: -3.17, y: 2.82, z: -0.08 },
        { type: "H", x: -0.69, y: -1.48, z: -0.08 },
        { type: "O", x: -4.69, y: 0.67, z: -0.08 },
        { type: "H", x: -5.15, y: 1.52, z: -0.08 },
        { type: "O", x: -3.31, y: -1.72, z: -0.08 },
        { type: "H", x: -4.25, y: -1.48, z: -0.08 },
        { type: "C", x: 0.97, y: 0.67, z: -0.08 },
        { type: "O", x: 1.42, y: 1.52, z: 0.97 },
        { type: "H", x: 2.37, y: 1.52, z: 0.97 },
        { type: "H", x: 1.35, y: 1.22, z: -0.96 },
        { type: "C", x: 1.72, y: -0.65, z: -0.08 },
        { type: "H", x: 1.35, y: -1.27, z: 0.74 },
        { type: "H", x: 1.35, y: -1.27, z: -0.90 },
        { type: "N", x: 3.17, y: -0.58, z: -0.08 },
        { type: "H", x: 3.55, y: -0.01, z: 0.68 },
        { type: "C", x: 3.92, y: -1.83, z: -0.08 },
        { type: "H", x: 4.99, y: -1.61, z: -0.08 },
        { type: "H", x: 3.65, y: -2.41, z: 0.81 },
        { type: "H", x: 3.65, y: -2.41, z: -0.97 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 5, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 9, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 0, to: 13, order: 1 },
        { from: 13, to: 14, order: 1 },
        { from: 14, to: 15, order: 1 },
        { from: 13, to: 16, order: 1 },
        { from: 13, to: 17, order: 1 },
        { from: 17, to: 18, order: 1 },
        { from: 17, to: 19, order: 1 },
        { from: 17, to: 20, order: 1 },
        { from: 20, to: 21, order: 1 },
        { from: 20, to: 22, order: 1 },
        { from: 22, to: 23, order: 1 },
        { from: 22, to: 24, order: 1 },
        { from: 22, to: 25, order: 1 }
      ]
    }
  },
  {
    id: "C6H18OSi2",
    formula: "C6H18OSi2",
    name: "ヘキサメチルジシロキサン (HMDSO)",
    geometry: "シロキサン架橋構造 (Si-O-Si + メチル基x6)",
    signature: "C(H-1,H-1,H-1,Si-1)|C(H-1,H-1,H-1,Si-1)|C(H-1,H-1,H-1,Si-1)|C(H-1,H-1,H-1,Si-1)|C(H-1,H-1,H-1,Si-1)|C(H-1,H-1,H-1,Si-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(Si-1,Si-1)|Si(C-1,C-1,C-1,O-1)|Si(C-1,C-1,C-1,O-1)",
    desc: "2つのケイ素原子が酸素原子を介して繋がるシロキサン結合(Si-O-Si)を持つ最も基本的な有機ケイ素化合物だ。シリコーン樹脂や撥水コーティングの最小モデル分子である。",
    model3D: {
      atoms: [
        { type: "O", x: -0.00, y: 0.57, z: -0.00 },
        { type: "Si", x: -1.55, y: -0.00, z: -0.00 },
        { type: "Si", x: 1.55, y: -0.00, z: -0.00 },
        { type: "C", x: -2.56, y: 1.55, z: -0.00 },
        { type: "H", x: -3.61, y: 1.30, z: -0.00 },
        { type: "H", x: -2.32, y: 2.13, z: 0.88 },
        { type: "H", x: -2.32, y: 2.13, z: -0.88 },
        { type: "C", x: -2.53, y: -0.81, z: 1.34 },
        { type: "H", x: -2.08, y: -1.75, z: 1.60 },
        { type: "H", x: -2.55, y: -0.16, z: 2.21 },
        { type: "H", x: -3.55, y: -0.98, z: 1.00 },
        { type: "C", x: -2.53, y: -0.81, z: -1.34 },
        { type: "H", x: -2.08, y: -1.75, z: -1.60 },
        { type: "H", x: -3.55, y: -0.98, z: -1.00 },
        { type: "H", x: -2.55, y: -0.16, z: -2.21 },
        { type: "C", x: 2.56, y: 1.55, z: -0.00 },
        { type: "H", x: 1.89, y: 2.41, z: -0.00 },
        { type: "H", x: 3.18, y: 1.58, z: 0.88 },
        { type: "H", x: 3.18, y: 1.58, z: -0.88 },
        { type: "C", x: 2.53, y: -0.81, z: 1.34 },
        { type: "H", x: 3.37, y: -0.17, z: 1.60 },
        { type: "H", x: 1.91, y: -0.95, z: 2.21 },
        { type: "H", x: 2.90, y: -1.76, z: 1.00 },
        { type: "C", x: 2.53, y: -0.81, z: -1.34 },
        { type: "H", x: 3.37, y: -0.17, z: -1.60 },
        { type: "H", x: 2.90, y: -1.76, z: -1.00 },
        { type: "H", x: 1.91, y: -0.95, z: -2.21 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 7, to: 8, order: 1 },
        { from: 7, to: 9, order: 1 },
        { from: 7, to: 10, order: 1 },
        { from: 1, to: 11, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 11, to: 13, order: 1 },
        { from: 11, to: 14, order: 1 },
        { from: 2, to: 15, order: 1 },
        { from: 15, to: 16, order: 1 },
        { from: 15, to: 17, order: 1 },
        { from: 15, to: 18, order: 1 },
        { from: 2, to: 19, order: 1 },
        { from: 19, to: 20, order: 1 },
        { from: 19, to: 21, order: 1 },
        { from: 19, to: 22, order: 1 },
        { from: 2, to: 23, order: 1 },
        { from: 23, to: 24, order: 1 },
        { from: 23, to: 25, order: 1 },
        { from: 23, to: 26, order: 1 }
      ]
    }
  },
  {
    id: "C16H10",
    formula: "C16H10",
    name: "ピレン (Pyrene)",
    geometry: "四環式ペリ縮合芳香族平面構造 (16π電子系)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "4つのベンゼン環がひし形に密集縮合した多環芳香族炭化水素だ。16個のπ電子が平面全体に広がっており、分子同士が重なると緑色のエキシマー蛍光を放つ光機能材料の代表格である。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.70, z: 0.00 },
        { type: "C", x: 0.00, y: -0.70, z: 0.00 },
        { type: "C", x: -1.21, y: 1.40, z: 0.00 },
        { type: "C", x: 1.21, y: 1.40, z: 0.00 },
        { type: "C", x: -1.21, y: -1.40, z: 0.00 },
        { type: "C", x: 1.21, y: -1.40, z: 0.00 },
        { type: "C", x: -2.42, y: 0.70, z: 0.00 },
        { type: "C", x: -2.42, y: -0.70, z: 0.00 },
        { type: "C", x: 2.42, y: 0.70, z: 0.00 },
        { type: "C", x: 2.42, y: -0.70, z: 0.00 },
        { type: "C", x: -1.21, y: 2.80, z: 0.00 },
        { type: "C", x: 0.00, y: 3.50, z: 0.00 },
        { type: "C", x: 1.21, y: 2.80, z: 0.00 },
        { type: "C", x: -1.21, y: -2.80, z: 0.00 },
        { type: "C", x: 0.00, y: -3.50, z: 0.00 },
        { type: "C", x: 1.21, y: -2.80, z: 0.00 },
        { type: "H", x: -3.36, y: 1.24, z: 0.00 },
        { type: "H", x: -3.36, y: -1.24, z: 0.00 },
        { type: "H", x: 3.36, y: 1.24, z: 0.00 },
        { type: "H", x: 3.36, y: -1.24, z: 0.00 },
        { type: "H", x: -2.15, y: 3.34, z: 0.00 },
        { type: "H", x: 0.00, y: 4.58, z: 0.00 },
        { type: "H", x: 2.15, y: 3.34, z: 0.00 },
        { type: "H", x: -2.15, y: -3.34, z: 0.00 },
        { type: "H", x: 0.00, y: -4.58, z: 0.00 },
        { type: "H", x: 2.15, y: -3.34, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 2 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 2 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 7, to: 4, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 8, to: 9, order: 2 },
        { from: 9, to: 5, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 10, to: 11, order: 2 },
        { from: 11, to: 12, order: 1 },
        { from: 12, to: 3, order: 2 },
        { from: 4, to: 13, order: 1 },
        { from: 13, to: 14, order: 2 },
        { from: 14, to: 15, order: 1 },
        { from: 15, to: 5, order: 2 },
        { from: 6, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 8, to: 18, order: 1 },
        { from: 9, to: 19, order: 1 },
        { from: 10, to: 20, order: 1 },
        { from: 11, to: 21, order: 1 },
        { from: 12, to: 22, order: 1 },
        { from: 13, to: 23, order: 1 },
        { from: 14, to: 24, order: 1 },
        { from: 15, to: 25, order: 1 }
      ]
    }
  },






  {
    id: "CH2O",
    formula: "CH2O",
    name: "ホルムアルデヒド (Formaldehyde)",
    geometry: "平面三角形構造 (結合角 120度)",
    signature: "C(H-1,H-1,O-2)|H(C-1)|H(C-1)|O(C-2)",
    desc: "樹脂や接着剤の原料として産業界で広く使われる基礎化合物だ。反応性が高く生体標本を固定する防腐剤としても知られるが、実は遠い星間空間でも観測されている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.10, z: 0.00 },
        { type: "O", x: 0.00, y: -1.11, z: 0.00 },
        { type: "H", x: -0.94, y: 0.69, z: 0.00 },
        { type: "H", x: 0.94, y: 0.69, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
   {
    id: "C2H4",
    formula: "C2H4",
    name: "エチレン (Ethylene)",
    geometry: "同一平面構造 (結合角 120度)",
    signature: "C(C-2,H-1,H-1)|C(C-2,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "ポリエチレンなど現代のプラスチック製品の出発点となる有機化学の主役だ。植物自身が分泌する成熟ホルモンでもあり、青果物の追熟を促す働きを持つ。",
    model3D: {
      atoms: [
        { type: "C", x: -0.67, y: 0.00, z: 0.00 },
        { type: "C", x: 0.67, y: 0.00, z: 0.00 },
        { type: "H", x: -1.23, y: -0.93, z: 0.00 },
        { type: "H", x: -1.23, y: 0.93, z: 0.00 },
        { type: "H", x: 1.23, y: -0.93, z: 0.00 },
        { type: "H", x: 1.23, y: 0.93, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "C2H2",
    formula: "C2H2",
    name: "アセチレン (Acetylene)",
    geometry: "直線形三重結合構造 (結合角 180度)",
    signature: "C(C-3,H-1)|C(C-3,H-1)|H(C-1)|H(C-1)",
    desc: "酸素と混ぜて燃焼させると3000度を超える高温炎を生むため、金属の溶接や切断に欠かせない。高密度な三重結合の電子雲には膨大な化学エネルギーが蓄えられている。",
    model3D: {
      atoms: [
        { type: "C", x: -0.60, y: 0.00, z: 0.00 },
        { type: "C", x: 0.60, y: 0.00, z: 0.00 },
        { type: "H", x: -1.66, y: 0.00, z: 0.00 },
        { type: "H", x: 1.66, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 3 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "C2H5OH",
    formula: "C2H5OH",
    name: "エタノール (Ethanol)",
    geometry: "四面体鎖 ＋ ヒドロキシ基(-OH)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "消毒剤、溶媒、燃料、そして酒類の成分として古来より人類と密接に関わってきた分子だ。油になじむ炭素鎖と水になじむ-OH基を併せ持つため、水と油の双方に溶ける。",
    model3D: {
      atoms: [
        { type: "C", x: -1.20, y: 0.25, z: 0.00 },
        { type: "C", x: 0.25, y: -0.22, z: 0.00 },
        { type: "O", x: 1.15, y: 0.88, z: 0.00 },
        { type: "H", x: -1.85, y: -0.63, z: 0.00 },
        { type: "H", x: -1.40, y: 0.85, z: 0.89 },
        { type: "H", x: -1.40, y: 0.85, z: -0.89 },
        { type: "H", x: 0.43, y: -0.83, z: 0.89 },
        { type: "H", x: 0.43, y: -0.83, z: -0.89 },
        { type: "H", x: 2.04, y: 0.52, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "N_BUTANE",
    formula: "C4H10",
    name: "ノルマルブタン (n-Butane)",
    geometry: "直鎖ジグザグ炭素骨格 (構造異性体A)",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "カセットコンロやライターの燃料として身近な炭化水素だ。わずかな加圧で簡単に液化するため携帯性に優れ、表面積が広い直鎖構造ゆえに枝分かれしたイソブタンより沸点が高い。",
    model3D: {
      atoms: [
        { type: "C", x: -1.90, y: 0.35, z: 0.00 },
        { type: "C", x: -0.63, y: -0.35, z: 0.00 },
        { type: "C", x: 0.63, y: 0.35, z: 0.00 },
        { type: "C", x: 1.90, y: -0.35, z: 0.00 },
        { type: "H", x: -2.78, y: -0.29, z: 0.00 },
        { type: "H", x: -1.95, y: 0.98, z: 0.89 },
        { type: "H", x: -1.95, y: 0.98, z: -0.89 },
        { type: "H", x: -0.63, y: -0.98, z: 0.89 },
        { type: "H", x: -0.63, y: -0.98, z: -0.89 },
        { type: "H", x: 0.63, y: 0.98, z: 0.89 },
        { type: "H", x: 0.63, y: 0.98, z: -0.89 },
        { type: "H", x: 2.78, y: 0.29, z: 0.00 },
        { type: "H", x: 1.95, y: -0.98, z: 0.89 },
        { type: "H", x: 1.95, y: -0.98, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }, { from: 1, to: 2, order: 1 }, { from: 2, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }, { from: 0, to: 5, order: 1 }, { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 }, { from: 1, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 }, { from: 2, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 }, { from: 3, to: 12, order: 1 }, { from: 3, to: 13, order: 1 }
      ]
    }
  },
  {
    id: "ISOBUTANE",
    formula: "C4H10",
    name: "イソブタン / 2-メチルプロパン (Isobutane)",
    geometry: "枝分かれ四面体骨格 (構造異性体B)",
    signature: "C(C-1,C-1,C-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "冷蔵庫の冷媒や寒冷地向けアウトドア燃料に重宝される構造異性体だ。球状にコンパクトにまとまっているため分子同士が絡みにくく、氷点下でも気化しやすい性質を持つ。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: -0.25, z: 0.00 },
        { type: "C", x: 1.42, y: 0.22, z: 0.00 },
        { type: "C", x: -0.71, y: 0.22, z: 1.23 },
        { type: "C", x: -0.71, y: 0.22, z: -1.23 },
        { type: "H", x: 0.00, y: -1.34, z: 0.00 },
        { type: "H", x: 2.12, y: -0.61, z: 0.00 },
        { type: "H", x: 1.61, y: 0.83, z: 0.89 },
        { type: "H", x: 1.61, y: 0.83, z: -0.89 },
        { type: "H", x: -1.78, y: -0.01, z: 1.15 },
        { type: "H", x: -0.58, y: 1.30, z: 1.35 },
        { type: "H", x: -0.32, y: -0.27, z: 2.12 },
        { type: "H", x: -1.78, y: -0.01, z: -1.15 },
        { type: "H", x: -0.58, y: 1.30, z: -1.35 },
        { type: "H", x: -0.32, y: -0.27, z: -2.12 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }, { from: 0, to: 2, order: 1 }, { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 }, { from: 1, to: 6, order: 1 }, { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 }, { from: 2, to: 9, order: 1 }, { from: 2, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 }, { from: 3, to: 12, order: 1 }, { from: 3, to: 13, order: 1 }
      ]
    }
  },
  {
    id: "CH3OCH3",
    formula: "C2H6O",
    name: "ジメチルエーテル (Dimethyl Ether)",
    geometry: "折れ線形エーテル結合 C-O-C (エタノールの構造異性体)",
    signature: "C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,C-1)",
    desc: "黒煙を出さずにクリーンに燃焼する次世代ディーゼル代替燃料として注目されている。エタノールと全く同じ原子数でありながら、水素結合を作らないため常温では気体として振る舞う。",
    model3D: {
      atoms: [
        { type: "O", x: 0.00, y: -0.35, z: 0.00 },
        { type: "C", x: -1.16, y: 0.35, z: 0.00 },
        { type: "C", x: 1.16, y: 0.35, z: 0.00 },
        { type: "H", x: -2.04, y: -0.30, z: 0.00 },
        { type: "H", x: -1.18, y: 0.99, z: 0.89 },
        { type: "H", x: -1.18, y: 0.99, z: -0.89 },
        { type: "H", x: 2.04, y: -0.30, z: 0.00 },
        { type: "H", x: 1.18, y: 0.99, z: 0.89 },
        { type: "H", x: 1.18, y: 0.99, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }, { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 }, { from: 1, to: 4, order: 1 }, { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 }, { from: 2, to: 7, order: 1 }, { from: 2, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "C3H6_PROPENE",
    formula: "C3H6",
    name: "プロペン (Propene)",
    geometry: "二重結合を含む鎖状不飽和炭化水素 (構造異性体A)",
    signature: "C(C-1,C-2,H-1)|C(C-1,H-1,H-1,H-1)|C(C-2,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "自動車部品や食品容器に使われるポリプロピレンの原料だ。1つの二重結合を持つだけで反応性が飛躍的に高まり、分子同士が連鎖的に繋がって強靭な高分子へと姿を変える。",
    model3D: {
      atoms: [
        { type: "C", x: -1.25, y: -0.25, z: 0.00 },
        { type: "C", x: 0.00, y: 0.35, z: 0.00 },
        { type: "C", x: 1.28, y: -0.35, z: 0.00 },
        { type: "H", x: -2.15, y: 0.35, z: 0.00 },
        { type: "H", x: -1.35, y: -1.33, z: 0.00 },
        { type: "H", x: 0.05, y: 1.43, z: 0.00 },
        { type: "H", x: 2.15, y: 0.30, z: 0.00 },
        { type: "H", x: 1.33, y: -0.99, z: 0.89 },
        { type: "H", x: 1.33, y: -0.99, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }, { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }, { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 }, { from: 2, to: 7, order: 1 }, { from: 2, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "C3H6_CYCLOPROPANE",
    formula: "C3H6",
    name: "シクロプロパン (Cyclopropane)",
    geometry: "正三角形の炭素三員環構造 (構造異性体B)",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "かつて吸入麻酔薬として医療現場で使われた環状分子だ。本来の結合角109.5度を無理やり60度の正三角形に押し込めているため、結合がバナナのように外へ湾曲し大きな歪みエネルギーを抱えている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: -0.87, z: 0.00 },
        { type: "C", x: -0.76, y: 0.44, z: 0.00 },
        { type: "C", x: 0.76, y: 0.44, z: 0.00 },
        { type: "H", x: 0.00, y: -1.45, z: 0.91 },
        { type: "H", x: 0.00, y: -1.45, z: -0.91 },
        { type: "H", x: -1.26, y: 0.73, z: 0.91 },
        { type: "H", x: -1.26, y: 0.73, z: -0.91 },
        { type: "H", x: 1.26, y: 0.73, z: 0.91 },
        { type: "H", x: 1.26, y: 0.73, z: -0.91 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }, { from: 1, to: 2, order: 1 }, { from: 2, to: 0, order: 1 },
        { from: 0, to: 3, order: 1 }, { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 }, { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 }, { from: 2, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "HF",
    formula: "HF",
    name: "フッ化水素 (Hydrogen Fluoride)",
    geometry: "直線形二原子分子 (極限極性結合)",
    signature: "F(H-1)|H(F-1)",
    desc: "半導体製造の微細エッチングやフッ素樹脂の合成に不可欠な工業物質だ。全元素で最大の電気陰性度3.98を持つフッ素が電子を独占するうえ、ガラスすら溶かす特異な反応性を示す。",
    model3D: {
      atoms: [
        { type: "F", x: -0.46, y: 0.00, z: 0.00 },
        { type: "H", x: 0.46, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "HCL",
    formula: "HCl",
    name: "塩化水素 (Hydrogen Chloride)",
    geometry: "直線形二原子分子 (強極性共有結合)",
    signature: "Cl(H-1)|H(Cl-1)",
    desc: "水に溶けて塩酸となり、金属精錬から医薬品合成まであらゆる化学工業を支える基礎酸だ。実は我々の胃液にも含まれており、食物の消化と殺菌を担う重要な生体防御因子でもある。",
    model3D: {
      atoms: [
        { type: "Cl", x: -0.63, y: 0.00, z: 0.00 },
        { type: "H", x: 0.64, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "HBR",
    formula: "HBr",
    name: "臭化水素 (Hydrogen Bromide)",
    geometry: "直線形二原子分子 (N殻ハロゲン結合)",
    signature: "Br(H-1)|H(Br-1)",
    desc: "有機合成において炭素鎖へ臭素を導入する際の重要な試薬であり、難燃剤や医薬中間体の製造に活躍する。N殻まで広がる巨大な臭素の電子雲は、外部の電場に対して柔軟に変形しやすい。",
    model3D: {
      atoms: [
        { type: "Br", x: -0.70, y: 0.00, z: 0.00 },
        { type: "H", x: 0.71, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
{
    id: "HI",
    formula: "HI",
    name: "ヨウ化水素 (Hydrogen Iodide)",
    geometry: "直線構造 (二原子分子)",
    signature: "H(I-1)|I(H-1)",
    desc: "水素とヨウ素が単結合で結びついた無色の気体だ。ハロゲン化水素の中で最も結合が長く切れやすいため、水に溶かすと極めて強い酸（ヨウ化水素酸）となり、強い還元剤としても働く。",
    model3D: {
      atoms: [
        { type: "H", x: -0.80, y: 0.00, z: 0.00 },
        { type: "I", x: 0.81, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },




  {
    id: "H2S",
    formula: "H2S",
    name: "硫化水素 (Hydrogen Sulfide)",
    geometry: "折れ線形 (結合角 92.1度)",
    signature: "H(S-1)|H(S-1)|S(H-1,H-1)",
    desc: "火山ガスや温泉地特有の腐卵臭の正体であり、金属イオンを沈殿分離する分析化学の定番試薬だ。近年の研究では、人間の体内でも微量に生成されて血圧調節などを担うガス状伝達物質だと判明している。",
    model3D: {
      atoms: [
        { type: "S", x: 0.00, y: -0.22, z: 0.00 },
        { type: "H", x: 0.96, y: 0.45, z: 0.00 },
        { type: "H", x: -0.96, y: 0.45, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "PH3",
    formula: "PH3",
    name: "ホスフィン (Phosphine)",
    geometry: "三角錐形 (結合角 93.5度)",
    signature: "H(P-1)|H(P-1)|H(P-1)|P(H-1,H-1,H-1)",
    desc: "半導体のシリコン結晶にリンを注入するドーピング工程で不可欠な電子材料ガスだ。地球上では嫌気性微生物や工業プロセスに由来するため、太陽系外惑星における生命存在の指標分子としても注目されている。",
    model3D: {
      atoms: [
        { type: "P", x: 0.00, y: -0.28, z: 0.00 },
        { type: "H", x: 1.18, y: 0.25, z: 0.00 },
        { type: "H", x: -0.59, y: 0.25, z: 1.02 },
        { type: "H", x: -0.59, y: 0.25, z: -1.02 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "CF4",
    formula: "CF4",
    name: "四フッ化炭素 (Carbon Tetrafluoride)",
    geometry: "正四面体構造 (対称無極性分子)",
    signature: "C(F-1,F-1,F-1,F-1)|F(C-1)|F(C-1)|F(C-1)|F(C-1)",
    desc: "極めて強固なC-F結合で鎧われた化学的に不活性なガスで、半導体ウエハのプラズマ洗浄に欠かせない。あまりに安定すぎるため大気中での寿命は約5万年に達し、地球上で最も分解されにくい分子の一つだ。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "F", x: 0.76, y: 0.76, z: 0.76 },
        { type: "F", x: -0.76, y: -0.76, z: 0.76 },
        { type: "F", x: -0.76, y: 0.76, z: -0.76 },
        { type: "F", x: 0.76, y: -0.76, z: -0.76 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CH3CL",
    formula: "CH3Cl",
    name: "クロロメタン (Chloromethane)",
    geometry: "歪んだ四面体構造 (非対称極性分子)",
    signature: "C(Cl-1,H-1,H-1,H-1)|Cl(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "シリコーン樹脂や医薬品のメチル化剤として重宝される工業原料だ。かつては冷蔵庫の冷媒として広く使われていたほか、海洋の藻類や森林火災からも自然に放出されている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.20, z: 0.00 },
        { type: "Cl", x: 0.00, y: -1.58, z: 0.00 },
        { type: "H", x: 1.03, y: 0.56, z: 0.00 },
        { type: "H", x: -0.51, y: 0.56, z: 0.89 },
        { type: "H", x: -0.51, y: 0.56, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },

{
    id: "SiH4",
    formula: "SiH4",
    name: "シラン / モノシラン (Silane)",
    geometry: "正四面体構造 (結合角 109.5度)",
    signature: "H(Si-1)|H(Si-1)|H(Si-1)|H(Si-1)|Si(H-1,H-1,H-1,H-1)",
    desc: "メタンの炭素をケイ素に置き換えた無色の気体だ。メタンと異なりSi-H結合が切れやすいため空気中で自然発火するほど反応性が高く、半導体や太陽電池のシリコン薄膜形成（CVD）に欠かせない原料となっている。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.00, y: 0.00, z: 0.00 },
        { type: "H", x: 0.85, y: 0.85, z: 0.85 },
        { type: "H", x: -0.85, y: -0.85, z: 0.85 },
        { type: "H", x: -0.85, y: 0.85, z: -0.85 },
        { type: "H", x: 0.85, y: -0.85, z: -0.85 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "SiF4",
    formula: "SiF4",
    name: "四フッ化ケイ素 (Silicon Tetrafluoride)",
    geometry: "正四面体構造 (結合角 109.5度)",
    signature: "F(Si-1)|F(Si-1)|F(Si-1)|F(Si-1)|Si(F-1,F-1,F-1,F-1)",
    desc: "ケイ素と4つのフッ素が強固なSi-F結合で結ばれた無色の気体だ。フッ化水素酸がガラス（二酸化ケイ素）を溶かす際に生成することでも知られ、火山の噴気ガスにも含まれる。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.00, y: 0.00, z: 0.00 },
        { type: "F", x: 0.90, y: 0.90, z: 0.90 },
        { type: "F", x: -0.90, y: -0.90, z: 0.90 },
        { type: "F", x: -0.90, y: 0.90, z: -0.90 },
        { type: "F", x: 0.90, y: -0.90, z: -0.90 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "SiCl4",
    formula: "SiCl4",
    name: "四塩化ケイ素 (Silicon Tetrachloride)",
    geometry: "正四面体構造 (結合角 109.5度)",
    signature: "Cl(Si-1)|Cl(Si-1)|Cl(Si-1)|Cl(Si-1)|Si(Cl-1,Cl-1,Cl-1,Cl-1)",
    desc: "無色で揮発性の高い液体だ。四塩化炭素と違って水と激しく反応（加水分解）して塩化水素の白煙を生じる。高純度シリコンや光ファイバー用の石英ガラスを製造する重要な工業原料だ。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Cl", x: 1.17, y: 1.17, z: 1.17 },
        { type: "Cl", x: -1.17, y: -1.17, z: 1.17 },
        { type: "Cl", x: -1.17, y: 1.17, z: -1.17 },
        { type: "Cl", x: 1.17, y: -1.17, z: -1.17 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "SiBr4",
    formula: "SiBr4",
    name: "四臭化ケイ素 (Silicon Tetrabromide)",
    geometry: "正四面体構造 (結合角 109.5度)",
    signature: "Br(Si-1)|Br(Si-1)|Br(Si-1)|Br(Si-1)|Si(Br-1,Br-1,Br-1,Br-1)",
    desc: "ケイ素に4つの臭素が結合した無色の液体だ。SiCl4と同様に水と激しく反応する性質を持ち、半導体材料の気相成長プロセスなどで利用される。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Br", x: 1.24, y: 1.24, z: 1.24 },
        { type: "Br", x: -1.24, y: -1.24, z: 1.24 },
        { type: "Br", x: -1.24, y: 1.24, z: -1.24 },
        { type: "Br", x: 1.24, y: -1.24, z: -1.24 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
{
    id: "CCl2F2",
    formula: "CCl2F2",
    name: "ジクロロジフルオロメタン / フロン12 (CFC-12)",
    geometry: "歪んだ四面体構造 (C2v対称)",
    signature: "C(Cl-1,Cl-1,F-1,F-1)|Cl(C-1)|Cl(C-1)|F(C-1)|F(C-1)",
    desc: "かつて冷蔵庫やエアコンの冷媒として世界中で使われた代表的な特定フロン（CFC-12）だ。極めて安定で毒性が低い一方、成層圏で紫外線により塩素ラジカルを放出してオゾン層を破壊するためモントリオール議定書で全廃された。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Cl", x: 1.02, y: 1.02, z: 1.02 },
        { type: "Cl", x: -1.02, y: -1.02, z: 1.02 },
        { type: "F", x: -0.80, y: 0.80, z: -0.80 },
        { type: "F", x: 0.80, y: -0.80, z: -0.80 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CCl3F",
    formula: "CCl3F",
    name: "トリクロロフルオロメタン / フロン11 (CFC-11)",
    geometry: "歪んだ四面体構造 (C3v対称)",
    signature: "C(Cl-1,Cl-1,Cl-1,F-1)|Cl(C-1)|Cl(C-1)|Cl(C-1)|F(C-1)",
    desc: "沸点が約23.8度と常温付近にある特定フロン（CFC-11）だ。かつては断熱材の発泡剤や精密部品の洗浄剤として大量生産されたが、オゾン破壊係数の基準（1.0）となるほど影響が大きいため規制対象となった。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "F", x: 0.80, y: 0.80, z: 0.80 },
        { type: "Cl", x: -1.02, y: -1.02, z: 1.02 },
        { type: "Cl", x: -1.02, y: 1.02, z: -1.02 },
        { type: "Cl", x: 1.02, y: -1.02, z: -1.02 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CHClF2",
    formula: "CHClF2",
    name: "クロロジフルオロメタン / フロン22 (HCFC-22)",
    geometry: "歪んだ四面体構造 (Cs対称)",
    signature: "C(Cl-1,F-1,F-1,H-1)|Cl(C-1)|F(C-1)|F(C-1)|H(C-1)",
    desc: "水素を含むことで対流圏で分解されやすくした代替フロン（HCFC-22）だ。エアコンの冷媒やフッ素樹脂（テフロン）の原料であるテトラフルオロエチレンの合成中間体として広く利用されてきた。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "H", x: 0.63, y: 0.63, z: 0.63 },
        { type: "Cl", x: -1.02, y: -1.02, z: 1.02 },
        { type: "F", x: -0.80, y: 0.80, z: -0.80 },
        { type: "F", x: 0.80, y: -0.80, z: -0.80 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CBrF3",
    formula: "CBrF3",
    name: "ブロモトリフルオロメタン / ハロン1301 (Halon 1301)",
    geometry: "歪んだ四面体構造 (C3v対称)",
    signature: "Br(C-1)|C(Br-1,F-1,F-1,F-1)|F(C-1)|F(C-1)|F(C-1)",
    desc: "燃焼の連鎖反応を化学的に断ち切る極めて高い消火能力を持つガス消火剤だ。電子機器を濡らさず消火できるため航空機やデータセンターで使われてきたが、臭素によるオゾン層破壊力が非常に強く新規生産は禁止されている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Br", x: 1.12, y: 1.12, z: 1.12 },
        { type: "F", x: -0.80, y: -0.80, z: 0.80 },
        { type: "F", x: -0.80, y: 0.80, z: -0.80 },
        { type: "F", x: 0.80, y: -0.80, z: -0.80 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CBrClF2",
    formula: "CBrClF2",
    name: "ブロモクロロジフルオロメタン / ハロン1211 (Halon 1211)",
    geometry: "歪んだ四面体構造 (Cs対称)",
    signature: "Br(C-1)|C(Br-1,Cl-1,F-1,F-1)|Cl(C-1)|F(C-1)|F(C-1)",
    desc: "炭素に臭素・塩素・フッ素の3種類のハロゲンが同時に結びついた分子だ。液化ガスとして携帯用消火器などに使われたハロン消火剤の代表格であり、こちらもオゾン層保護のため厳しく規制されている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Br", x: 1.12, y: 1.12, z: 1.12 },
        { type: "Cl", x: -1.02, y: -1.02, z: 1.02 },
        { type: "F", x: -0.80, y: 0.80, z: -0.80 },
        { type: "F", x: 0.80, y: -0.80, z: -0.80 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
{
    id: "SiH3Cl",
    formula: "SiH3Cl",
    name: "モノクロロシラン (Monochlorosilane)",
    geometry: "歪んだ四面体構造 (C3v対称)",
    signature: "Cl(Si-1)|H(Si-1)|H(Si-1)|H(Si-1)|Si(Cl-1,H-1,H-1,H-1)",
    desc: "シランの水素1つが塩素に置き換わった無色の気体だ。水と激しく反応して塩化水素を発生させる性質があり、半導体製造におけるシリコン薄膜の低温成膜材料として利用される。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Cl", x: 1.17, y: 1.17, z: 1.17 },
        { type: "H", x: -0.85, y: -0.85, z: 0.85 },
        { type: "H", x: -0.85, y: 0.85, z: -0.85 },
        { type: "H", x: 0.85, y: -0.85, z: -0.85 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "SiH2Cl2",
    formula: "SiH2Cl2",
    name: "ジクロロシラン (Dichlorosilane)",
    geometry: "歪んだ四面体構造 (C2v対称)",
    signature: "Cl(Si-1)|Cl(Si-1)|H(Si-1)|H(Si-1)|Si(Cl-1,Cl-1,H-1,H-1)",
    desc: "シランの水素2つが塩素に置き換わった可燃性の気体だ。アンモニアと反応させて窒化ケイ素（Si3N4）の絶縁膜を形成するなど、最先端の半導体プロセスで広く使われている。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.00, y: 0.00, z: 0.00 },
        { type: "Cl", x: 1.17, y: 1.17, z: 1.17 },
        { type: "Cl", x: -1.17, y: -1.17, z: 1.17 },
        { type: "H", x: -0.85, y: 0.85, z: -0.85 },
        { type: "H", x: 0.85, y: -0.85, z: -0.85 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "SiHCl3",
    formula: "SiHCl3",
    name: "トリクロロシラン (Trichlorosilane)",
    geometry: "歪んだ四面体構造 (C3v対称)",
    signature: "Cl(Si-1)|Cl(Si-1)|Cl(Si-1)|H(Si-1)|Si(Cl-1,Cl-1,Cl-1,H-1)",
    desc: "クロロホルムの炭素をケイ素に置き換えた無色の揮発性液体だ。金属シリコンと塩化水素から合成され、超高純度な多結晶シリコン（半導体ウェハの原料）を精製するシーメンス法の主原料となる。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.00, y: 0.00, z: 0.00 },
        { type: "H", x: 0.85, y: 0.85, z: 0.85 },
        { type: "Cl", x: -1.17, y: -1.17, z: 1.17 },
        { type: "Cl", x: -1.17, y: 1.17, z: -1.17 },
        { type: "Cl", x: 1.17, y: -1.17, z: -1.17 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CH3CN",
    formula: "CH3CN",
    name: "アセトニトリル (Acetonitrile)",
    geometry: "直線＋四面体構造 (C3v対称)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,N-3)|H(C-1)|H(C-1)|H(C-1)|N(C-3)",
    desc: "メチル基とシアノ基（-CN）が結合した最もシンプルな有機ニトリルだ。高い極性を持ちながら水とも有機溶媒ともよく混ざるため、高速液体クロマトグラフィー（HPLC）などの分析溶媒として広く使われる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.73, y: 0.00, z: 0.00 },
        { type: "C", x: 0.73, y: 0.00, z: 0.00 },
        { type: "N", x: 1.89, y: 0.00, z: 0.00 },
        { type: "H", x: -1.09, y: 1.03, z: 0.00 },
        { type: "H", x: -1.09, y: -0.51, z: 0.89 },
        { type: "H", x: -1.09, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 3 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "CH3SH",
    formula: "CH4S",
    name: "メタンチオール (Methanethiol)",
    geometry: "四面体＋折れ線構造 (Cs対称)",
    signature: "C(H-1,H-1,H-1,S-1)|H(C-1)|H(C-1)|H(C-1)|H(S-1)|S(C-1,H-1)",
    desc: "メタノールの酸素を硫黄に置き換えた気体だ。腐ったキャベツのような強い特有臭を持ち、ガス漏れを検知するための付臭剤や、必須アミノ酸メチオニンの合成原料として利用される。",
    model3D: {
      atoms: [
        { type: "C", x: -0.91, y: 0.00, z: 0.00 },
        { type: "S", x: 0.91, y: 0.00, z: 0.00 },
        { type: "H", x: -1.27, y: 1.03, z: 0.00 },
        { type: "H", x: -1.27, y: -0.51, z: 0.89 },
        { type: "H", x: -1.27, y: -0.51, z: -0.89 },
        { type: "H", x: 1.06, y: 1.33, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "HCONH2",
    formula: "HCONH2",
    name: "ホルムアミド (Formamide)",
    geometry: "平面構造 (共鳴によるsp2様配置)",
    signature: "C(H-1,N-1,O-2)|H(C-1)|H(N-1)|H(N-1)|N(C-1,H-1,H-1)|O(C-2)",
    desc: "ギ酸から誘導される最も単純なアミド化合物だ。タンパク質を構成するペプチド結合の最小モデルであり、高い誘電率を持つためイオン性物質をよく溶かす溶媒として使われる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.60, y: 0.00, z: 0.00 },
        { type: "O", x: -1.21, y: 1.06, z: 0.00 },
        { type: "H", x: -1.15, y: -0.95, z: 0.00 },
        { type: "N", x: 0.75, y: 0.00, z: 0.00 },
        { type: "H", x: 1.25, y: 0.87, z: 0.00 },
        { type: "H", x: 1.25, y: -0.87, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 }
      ]
    }
  },
{
    id: "C2F4",
    formula: "C2F4",
    name: "テトラフルオロエチレン (Tetrafluoroethylene)",
    geometry: "平面構造 (D2h対称 / 結合角 約120度)",
    signature: "C(C-2,F-1,F-1)|C(C-2,F-1,F-1)|F(C-1)|F(C-1)|F(C-1)|F(C-1)",
    desc: "エチレンの水素すべてがフッ素に置き換わった無色の気体だ。重合させることで耐熱性・非粘着性に優れたフッ素樹脂（ポリテトラフルオロエチレン / テフロン）の原料となる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.66, y: 0.00, z: 0.00 },
        { type: "C", x: 0.66, y: 0.00, z: 0.00 },
        { type: "F", x: -1.32, y: 1.14, z: 0.00 },
        { type: "F", x: -1.32, y: -1.14, z: 0.00 },
        { type: "F", x: 1.32, y: 1.14, z: 0.00 },
        { type: "F", x: 1.32, y: -1.14, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "C2Cl4",
    formula: "C2Cl4",
    name: "テトラクロロエチレン (Tetrachloroethylene)",
    geometry: "平面構造 (D2h対称 / 結合角 約120度)",
    signature: "C(C-2,Cl-1,Cl-1)|C(C-2,Cl-1,Cl-1)|Cl(C-1)|Cl(C-1)|Cl(C-1)|Cl(C-1)",
    desc: "エチレンの水素すべてが塩素に置き換わった不燃性の無色液体だ。油汚れをよく溶かす性質があるため、ドライクリーニングの溶剤や金属部品の脱脂洗浄剤として広く利用されている。",
    model3D: {
      atoms: [
        { type: "C", x: -0.68, y: 0.00, z: 0.00 },
        { type: "C", x: 0.68, y: 0.00, z: 0.00 },
        { type: "Cl", x: -1.54, y: 1.49, z: 0.00 },
        { type: "Cl", x: -1.54, y: -1.49, z: 0.00 },
        { type: "Cl", x: 1.54, y: 1.49, z: 0.00 },
        { type: "Cl", x: 1.54, y: -1.49, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "C2H3Cl",
    formula: "C2H3Cl",
    name: "塩化ビニル / クロロエチレン (Vinyl Chloride)",
    geometry: "平面構造 (Cs対称 / 結合角 約120度)",
    signature: "C(C-2,Cl-1,H-1)|C(C-2,H-1,H-1)|Cl(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "エチレンの水素1つが塩素に置き換わった無色の気体だ。重合させることで水道管や建材、電線被覆などに欠かせないポリ塩化ビニル（PVC / 塩ビ樹脂）を製造するための重要なモノマーとなる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.67, y: 0.00, z: 0.00 },
        { type: "C", x: 0.67, y: 0.00, z: 0.00 },
        { type: "Cl", x: -1.54, y: 1.50, z: 0.00 },
        { type: "H", x: -1.22, y: -0.94, z: 0.00 },
        { type: "H", x: 1.22, y: 0.94, z: 0.00 },
        { type: "H", x: 1.22, y: -0.94, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 }
      ]
    }
  },




  {
    id: "PCL3",
    formula: "PCl3",
    name: "三塩化リン (Phosphorus Trichloride)",
    geometry: "三角錐形 (結合角 100.3度)",
    signature: "Cl(P-1)|Cl(P-1)|Cl(P-1)|P(Cl-1,Cl-1,Cl-1)",
    desc: "除草剤、難燃剤、可塑剤など多様なリン化合物を生み出す化学工業の要だ。頂点に非共有電子対を持つ三角錐構造をしており、水と出会うと激しく反応して亜リン酸と塩化水素へ分解する。",
    model3D: {
      atoms: [
        { type: "P", x: 0.00, y: -0.35, z: 0.00 },
        { type: "Cl", x: 1.62, y: 0.30, z: 0.00 },
        { type: "Cl", x: -0.81, y: 0.30, z: 1.40 },
        { type: "Cl", x: -0.81, y: 0.30, z: -1.40 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "CH3OH",
    formula: "CH4O",
    name: "メタノール (Methanol)",
    geometry: "四面体メチル基 ＋ ヒドロキシ基(-OH)",
    signature: "C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "ホルムアルデヒドや酢酸の原料であり、次世代のクリーン燃料や燃料電池の水素キャリアとしても期待されている。木材の乾留から得られた歴史から「木精」とも呼ばれ、エタノールと異なり強い視覚毒性を有する。",
    model3D: {
      atoms: [
        { type: "C", x: -0.71, y: 0.05, z: 0.00 },
        { type: "O", x: 0.68, y: -0.22, z: 0.00 },
        { type: "H", x: -1.12, y: -0.96, z: 0.00 },
        { type: "H", x: -1.04, y: 0.58, z: 0.89 },
        { type: "H", x: -1.04, y: 0.58, z: -0.89 },
        { type: "H", x: 1.14, y: 0.63, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "HCOOH",
    formula: "HCOOH",
    name: "ギ酸 (Formic Acid)",
    geometry: "平面カルボキシ基 (-COOH)",
    signature: "C(H-1,O-1,O-2)|H(C-1)|H(O-1)|O(C-1,H-1)|O(C-2)",
    desc: "皮革のなめしや繊維の染色、さらには次世代の水素貯蔵媒体として研究される最小のカルボン酸だ。名前の由来はアリの毒腺から最初に単離されたことにあり、ハチやイラクサの防衛物質としても使われている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.08, z: 0.00 },
        { type: "O", x: -1.08, y: -0.46, z: 0.00 },
        { type: "O", x: 1.12, y: -0.62, z: 0.00 },
        { type: "H", x: 0.08, y: 1.17, z: 0.00 },
        { type: "H", x: 1.88, y: -0.02, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CH3COOH",
    formula: "CH3COOH",
    name: "酢酸 (Acetic Acid)",
    geometry: "四面体メチル基 ＋ 平面カルボキシ基",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)|O(C-2)",
    desc: "食酢の酸味の本体であり、繊維やペットボトル原料など工業的にも不可欠なカルボン酸だ。純度100%に近いものは16.7度で氷のように結晶化するため、古来より「氷酢酸」と呼ばれて区別されてきた。",
    model3D: {
      atoms: [
        { type: "C", x: -1.18, y: 0.12, z: 0.00 },
        { type: "C", x: 0.28, y: -0.15, z: 0.00 },
        { type: "O", x: 0.78, y: -1.26, z: 0.00 },
        { type: "O", x: 1.05, y: 0.96, z: 0.00 },
        { type: "H", x: -1.75, y: -0.81, z: 0.00 },
        { type: "H", x: -1.45, y: 0.70, z: 0.89 },
        { type: "H", x: -1.45, y: 0.70, z: -0.89 },
        { type: "H", x: 1.98, y: 0.68, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 1, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "CH3COCH3",
    formula: "C3H6O",
    name: "アセトン (Acetone)",
    geometry: "平面ケトン骨格 (C-CO-C)",
    signature: "C(C-1,C-1,O-2)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-2)",
    desc: "実験器具の洗浄から除光液、樹脂製造まで幅広く活躍する万能有機溶媒だ。中央のC=O基の強い極性と両端のメチル基の親油性により、水とも油とも自在に混ざり合う稀有な溶解力を持つ。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: -0.15, z: 0.00 },
        { type: "O", x: 0.00, y: -1.37, z: 0.00 },
        { type: "C", x: -1.28, y: 0.64, z: 0.00 },
        { type: "C", x: 1.28, y: 0.64, z: 0.00 },
        { type: "H", x: -2.15, y: -0.02, z: 0.00 },
        { type: "H", x: -1.32, y: 1.28, z: 0.89 },
        { type: "H", x: -1.32, y: 1.28, z: -0.89 },
        { type: "H", x: 2.15, y: -0.02, z: 0.00 },
        { type: "H", x: 1.32, y: 1.28, z: 0.89 },
        { type: "H", x: 1.32, y: 1.28, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 }, { from: 2, to: 5, order: 1 }, { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 }, { from: 3, to: 8, order: 1 }, { from: 3, to: 9, order: 1 }
      ]
    }
  },
    {
    id: "CH3NH2",
    formula: "CH5N",
    name: "メチルアミン (Methylamine)",
    geometry: "四面体メチル基 ＋ 三角錐アミノ基",
    signature: "C(H-1,H-1,H-1,N-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|N(C-1,H-1,H-1)",
    desc: "医薬品や農薬、界面活性剤の合成に欠かせない最も単純な第一級アミンだ。電子供与性のメチル基が窒素の非共有電子対を押し出すため、アンモニアよりもさらに強い塩基性を発揮する。",
    model3D: {
      atoms: [
        { type: "C", x: -0.72, y: 0.05, z: 0.00 },
        { type: "N", x: 0.72, y: -0.15, z: 0.00 },
        { type: "H", x: -1.15, y: -0.95, z: 0.00 },
        { type: "H", x: -1.05, y: 0.58, z: 0.89 },
        { type: "H", x: -1.05, y: 0.58, z: -0.89 },
        { type: "H", x: 1.15, y: 0.35, z: 0.82 },
        { type: "H", x: 1.15, y: 0.35, z: -0.82 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }, { from: 0, to: 3, order: 1 }, { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 }, { from: 1, to: 6, order: 1 }
      ]
    }
  },
{
    id: "CH3CHO",
    formula: "C2H4O",
    name: "アセトアルデヒド (Acetaldehyde)",
    geometry: "四面体＋平面三角形構造 (Cs対称)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-2)",
    desc: "エタノールが体内で酸化されて生じる代表的なアルデヒドだ。リンゴなどの果実にも含まれるが、二日酔いの原因物質としても知られる。酢酸やプラスチック原料の合成中間体として工業的にも重要だ。",
    model3D: {
      atoms: [
        { type: "C", x: -0.76, y: -0.20, z: 0.00 },
        { type: "C", x: 0.74, y: -0.20, z: 0.00 },
        { type: "O", x: 1.41, y: 0.82, z: 0.00 },
        { type: "H", x: 1.24, y: -1.18, z: 0.00 },
        { type: "H", x: -1.13, y: 0.83, z: 0.00 },
        { type: "H", x: -1.13, y: -0.71, z: 0.89 },
        { type: "H", x: -1.13, y: -0.71, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 1, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "C2H4O_OXIRANE",
    formula: "C2H4O",
    name: "エチレンオキシド / オキシラン (Ethylene Oxide)",
    geometry: "三員環構造 (環ひずみ内在 / C2v対称)",
    signature: "C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,C-1)",
    desc: "アセトアルデヒドの構造異性体で、炭素2つと酸素1つが三員環を作る最も小さな環状エーテルだ。大きな角度ひずみを持つため開環反応を起こしやすく、界面活性剤やエチレングリコールの原料、医療器具の滅菌ガスとして利用される。",
    model3D: {
      atoms: [
        { type: "C", x: -0.73, y: -0.42, z: 0.00 },
        { type: "C", x: 0.73, y: -0.42, z: 0.00 },
        { type: "O", x: 0.00, y: 0.82, z: 0.00 },
        { type: "H", x: -1.27, y: -0.62, z: 0.92 },
        { type: "H", x: -1.27, y: -0.62, z: -0.92 },
        { type: "H", x: 1.27, y: -0.62, z: 0.92 },
        { type: "H", x: 1.27, y: -0.62, z: -0.92 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "CH3CCH",
    formula: "C3H4",
    name: "プロピン / メチルアセチレン (Propyne)",
    geometry: "直線＋四面体構造 (C3v対称)",
    signature: "C(C-1,C-3)|C(C-1,H-1,H-1,H-1)|C(C-3,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "アセチレンの水素1つをメチル基に置き換えたアルキンだ。炭素間の三重結合と単結合が一直線に並ぶ骨格を持ち、溶接用の燃料ガスや有機合成のビルディングブロックとして用いられる。",
    model3D: {
      atoms: [
        { type: "C", x: -1.33, y: 0.00, z: 0.00 },
        { type: "C", x: 0.13, y: 0.00, z: 0.00 },
        { type: "C", x: 1.33, y: 0.00, z: 0.00 },
        { type: "H", x: 2.39, y: 0.00, z: 0.00 },
        { type: "H", x: -1.70, y: 1.03, z: 0.00 },
        { type: "H", x: -1.70, y: -0.51, z: 0.89 },
        { type: "H", x: -1.70, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 3 },
        { from: 2, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "CH2CCH2",
    formula: "C3H4",
    name: "プロパジエン / アレン (Allene)",
    geometry: "直交二重結合構造 (D2d対称)",
    signature: "C(C-2,C-2)|C(C-2,H-1,H-1)|C(C-2,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "プロピンの構造異性体で、中央の炭素が両側と連続して二重結合（C=C=C）を作る珍しい分子だ。中央炭素のπ結合が互いに直交するため、両端のCH2面が90度ねじれた立体構造をとる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "C", x: -1.31, y: 0.00, z: 0.00 },
        { type: "C", x: 1.31, y: 0.00, z: 0.00 },
        { type: "H", x: -1.87, y: 0.93, z: 0.00 },
        { type: "H", x: -1.87, y: -0.93, z: 0.00 },
        { type: "H", x: 1.87, y: 0.00, z: 0.93 },
        { type: "H", x: 1.87, y: 0.00, z: -0.93 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 2 },
        { from: 1, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
{
    id: "C3H3N",
    formula: "C3H3N",
    name: "アクリロニトリル (Acrylonitrile)",
    geometry: "平面構造 (ビニル基＋シアノ基 / Cs対称)",
    signature: "C(C-1,C-2,H-1)|C(C-1,N-3)|C(C-2,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|N(C-3)",
    desc: "炭素間の二重結合（C=C）とシアノ基（-C#N）が共役した平面分子だ。アクリル繊維やABS樹脂、耐油性に優れたニトリルゴム（NBR）を製造するための重要な工業モノマーとして大量生産されている。",
    model3D: {
      atoms: [
        { type: "C", x: -1.60, y: -0.45, z: 0.00 },
        { type: "C", x: -0.40, y: 0.15, z: 0.00 },
        { type: "C", x: 0.85, y: -0.55, z: 0.00 },
        { type: "N", x: 1.86, y: -1.11, z: 0.00 },
        { type: "H", x: -2.51, y: 0.13, z: 0.00 },
        { type: "H", x: -1.67, y: -1.53, z: 0.00 },
        { type: "H", x: -0.34, y: 1.23, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 3 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "C3H4_CYCLOPROPENE",
    formula: "C3H4",
    name: "シクロプロペン (Cyclopropene)",
    geometry: "不飽和三員環構造 (極大の環ひずみ内在 / C2v対称)",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "プロピンやアレンの構造異性体で、三員環の中に二重結合を押し込んだ最小のシクロアルケンだ。極めて大きな角度ひずみを抱えるため常温では重合しやすいが、その高い反応性を活かした生体直交化学などで注目されている。",
    model3D: {
      atoms: [
        { type: "C", x: -0.65, y: -0.45, z: 0.00 },
        { type: "C", x: 0.65, y: -0.45, z: 0.00 },
        { type: "C", x: 0.00, y: 0.91, z: 0.00 },
        { type: "H", x: -1.53, y: -1.07, z: 0.00 },
        { type: "H", x: 1.53, y: -1.07, z: 0.00 },
        { type: "H", x: 0.00, y: 1.48, z: 0.91 },
        { type: "H", x: 0.00, y: 1.48, z: -0.91 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 0, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "C2H4O_VINYL_ALCOHOL",
    formula: "C2H4O",
    name: "ビニルアルコール / エテノール (Vinyl Alcohol)",
    geometry: "平面構造 (エノール型 / Cs対称)",
    signature: "C(C-2,H-1,H-1)|C(C-2,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "アセトアルデヒドの互変異性体（エノール型）だ。二重結合の炭素にヒドロキシ基が直接ついた構造は不安定なため、通常の条件下では速やかにアセトアルデヒドへ変化する。星間空間でも存在が観測されている。",
    model3D: {
      atoms: [
        { type: "C", x: -1.18, y: -0.35, z: 0.00 },
        { type: "C", x: 0.02, y: 0.25, z: 0.00 },
        { type: "O", x: 1.18, y: -0.46, z: 0.00 },
        { type: "H", x: -2.09, y: 0.23, z: 0.00 },
        { type: "H", x: -1.25, y: -1.43, z: 0.00 },
        { type: "H", x: 0.08, y: 1.33, z: 0.00 },
        { type: "H", x: 1.92, y: 0.15, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
      { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "CS2",
    formula: "CS2",
    name: "二硫化炭素 (Carbon Disulfide)",
    geometry: "直線形二重結合構造 (結合角 180.0度)",
    signature: "C(S-2,S-2)|S(C-2)|S(C-2)",
    desc: "レーヨン繊維やセロファンの製造、さらに光学ガラスの屈折率測定用液体として重宝される無極性溶媒だ。硫黄やリン、ヨウ素といった単体元素を驚くほどよく溶かす特殊な溶解特性を備えている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "S", x: -1.55, y: 0.00, z: 0.00 },
        { type: "S", x: 1.55, y: 0.00, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 2 }
      ]
    }
  },
  {
    id: "C2H5F",
    formula: "C2H5F",
    name: "フルオロエタン (Fluoroethane)",
    geometry: "ねじれ形四面体鎖 (C-F強極性結合)",
    signature: "C(C-1,F-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|F(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "オゾン層を破壊しない冷媒や発泡剤として開発されたフッ化アルキルだ。水素とほぼ同じ大きさのフッ素が1つ置換するだけで、代謝分解されにくくなり創薬化学でも重要な設計手法となっている。",
    model3D: {
      atoms: [
        { type: "C", x: -0.95, y: 0.22, z: 0.00 },
        { type: "C", x: 0.48, y: -0.25, z: 0.00 },
        { type: "F", x: 1.32, y: 0.82, z: 0.00 },
        { type: "H", x: -1.62, y: -0.64, z: 0.00 },
        { type: "H", x: -1.15, y: 0.82, z: 0.89 },
        { type: "H", x: -1.15, y: 0.82, z: -0.89 },
        { type: "H", x: 0.65, y: -0.86, z: 0.89 },
        { type: "H", x: 0.65, y: -0.86, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }, { from: 0, to: 4, order: 1 }, { from: 0, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 }, { from: 1, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "C2H5BR",
    formula: "C2H5Br",
    name: "ブロモエタン (Bromoethane)",
    geometry: "ねじれ形四面体鎖 (N殻臭素置換体)",
    signature: "Br(C-1)|C(Br-1,C-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "有機合成において分子骨格へエチル基(-C2H5)を自在に導入するための定番試薬だ。臭素は脱離能に優れているため反応の足がかりとして優秀で、医薬品や香料の合成経路で頻繁に活躍する。",
    model3D: {
      atoms: [
        { type: "C", x: -1.15, y: 0.25, z: 0.00 },
        { type: "C", x: 0.28, y: -0.22, z: 0.00 },
        { type: "Br", x: 1.52, y: 1.25, z: 0.00 },
        { type: "H", x: -1.82, y: -0.61, z: 0.00 },
        { type: "H", x: -1.35, y: 0.85, z: 0.89 },
        { type: "H", x: -1.35, y: 0.85, z: -0.89 },
        { type: "H", x: 0.45, y: -0.83, z: 0.89 },
        { type: "H", x: 0.45, y: -0.83, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }, { from: 0, to: 4, order: 1 }, { from: 0, to: 5, order: 1 },
    { from: 1, to: 6, order: 1 }, { from: 1, to: 7, order: 1 }
      ]
    }
  },
 
{
    id: "C4H7NO4",
    formula: "C4H7NO4",
    name: "アスパラギン酸 (Aspartic Acid)",
    geometry: "主鎖アミノ酸骨格 + カルボキシメチル側鎖",
   signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,N-1)|C(C-1,O-1,O-2)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|H(O-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-2)|O(C-2)",
    desc: "側鎖にカルボキシ基(-COOH)を持つ酸性アミノ酸だ。生体内の窒素代謝やクエン酸回路とも深く関わり、タンパク質中でも電荷や水素結合のネットワークを作る。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "C", x: -1.25, y: 0.85, z: 0.00 },
        { type: "C", x: 1.25, y: 0.85, z: 0.00 },
        { type: "N", x: 0.00, y: -1.40, z: 0.00 },
        { type: "H", x: 0.00, y: 0.45, z: 1.00 },
        { type: "C", x: -2.50, y: 0.00, z: 0.00 },
        { type: "H", x: -1.25, y: 1.50, z: 0.88 },
        { type: "H", x: -1.25, y: 1.50, z: -0.88 },
        { type: "O", x: -3.60, y: 0.65, z: 0.00 },
        { type: "O", x: -2.50, y: -1.30, z: 0.00 },
        { type: "H", x: -4.35, y: 0.12, z: 0.00 },
        { type: "O", x: 2.35, y: 0.25, z: 0.00 },
        { type: "O", x: 1.25, y: 2.15, z: 0.00 },
        { type: "H", x: 1.25, y: 2.65, z: 0.82 },
        { type: "H", x: 0.85, y: -1.85, z: 0.40 },
        { type: "H", x: -0.85, y: -1.85, z: -0.40 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 5, to: 8, order: 1 },
        { from: 5, to: 9, order: 2 },
        { from: 8, to: 10, order: 1 },
        { from: 2, to: 11, order: 2 },
        { from: 2, to: 12, order: 1 },
        { from: 12, to: 13, order: 1 },
        { from: 3, to: 14, order: 1 },
        { from: 3, to: 15, order: 1 }
      ]
    }
  },

{
    id: "C5H9NO4",
    formula: "C5H9NO4",
    name: "グルタミン酸 (Glutamic Acid)",
    geometry: "主鎖アミノ酸骨格 + カルボキシエチル側鎖",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,N-1)|C(C-1,O-1,O-2)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|H(O-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-2)|O(C-2)",
    desc: "側鎖にカルボキシ基(-COOH)を持つ酸性アミノ酸だ。うまみ成分として知られ、脳内の主要な興奮性神経伝達物質や代謝の要としても働く。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "C", x: 1.25, y: 0.85, z: 0.00 },
        { type: "C", x: -1.25, y: 0.85, z: 0.00 },
        { type: "N", x: 0.00, y: -1.40, z: 0.00 },
        { type: "H", x: 0.00, y: 0.45, z: 1.00 },
        { type: "O", x: 2.35, y: 0.25, z: 0.00 },
        { type: "O", x: 1.25, y: 2.15, z: 0.00 },
        { type: "C", x: -2.50, y: 0.00, z: 0.00 },
        { type: "H", x: -1.25, y: 1.50, z: 0.88 },
        { type: "H", x: -1.25, y: 1.50, z: -0.88 },
        { type: "H", x: 0.85, y: -1.85, z: 0.40 },
        { type: "H", x: -0.85, y: -1.85, z: -0.40 },
        { type: "H", x: 1.25, y: 2.65, z: 0.82 },
        { type: "C", x: -3.75, y: 0.85, z: 0.00 },
        { type: "H", x: -2.50, y: -0.65, z: 0.88 },
        { type: "H", x: -2.50, y: -0.65, z: -0.88 },
        { type: "O", x: -4.85, y: 0.25, z: 0.00 },
        { type: "O", x: -3.75, y: 2.15, z: 0.00 },
        { type: "H", x: -3.75, y: 2.65, z: 0.82 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 2 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 7, to: 13, order: 1 },
        { from: 7, to: 14, order: 1 },
        { from: 7, to: 15, order: 1 },
        { from: 13, to: 16, order: 2 },
        { from: 13, to: 17, order: 1 },
        { from: 17, to: 18, order: 1 }
      ]
    }
  },

{
    id: "C6H14N2O2",
    formula: "C6H14N2O2",
    name: "リシン (Lysine)",
    geometry: "主鎖アミノ酸骨格 + 4-アミノブチル側鎖",
   signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,N-1)|C(C-1,H-1,H-1,N-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(N-1)|H(N-1)|H(O-1)|N(C-1,H-1,H-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "側鎖末端にアミノ基(-NH2)を持つ塩基性アミノ酸だ。正電荷を帯びやすく、タンパク質中で酸性残基やDNAなどとの相互作用にも関わる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "C", x: 1.25, y: 0.85, z: 0.00 },
        { type: "C", x: -1.25, y: 0.85, z: 0.00 },
        { type: "N", x: 0.00, y: -1.40, z: 0.00 },
        { type: "H", x: 0.00, y: 0.45, z: 1.00 },
        { type: "O", x: 2.35, y: 0.25, z: 0.00 },
        { type: "O", x: 1.25, y: 2.15, z: 0.00 },
        { type: "C", x: -2.50, y: 0.00, z: 0.00 },
        { type: "H", x: -1.25, y: 1.50, z: 0.88 },
        { type: "H", x: -1.25, y: 1.50, z: -0.88 },
        { type: "H", x: 0.85, y: -1.85, z: 0.40 },
        { type: "H", x: -0.85, y: -1.85, z: -0.40 },
        { type: "H", x: 1.25, y: 2.65, z: 0.82 },
        { type: "C", x: -3.75, y: 0.85, z: 0.00 },
        { type: "H", x: -2.50, y: -0.65, z: 0.88 },
        { type: "H", x: -2.50, y: -0.65, z: -0.88 },
        { type: "C", x: -5.00, y: 0.00, z: 0.00 },
        { type: "H", x: -3.75, y: 1.50, z: 0.88 },
        { type: "H", x: -3.75, y: 1.50, z: -0.88 },
        { type: "N", x: -6.25, y: 0.85, z: 0.00 },
        { type: "H", x: -5.00, y: -0.65, z: 0.88 },
        { type: "H", x: -5.00, y: -0.65, z: -0.88 },
        { type: "H", x: -7.05, y: 0.35, z: 0.40 },
        { type: "H", x: -6.25, y: 1.75, z: -0.40 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 2 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 7, to: 13, order: 1 },
        { from: 7, to: 14, order: 1 },
        { from: 7, to: 15, order: 1 },
        { from: 13, to: 16, order: 1 },
        { from: 13, to: 17, order: 1 },
        { from: 13, to: 18, order: 1 },
        { from: 16, to: 19, order: 1 },
        { from: 16, to: 20, order: 1 },
        { from: 16, to: 21, order: 1 },
        { from: 19, to: 22, order: 1 },
        { from: 19, to: 23, order: 1 }
      ]
    }
  },

{
    id: "C3H4O3",
    formula: "C3H4O3",
    name: "ピルビン酸 (Pyruvic Acid)",
    geometry: "α-ケト酸骨格（メチル基 + カルボニル基 + カルボキシ基）",
    signature: "C(C-1,C-1,O-2)|C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)|O(C-2)|O(C-2)",
    desc: "解糖系とクエン酸回路をつなぐ代謝の要となるα-ケト酸だ。エネルギー代謝の中継点として働き、アミノ酸や乳酸などの生合成にも関わる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "C", x: -1.30, y: 0.70, z: 0.00 },
        { type: "C", x: 1.30, y: 0.70, z: 0.00 },
        { type: "O", x: 0.00, y: -1.30, z: 0.00 },
        { type: "O", x: 2.38, y: 0.10, z: 0.00 },
        { type: "O", x: 1.30, y: 2.02, z: 0.00 },
        { type: "H", x: -1.30, y: 1.78, z: 0.00 },
        { type: "H", x: -1.85, y: 0.35, z: 0.88 },
        { type: "H", x: -1.85, y: 0.35, z: -0.88 },
        { type: "H", x: 2.18, y: 2.42, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 2 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 4, order: 2 },
        { from: 2, to: 5, order: 1 },
        { from: 5, to: 9, order: 1 }
      ]
    }
  },


{
    id: "C5H10N2O3",
    formula: "C5H10N2O3",
    name: "グルタミン (Glutamine)",
    geometry: "主鎖アミノ酸骨格 + カルバモイルエチル側鎖",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,N-1)|C(C-1,N-1,O-2)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(N-1)|H(N-1)|H(O-1)|N(C-1,H-1,H-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-2)|O(C-2)",
    desc: "側鎖にアミド基(-CONH2)を持つ中性アミノ酸だ。グルタミン酸と深く結びつき、生体内の窒素輸送や代謝ネットワークで重要な役割を担う。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "C", x: 1.25, y: 0.85, z: 0.00 },
        { type: "C", x: -1.25, y: 0.85, z: 0.00 },
        { type: "N", x: 0.00, y: -1.40, z: 0.00 },
        { type: "H", x: 0.00, y: 0.45, z: 1.00 },
        { type: "O", x: 2.35, y: 0.25, z: 0.00 },
        { type: "O", x: 1.25, y: 2.15, z: 0.00 },
        { type: "C", x: -2.50, y: 0.00, z: 0.00 },
        { type: "H", x: -1.25, y: 1.50, z: 0.88 },
        { type: "H", x: -1.25, y: 1.50, z: -0.88 },
        { type: "H", x: 0.85, y: -1.85, z: 0.40 },
        { type: "H", x: -0.85, y: -1.85, z: -0.40 },
        { type: "H", x: 1.25, y: 2.65, z: 0.82 },
        { type: "C", x: -3.75, y: 0.85, z: 0.00 },
        { type: "H", x: -2.50, y: -0.65, z: 0.88 },
        { type: "H", x: -2.50, y: -0.65, z: -0.88 },
        { type: "O", x: -4.85, y: 0.25, z: 0.00 },
        { type: "N", x: -3.75, y: 2.15, z: 0.00 },
        { type: "H", x: -4.60, y: 2.60, z: 0.40 },
        { type: "H", x: -2.90, y: 2.60, z: -0.40 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 2 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 7, to: 13, order: 1 },
        { from: 7, to: 14, order: 1 },
        { from: 7, to: 15, order: 1 },
        { from: 13, to: 16, order: 2 },
        { from: 13, to: 17, order: 1 },
        { from: 17, to: 18, order: 1 },
        { from: 17, to: 19, order: 1 }
      ]
    }
  },


{
    id: "C4H8N2O3",
    formula: "C4H8N2O3",
    name: "アスパラギン (Asparagine)",
    geometry: "主鎖アミノ酸骨格 + カルバモイルメチル側鎖",
   signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,N-1)|C(C-1,N-1,O-2)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(N-1)|H(N-1)|H(O-1)|N(C-1,H-1,H-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-2)|O(C-2)",
    desc: "側鎖にアミド基(-CONH2)を持つ中性アミノ酸だ。アスパラギン酸と深く関わり、タンパク質中の糖鎖結合サイトや窒素代謝にも顔を出す。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "C", x: 1.25, y: 0.85, z: 0.00 },
        { type: "C", x: -1.25, y: 0.85, z: 0.00 },
        { type: "N", x: 0.00, y: -1.40, z: 0.00 },
        { type: "H", x: 0.00, y: 0.45, z: 1.00 },
        { type: "O", x: 2.35, y: 0.25, z: 0.00 },
        { type: "O", x: 1.25, y: 2.15, z: 0.00 },
        { type: "C", x: -2.50, y: 0.00, z: 0.00 },
        { type: "H", x: -1.25, y: 1.50, z: 0.88 },
        { type: "H", x: -1.25, y: 1.50, z: -0.88 },
        { type: "H", x: 0.85, y: -1.85, z: 0.40 },
        { type: "H", x: -0.85, y: -1.85, z: -0.40 },
        { type: "H", x: 1.25, y: 2.65, z: 0.82 },
        { type: "O", x: -3.60, y: -0.60, z: 0.00 },
        { type: "N", x: -2.50, y: 1.30, z: 0.00 },
        { type: "H", x: -3.35, y: 1.75, z: 0.40 },
        { type: "H", x: -1.65, y: 1.75, z: -0.40 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 2 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 7, to: 13, order: 2 },
        { from: 7, to: 14, order: 1 },
        { from: 14, to: 15, order: 1 },
        { from: 14, to: 16, order: 1 }
      ]
    }
  },


{
    id: "C4H9NO3",
    formula: "C4H9NO3",
    name: "トレオニン (Threonine)",
    geometry: "主鎖アミノ酸骨格 + 1-ヒドロキシエチル側鎖",
    signature: "C(C-1,C-1,H-1,N-1)|C(C-1,C-1,H-1,O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|H(O-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "側鎖にヒドロキシ基(-OH)とメチル基を持つ必須アミノ酸だ。セリンと並ぶ代表的なリン酸化サイトであり、タンパク質の立体構造や免疫関連タンパク質の機能にも関わる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "N", x: 0.00, y: -1.42, z: 0.00 },
        { type: "C", x: 1.32, y: 0.72, z: 0.00 },
        { type: "C", x: -1.32, y: 0.72, z: 0.00 },
        { type: "H", x: 0.00, y: 0.42, z: 1.01 },
        { type: "H", x: 0.88, y: -1.90, z: 0.00 },
        { type: "H", x: -0.84, y: -1.94, z: 0.00 },
        { type: "O", x: 2.38, y: 0.12, z: 0.00 },
        { type: "O", x: 1.24, y: 2.06, z: 0.00 },
        { type: "O", x: -1.32, y: 2.12, z: 0.00 },
        { type: "C", x: -2.56, y: 0.12, z: 0.00 },
        { type: "H", x: -1.32, y: 0.42, z: -1.04 },
        { type: "H", x: 2.08, y: 2.51, z: 0.00 },
        { type: "H", x: -2.22, y: 2.51, z: 0.00 },
        { type: "H", x: -3.45, y: 0.74, z: 0.00 },
        { type: "H", x: -2.58, y: -0.51, z: 0.89 },
        { type: "H", x: -2.58, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 2 },
        { from: 2, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 8, to: 12, order: 1 },
        { from: 9, to: 13, order: 1 },
        { from: 10, to: 14, order: 1 },
        { from: 10, to: 15, order: 1 },
        { from: 10, to: 16, order: 1 }
      ]
    }
  },

{
    id: "C4H9NO2",
    formula: "C4H9NO2",
    name: "GABA / γ-アミノ酪酸 (GABA)",
    geometry: "柔軟な直鎖γ-アミノ酸骨格 (アミノ基 + 酪酸鎖)",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,H-1,H-1,N-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|H(O-1)|N(C-1,H-1,H-1)|O(C-1,H-1)|O(C-2)",
    desc: "中枢神経系で働く代表的な抑制性神経伝達物質だ。グルタミン酸から作られ、神経の過剰な興奮を抑えてリラックスや睡眠調節などに関わり、食品成分としても親しまれている。",
    model3D: {
      atoms: [
        { type: "N", x: -2.45, y: 0.25, z: 0.00 },
        { type: "C", x: -1.25, y: -0.55, z: 0.00 },
        { type: "C", x: 0.00, y: 0.25, z: 0.00 },
        { type: "C", x: 1.25, y: -0.55, z: 0.00 },
        { type: "C", x: 2.50, y: 0.25, z: 0.00 },
        { type: "O", x: 2.50, y: 1.48, z: 0.00 },
        { type: "O", x: 3.60, y: -0.45, z: 0.00 },
        { type: "H", x: -3.28, y: -0.32, z: 0.00 },
        { type: "H", x: -2.45, y: 0.85, z: 0.82 },
        { type: "H", x: -1.25, y: -1.18, z: 0.89 },
        { type: "H", x: -1.25, y: -1.18, z: -0.89 },
        { type: "H", x: 0.00, y: 0.88, z: 0.89 },
        { type: "H", x: 0.00, y: 0.88, z: -0.89 },
        { type: "H", x: 1.25, y: -1.18, z: 0.89 },
        { type: "H", x: 1.25, y: -1.18, z: -0.89 },
        { type: "H", x: 4.35, y: 0.15, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 4, to: 6, order: 1 },
        { from: 0, to: 7, order: 1 },
        { from: 0, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
        { from: 2, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 },
        { from: 3, to: 14, order: 1 },
        { from: 6, to: 15, order: 1 }
      ]
    }
  },

{
    id: "C4H4O4",
    formula: "C4H4O4",
    name: "フマル酸 (Fumaric Acid)",
    geometry: "トランス不飽和ジカルボン酸骨格 (C=C二重結合)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,O-1,O-2)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-2)|O(C-2)",
    desc: "クエン酸回路(TCAサイクル)や尿素回路の中間体として働く不飽和ジカルボン酸だ。コハク酸の酸化で生じ、さらにリンゴ酸へと変換されるエネルギー代謝の要の一つであり、酸味料などにも利用される。",
    model3D: {
      atoms: [
        { type: "C", x: -1.85, y: 0.25, z: 0.00 },
        { type: "C", x: -0.67, y: -0.45, z: 0.00 },
        { type: "C", x: 0.67, y: 0.45, z: 0.00 },
        { type: "C", x: 1.85, y: -0.25, z: 0.00 },
        { type: "O", x: -1.85, y: 1.48, z: 0.00 },
        { type: "O", x: -2.98, y: -0.45, z: 0.00 },
        { type: "H", x: -0.67, y: -1.53, z: 0.00 },
        { type: "H", x: 0.67, y: 1.53, z: 0.00 },
        { type: "O", x: 1.85, y: -1.48, z: 0.00 },
        { type: "O", x: 2.98, y: 0.45, z: 0.00 },
        { type: "H", x: -3.72, y: 0.18, z: 0.00 },
        { type: "H", x: 3.72, y: -0.18, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 4, order: 2 },
        { from: 0, to: 5, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 3, to: 8, order: 2 },
        { from: 3, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 },
        { from: 9, to: 11, order: 1 }
      ]
    }
  },


{
    id: "C3H8",
    formula: "C3H8",
    name: "プロパン (Propane)",
    geometry: "鎖式飽和炭化水素 (sp3ジグザグ構造)",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "炭素原子3個が単結合で連なった直鎖アルカンだ。常温常圧では無色の気体であり、加圧して液化しやすい性質からLPガス（プロパンガス）の主成分として広く利用される。",
    model3D: {
      atoms: [
        { type: "C", x: -1.26, y: -0.44, z: 0.00 },
        { type: "C", x: 0.00, y: 0.45, z: 0.00 },
        { type: "C", x: 1.26, y: -0.44, z: 0.00 },
        { type: "H", x: -2.15, y: 0.19, z: 0.00 },
        { type: "H", x: -1.26, y: -1.07, z: 0.89 },
        { type: "H", x: -1.26, y: -1.07, z: -0.89 },
        { type: "H", x: 0.00, y: 1.08, z: 0.89 },
        { type: "H", x: 0.00, y: 1.08, z: -0.89 },
        { type: "H", x: 2.15, y: 0.19, z: 0.00 },
        { type: "H", x: 1.26, y: -1.07, z: 0.89 },
        { type: "H", x: 1.26, y: -1.07, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 }
      ]
    }
  },
  {
    id: "C6H14",
    formula: "C6H14",
    name: "ヘキサン (Hexane)",
    geometry: "直鎖飽和炭化水素 (オールトランス・ジグザグ構造)",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "炭素原子6個が直鎖状に連なったアルカンだ。極性が極めて低い無色の揮発性液体で、油脂の抽出や有機合成における代表的な無極性溶媒として用いられる。",
    model3D: {
      atoms: [
        { type: "C", x: -3.15, y: -0.45, z: 0.00 },
        { type: "C", x: -1.89, y: 0.45, z: 0.00 },
        { type: "C", x: -0.63, y: -0.45, z: 0.00 },
        { type: "C", x: 0.63, y: 0.45, z: 0.00 },
        { type: "C", x: 1.89, y: -0.45, z: 0.00 },
        { type: "C", x: 3.15, y: 0.45, z: 0.00 },
        { type: "H", x: -4.04, y: 0.18, z: 0.00 },
        { type: "H", x: -3.15, y: -1.08, z: 0.89 },
        { type: "H", x: -3.15, y: -1.08, z: -0.89 },
        { type: "H", x: -1.89, y: 1.08, z: 0.89 },
        { type: "H", x: -1.89, y: 1.08, z: -0.89 },
        { type: "H", x: -0.63, y: -1.08, z: 0.89 },
        { type: "H", x: -0.63, y: -1.08, z: -0.89 },
        { type: "H", x: 0.63, y: 1.08, z: 0.89 },
        { type: "H", x: 0.63, y: 1.08, z: -0.89 },
        { type: "H", x: 1.89, y: -1.08, z: 0.89 },
        { type: "H", x: 1.89, y: -1.08, z: -0.89 },
        { type: "H", x: 4.04, y: -0.18, z: 0.00 },
        { type: "H", x: 3.15, y: 1.08, z: 0.89 },
        { type: "H", x: 3.15, y: 1.08, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 0, to: 7, order: 1 },
        { from: 0, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
        { from: 2, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 },
        { from: 3, to: 14, order: 1 },
        { from: 4, to: 15, order: 1 },
        { from: 4, to: 16, order: 1 },
        { from: 5, to: 17, order: 1 },
        { from: 5, to: 18, order: 1 },
        { from: 5, to: 19, order: 1 }
      ]
    }
  },
  {
    id: "C6H12",
    formula: "C6H12",
    name: "シクロヘキサン (Cyclohexane)",
    geometry: "六員環脂環式飽和構造 (イス型配座)",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "6個の炭素原子が単結合で環状に結ばれた代表的なシクロアルカンだ。結合角ひずみとねじれひずみを完全に解消した「イス型配座」をとることで極めて安定している。",
    model3D: {
      atoms: [
        { type: "C", x: 1.45, y: 0.00, z: 0.25 },
        { type: "C", x: 0.73, y: 1.26, z: -0.25 },
        { type: "C", x: -0.73, y: 1.26, z: 0.25 },
        { type: "C", x: -1.45, y: 0.00, z: -0.25 },
        { type: "C", x: -0.73, y: -1.26, z: 0.25 },
        { type: "C", x: 0.73, y: -1.26, z: -0.25 },
        { type: "H", x: 1.45, y: 0.00, z: 1.34 },
        { type: "H", x: 0.73, y: 1.26, z: -1.34 },
        { type: "H", x: -0.73, y: 1.26, z: 1.34 },
        { type: "H", x: -1.45, y: 0.00, z: -1.34 },
        { type: "H", x: -0.73, y: -1.26, z: 1.34 },
        { type: "H", x: 0.73, y: -1.26, z: -1.34 },
        { type: "H", x: 2.48, y: 0.00, z: -0.11 },
        { type: "H", x: 1.24, y: 2.15, z: 0.11 },
        { type: "H", x: -1.24, y: 2.15, z: -0.11 },
        { type: "H", x: -2.48, y: 0.00, z: 0.11 },
        { type: "H", x: -1.24, y: -2.15, z: -0.11 },
        { type: "H", x: 1.24, y: -2.15, z: 0.11 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 0, to: 12, order: 1 },
        { from: 1, to: 13, order: 1 },
        { from: 2, to: 14, order: 1 },
        { from: 3, to: 15, order: 1 },
        { from: 4, to: 16, order: 1 },
        { from: 5, to: 17, order: 1 }
      ]
    }
  },

{
    id: "C10H18",
    formula: "C10H18",
    name: "デカヒドロナフタレン (Decalin)",
    geometry: "縮合二環式飽和炭化水素 (トランス-イス型配座)",
    signature: "C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "ナフタレンに水素を完全付加して得られる二環式飽和炭化水素（通称デカリン）だ。2つのイス型シクロヘキサン環が縮合したトランス体は極めて高い構造安定性を持つ。",
    model3D: {
      atoms: [
        { type: "C", x: -2.52, y: -0.73, z: -0.25 },
        { type: "C", x: -2.52, y: 0.73, z: 0.25 },
        { type: "C", x: -1.26, y: 1.46, z: -0.25 },
        { type: "C", x: 0.00, y: 0.73, z: 0.25 },
        { type: "C", x: 0.00, y: -0.73, z: -0.25 },
        { type: "C", x: -1.26, y: -1.46, z: 0.25 },
        { type: "C", x: 1.26, y: 1.46, z: -0.25 },
        { type: "C", x: 2.52, y: 0.73, z: 0.25 },
        { type: "C", x: 2.52, y: -0.73, z: -0.25 },
        { type: "C", x: 1.26, y: -1.46, z: 0.25 },
        { type: "H", x: 0.00, y: 0.73, z: 1.34 },
        { type: "H", x: 0.00, y: -0.73, z: -1.34 },
        { type: "H", x: -2.52, y: -0.73, z: -1.34 },
        { type: "H", x: -3.41, y: -1.24, z: 0.11 },
        { type: "H", x: -2.52, y: 0.73, z: 1.34 },
        { type: "H", x: -3.41, y: 1.24, z: -0.11 },
        { type: "H", x: -1.26, y: 1.46, z: -1.34 },
        { type: "H", x: -1.26, y: 2.49, z: 0.11 },
        { type: "H", x: -1.26, y: -1.46, z: 1.34 },
        { type: "H", x: -1.26, y: -2.49, z: -0.11 },
        { type: "H", x: 1.26, y: 1.46, z: -1.34 },
        { type: "H", x: 1.26, y: 2.49, z: 0.11 },
        { type: "H", x: 2.52, y: 0.73, z: 1.34 },
        { type: "H", x: 3.41, y: 1.24, z: -0.11 },
        { type: "H", x: 2.52, y: -0.73, z: -1.34 },
        { type: "H", x: 3.41, y: -1.24, z: 0.11 },
        { type: "H", x: 1.26, y: -1.46, z: 1.34 },
        { type: "H", x: 1.26, y: -2.49, z: -0.11 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 4, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 0, to: 12, order: 1 },
        { from: 0, to: 13, order: 1 },
        { from: 1, to: 14, order: 1 },
        { from: 1, to: 15, order: 1 },
        { from: 2, to: 16, order: 1 },
        { from: 2, to: 17, order: 1 },
        { from: 5, to: 18, order: 1 },
        { from: 5, to: 19, order: 1 },
        { from: 6, to: 20, order: 1 },
        { from: 6, to: 21, order: 1 },
        { from: 7, to: 22, order: 1 },
        { from: 7, to: 23, order: 1 },
        { from: 8, to: 24, order: 1 },
        { from: 8, to: 25, order: 1 },
        { from: 9, to: 26, order: 1 },
        { from: 9, to: 27, order: 1 }
      ]
    }
  },
  {
    id: "C7H8",
    formula: "C7H8",
    name: "トルエン (Toluene)",
    geometry: "一置換芳香族炭化水素 (ベンゼン環＋メチル基)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "ベンゼン環の水素原子1個がメチル基に置換された最も代表的な芳香族炭化水素だ。工業的な有機溶媒や化学製品の原料として極めて広く利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 1.40, y: 0.00, z: 0.00 },
        { type: "C", x: 0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -1.40, y: 0.00, z: 0.00 },
        { type: "C", x: -0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 2.91, y: 0.00, z: 0.00 },
        { type: "H", x: 1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -2.48, y: 0.00, z: 0.00 },
        { type: "H", x: -1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 3.27, y: 1.03, z: 0.00 },
        { type: "H", x: 3.27, y: -0.51, z: 0.89 },
        { type: "H", x: 3.27, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 }
      ]
    }
  },
  {
    id: "C8H10",
    formula: "C8H10",
    name: "p-キシレン (p-Xylene)",
    geometry: "パラ位二置換芳香族炭化水素 (高対称構造)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "ベンゼン環の対向する位置（パラ位）に2つのメチル基が結合した分子だ。高い対称性ゆえ結晶化しやすく、ペットボトルの原料となるテレフタル酸の出発物質として重要だ。",
    model3D: {
      atoms: [
        { type: "C", x: 1.40, y: 0.00, z: 0.00 },
        { type: "C", x: 0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -1.40, y: 0.00, z: 0.00 },
        { type: "C", x: -0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 2.91, y: 0.00, z: 0.00 },
        { type: "C", x: -2.91, y: 0.00, z: 0.00 },
        { type: "H", x: 1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 3.27, y: 1.03, z: 0.00 },
        { type: "H", x: 3.27, y: -0.51, z: 0.89 },
        { type: "H", x: 3.27, y: -0.51, z: -0.89 },
        { type: "H", x: -3.27, y: -1.03, z: 0.00 },
        { type: "H", x: -3.27, y: 0.51, z: 0.89 },
        { type: "H", x: -3.27, y: 0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 7, to: 15, order: 1 },
        { from: 7, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 }
      ]
    }
  },

{
    id: "C9H12",
    formula: "C9H12",
    name: "クメン (Cumene)",
    geometry: "一置換芳香族炭化水素 (ベンゼン環＋イソプロピル基)",
    signature: "C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "ベンゼン環にイソプロピル基が結合した芳香族炭化水素だ。クメン法によってフェノールとアセトンを同時に工業生産するための極めて重要な中間原料として知られる。",
    model3D: {
      atoms: [
        { type: "C", x: 1.40, y: 0.00, z: 0.00 },
        { type: "C", x: 0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -1.40, y: 0.00, z: 0.00 },
        { type: "C", x: -0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 2.91, y: 0.00, z: 0.00 },
        { type: "C", x: 3.42, y: 1.26, z: 0.72 },
        { type: "C", x: 3.42, y: -1.26, z: 0.72 },
        { type: "H", x: 1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -2.48, y: 0.00, z: 0.00 },
        { type: "H", x: -1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 3.27, y: 0.00, z: -1.03 },
        { type: "H", x: 4.51, y: 1.26, z: 0.72 },
        { type: "H", x: 3.06, y: 2.15, z: 0.21 },
        { type: "H", x: 3.06, y: 1.26, z: 1.75 },
        { type: "H", x: 4.51, y: -1.26, z: 0.72 },
        { type: "H", x: 3.06, y: -2.15, z: 0.21 },
        { type: "H", x: 3.06, y: -1.26, z: 1.75 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 6, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 5, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 7, to: 15, order: 1 },
        { from: 7, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 8, to: 18, order: 1 },
        { from: 8, to: 19, order: 1 },
        { from: 8, to: 20, order: 1 }
      ]
    }
  },
  {
    id: "C12H10",
    formula: "C12H10",
    name: "ビフェニル (Biphenyl)",
    geometry: "二環連結芳香族構造 (ねじれ二面角配座)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "2つのベンゼン環が単結合で直接結ばれた芳香族炭化水素だ。オルト位の水素同士の立体反発を避けるため、2つの環が互いにねじれた立体配座をとる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.74, y: 0.00, z: 0.00 },
        { type: "C", x: -1.44, y: 1.21, z: 0.00 },
        { type: "C", x: -2.84, y: 1.21, z: 0.00 },
        { type: "C", x: -3.54, y: 0.00, z: 0.00 },
        { type: "C", x: -2.84, y: -1.21, z: 0.00 },
        { type: "C", x: -1.44, y: -1.21, z: 0.00 },
        { type: "C", x: 0.74, y: 0.00, z: 0.00 },
        { type: "C", x: 1.44, y: 0.86, z: 0.86 },
        { type: "C", x: 2.84, y: 0.86, z: 0.86 },
        { type: "C", x: 3.54, y: 0.00, z: 0.00 },
        { type: "C", x: 2.84, y: -0.86, z: -0.86 },
        { type: "C", x: 1.44, y: -0.86, z: -0.86 },
        { type: "H", x: -0.90, y: 2.15, z: 0.00 },
        { type: "H", x: -3.38, y: 2.15, z: 0.00 },
        { type: "H", x: -4.62, y: 0.00, z: 0.00 },
        { type: "H", x: -3.38, y: -2.15, z: 0.00 },
        { type: "H", x: -0.90, y: -2.15, z: 0.00 },
        { type: "H", x: 0.90, y: 1.52, z: 1.52 },
        { type: "H", x: 3.38, y: 1.52, z: 1.52 },
        { type: "H", x: 4.62, y: 0.00, z: 0.00 },
        { type: "H", x: 3.38, y: -1.52, z: -1.52 },
        { type: "H", x: 0.90, y: -1.52, z: -1.52 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 7, to: 8, order: 1 },
        { from: 8, to: 9, order: 2 },
        { from: 9, to: 10, order: 1 },
        { from: 10, to: 11, order: 2 },
        { from: 11, to: 6, order: 1 },
        { from: 1, to: 12, order: 1 },
        { from: 2, to: 13, order: 1 },
        { from: 3, to: 14, order: 1 },
        { from: 4, to: 15, order: 1 },
        { from: 5, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 8, to: 18, order: 1 },
        { from: 9, to: 19, order: 1 },
        { from: 10, to: 20, order: 1 },
        { from: 11, to: 21, order: 1 }
      ]
    }
  },

{
    id: "C3H8O_1PROPANOL",
    formula: "C3H8O",
    name: "1-プロパノール (1-Propanol)",
    geometry: "直鎖第一級アルコール (sp3ジグザグ構造)",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "炭素数3の直鎖末端にヒドロキシ基が結合した第一級アルコールだ。水にも有機溶媒にもよく溶け、樹脂や塗料の溶剤、化学合成の中間体として広く使われる。",
    model3D: {
      atoms: [
        { type: "C", x: -1.89, y: -0.45, z: 0.00 },
        { type: "C", x: -0.63, y: 0.45, z: 0.00 },
        { type: "C", x: 0.63, y: -0.45, z: 0.00 },
        { type: "O", x: 1.80, y: 0.37, z: 0.00 },
        { type: "H", x: -2.78, y: 0.18, z: 0.00 },
        { type: "H", x: -1.89, y: -1.08, z: 0.89 },
        { type: "H", x: -1.89, y: -1.08, z: -0.89 },
        { type: "H", x: -0.63, y: 1.08, z: 0.89 },
        { type: "H", x: -0.63, y: 1.08, z: -0.89 },
        { type: "H", x: 0.63, y: -1.08, z: 0.89 },
        { type: "H", x: 0.63, y: -1.08, z: -0.89 },
        { type: "H", x: 2.58, y: -0.19, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 }
      ]
    }
  },
  {
    id: "C4H10O_TBUTANOL",
    formula: "C4H10O",
    name: "2-メチル-2-プロパノール (tert-Butanol)",
    geometry: "分岐第三級アルコール (正四面体球状構造)",
    signature: "C(C-1,C-1,C-1,O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "中心炭素に3つのメチル基と1つのヒドロキシ基が結合した最も単純な第三級アルコールだ。球に近い高い対称性を持つため、ブタノール異性体の中で唯一常温付近で固体になる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.00, y: 0.00, z: 0.00 },
        { type: "C", x: 1.45, y: -0.51, z: 0.00 },
        { type: "C", x: -0.73, y: -0.51, z: 1.26 },
        { type: "C", x: -0.73, y: -0.51, z: -1.26 },
        { type: "O", x: 0.00, y: 1.43, z: 0.00 },
        { type: "H", x: 1.45, y: -1.60, z: 0.00 },
        { type: "H", x: 1.97, y: -0.15, z: 0.89 },
        { type: "H", x: 1.97, y: -0.15, z: -0.89 },
        { type: "H", x: -0.73, y: -1.60, z: 1.26 },
        { type: "H", x: -1.75, y: -0.15, z: 1.26 },
        { type: "H", x: -0.21, y: -0.15, z: 2.15 },
        { type: "H", x: -0.73, y: -1.60, z: -1.26 },
        { type: "H", x: -1.75, y: -0.15, z: -1.26 },
        { type: "H", x: -0.21, y: -0.15, z: -2.15 },
        { type: "H", x: 0.91, y: 1.75, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 },
        { from: 4, to: 14, order: 1 }
      ]
    }
  },
  {
    id: "C5H12O_1PENTANOL",
    formula: "C5H12O",
    name: "1-ペンタノール (1-Pentanol)",
    geometry: "直鎖第一級アルコール (sp3ジグザグ構造)",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "炭素数5の直鎖アルコール（アミルアルコールの一種）だ。炭素鎖が長くなることで疎水性が増し、水にはわずかしか溶けなくなる。香料エステルの原料や溶剤に用いられる。",
    model3D: {
      atoms: [
        { type: "C", x: -3.15, y: -0.45, z: 0.00 },
        { type: "C", x: -1.89, y: 0.45, z: 0.00 },
        { type: "C", x: -0.63, y: -0.45, z: 0.00 },
        { type: "C", x: 0.63, y: 0.45, z: 0.00 },
        { type: "C", x: 1.89, y: -0.45, z: 0.00 },
        { type: "O", x: 3.06, y: 0.37, z: 0.00 },
        { type: "H", x: -4.04, y: 0.18, z: 0.00 },
        { type: "H", x: -3.15, y: -1.08, z: 0.89 },
        { type: "H", x: -3.15, y: -1.08, z: -0.89 },
        { type: "H", x: -1.89, y: 1.08, z: 0.89 },
        { type: "H", x: -1.89, y: 1.08, z: -0.89 },
        { type: "H", x: -0.63, y: -1.08, z: 0.89 },
        { type: "H", x: -0.63, y: -1.08, z: -0.89 },
        { type: "H", x: 0.63, y: 1.08, z: 0.89 },
        { type: "H", x: 0.63, y: 1.08, z: -0.89 },
        { type: "H", x: 1.89, y: -1.08, z: 0.89 },
        { type: "H", x: 1.89, y: -1.08, z: -0.89 },
        { type: "H", x: 3.84, y: -0.19, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 0, to: 7, order: 1 },
        { from: 0, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
        { from: 2, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 },
        { from: 3, to: 14, order: 1 },
        { from: 4, to: 15, order: 1 },
        { from: 4, to: 16, order: 1 },
        { from: 5, to: 17, order: 1 }
      ]
    }
  },

{
    id: "C3H8O3_GLYCEROL",
    formula: "C3H8O3",
    name: "グリセリン (Glycerol)",
    geometry: "三価アルコール (sp3ジグザグ骨格＋3つのOH基)",
    signature: "C(C-1,C-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|H(O-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)",
    desc: "3個の炭素原子それぞれにヒドロキシ基が結合した代表的な三価アルコールだ。強い水素結合による高い粘性と吸湿性を持ち、油脂の構成成分や保湿剤として広く利用される。",
    model3D: {
      atoms: [
        { type: "C", x: -1.26, y: -0.45, z: 0.00 },
        { type: "C", x: 0.00, y: 0.45, z: 0.00 },
        { type: "C", x: 1.26, y: -0.45, z: 0.00 },
        { type: "O", x: -2.43, y: 0.37, z: 0.00 },
        { type: "O", x: 0.00, y: 1.28, z: 1.17 },
        { type: "O", x: 2.43, y: 0.37, z: 0.00 },
        { type: "H", x: -1.26, y: -1.08, z: 0.89 },
        { type: "H", x: -1.26, y: -1.08, z: -0.89 },
        { type: "H", x: 0.00, y: 1.08, z: -0.89 },
        { type: "H", x: 1.26, y: -1.08, z: 0.89 },
        { type: "H", x: 1.26, y: -1.08, z: -0.89 },
        { type: "H", x: -3.21, y: -0.19, z: 0.00 },
        { type: "H", x: 0.78, y: 1.84, z: 1.17 },
        { type: "H", x: 3.21, y: -0.19, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 0, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 5, to: 13, order: 1 }
      ]
    }
  },
  {
    id: "C3H4O_PROPARGYL",
    formula: "C3H4O",
    name: "プロパルギルアルコール (Propargyl Alcohol)",
    geometry: "不飽和第一級アルコール (sp直線三重結合＋CH2OH)",
    signature: "C(C-1,C-3)|C(C-1,H-1,H-1,O-1)|C(C-3,H-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "炭素間三重結合とヒドロキシ基をあわせ持つ最も単純なアルキニルアルコールだ。高い反応性を持ち、金属の腐食防止剤や有機合成の重要なビルディングブロックとして使われる。",
    model3D: {
      atoms: [
        { type: "C", x: -2.06, y: 0.00, z: 0.00 },
        { type: "C", x: -0.86, y: 0.00, z: 0.00 },
        { type: "C", x: 0.60, y: 0.00, z: 0.00 },
        { type: "O", x: 1.08, y: 1.35, z: 0.00 },
        { type: "H", x: -3.12, y: 0.00, z: 0.00 },
        { type: "H", x: 0.96, y: -0.51, z: 0.89 },
        { type: "H", x: 0.96, y: -0.51, z: -0.89 },
        { type: "H", x: 2.04, y: 1.35, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 3 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "C8H10O_PHENETHYL",
    formula: "C8H10O",
    name: "フェネチルアルコール (Phenethyl Alcohol)",
    geometry: "芳香族第一級アルコール (ベンゼン環＋2-ヒドロキシエチル基)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,H-1,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "ベンゼン環にエタノール骨格が結合した芳香族アルコールだ。バラの花の精油に含まれる代表的な芳香成分であり、穏やかで上品なフローラル香を持つため香料に広く使われる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.40, y: 0.00, z: 0.00 },
        { type: "C", x: -0.30, y: 1.21, z: 0.00 },
        { type: "C", x: -1.70, y: 1.21, z: 0.00 },
        { type: "C", x: -2.40, y: 0.00, z: 0.00 },
        { type: "C", x: -1.70, y: -1.21, z: 0.00 },
        { type: "C", x: -0.30, y: -1.21, z: 0.00 },
        { type: "C", x: 1.91, y: 0.00, z: 0.00 },
        { type: "C", x: 2.42, y: 1.45, z: 0.00 },
        { type: "O", x: 3.85, y: 1.45, z: 0.00 },
        { type: "H", x: 0.24, y: 2.15, z: 0.00 },
        { type: "H", x: -2.24, y: 2.15, z: 0.00 },
        { type: "H", x: -3.48, y: 0.00, z: 0.00 },
        { type: "H", x: -2.24, y: -2.15, z: 0.00 },
        { type: "H", x: 0.24, y: -2.15, z: 0.00 },
        { type: "H", x: 2.27, y: -0.51, z: 0.89 },
        { type: "H", x: 2.27, y: -0.51, z: -0.89 },
        { type: "H", x: 2.06, y: 1.96, z: 0.89 },
        { type: "H", x: 2.06, y: 1.96, z: -0.89 },
        { type: "H", x: 4.17, y: 2.36, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 5, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 6, to: 15, order: 1 },
        { from: 7, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 8, to: 18, order: 1 }
      ]
    }
  },

{
    id: "C6H6O_PHENOL",
    formula: "C6H6O",
    name: "フェノール (Phenol)",
    geometry: "一価フェノール (平面芳香環＋OH基)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "ベンゼン環にヒドロキシ基が直接結合した最も基本的なフェノール類だ。弱い酸性を示し、フェノール樹脂や医薬品、消毒薬の原料として工業的に極めて重要である。",
    model3D: {
      atoms: [
        { type: "C", x: 1.40, y: 0.00, z: 0.00 },
        { type: "C", x: 0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -1.40, y: 0.00, z: 0.00 },
        { type: "C", x: -0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 0.70, y: -1.21, z: 0.00 },
        { type: "O", x: 2.76, y: 0.00, z: 0.00 },
        { type: "H", x: 1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -2.48, y: 0.00, z: 0.00 },
        { type: "H", x: -1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 3.08, y: 0.90, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 }
      ]
    }
  },
  {
    id: "C6H6O2_CATECHOL",
    formula: "C6H6O2",
    name: "カテコール (Catechol)",
    geometry: "オルト位二価フェノール (平面芳香環＋隣接2OH基)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|O(C-1,H-1)|O(C-1,H-1)",
    desc: "ベンゼン環の隣り合う位置（オルト位）に2つのヒドロキシ基を持つ二価フェノールだ。強い還元性を持ち、バニリンなどの香料合成や生体内の神経伝達物質の骨格として知られる。",
    model3D: {
      atoms: [
        { type: "C", x: 1.40, y: 0.00, z: 0.00 },
        { type: "C", x: 0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -1.40, y: 0.00, z: 0.00 },
        { type: "C", x: -0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 0.70, y: -1.21, z: 0.00 },
        { type: "O", x: 2.76, y: 0.00, z: 0.00 },
        { type: "O", x: 1.38, y: 2.39, z: 0.00 },
        { type: "H", x: -1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -2.48, y: 0.00, z: 0.00 },
        { type: "H", x: -1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 3.08, y: -0.90, z: 0.00 },
        { type: "H", x: 2.30, y: 2.10, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 7, to: 13, order: 1 }
      ]
    }
  },
  {
    id: "C6H6O3_PYROGALLOL",
    formula: "C6H6O3",
    name: "1,2,3-トリヒドロキシベンゼン (Pyrogallol)",
    geometry: "三価フェノール (平面芳香環＋連続3OH基)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|H(O-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)",
    desc: "ベンゼン環に3つのヒドロキシ基が連続して並んだ三価フェノール（通称ピロガロール）だ。アルカリ性溶液中で酸素を極めてよく吸収する性質があり、ガス分析や写真の現像液に使われる。",
    model3D: {
      atoms: [
        { type: "C", x: 1.40, y: 0.00, z: 0.00 },
        { type: "C", x: 0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -1.40, y: 0.00, z: 0.00 },
        { type: "C", x: -0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 0.70, y: -1.21, z: 0.00 },
        { type: "O", x: 2.76, y: 0.00, z: 0.00 },
        { type: "O", x: 1.38, y: 2.39, z: 0.00 },
        { type: "O", x: -1.38, y: 2.39, z: 0.00 },
        { type: "H", x: -2.48, y: 0.00, z: 0.00 },
        { type: "H", x: -1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 3.08, y: -0.90, z: 0.00 },
        { type: "H", x: 2.30, y: 2.10, z: 0.00 },
        { type: "H", x: -0.46, y: 2.68, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 7, to: 13, order: 1 },
        { from: 8, to: 14, order: 1 }
      ]
    }
  },

{
    id: "C6H6O3_PHLOROGLUCINOL",
    formula: "C6H6O3",
    name: "1,3,5-トリヒドロキシベンゼン (Phloroglucinol)",
    geometry: "対称三価フェノール (1,3,5-三置換芳香環)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|H(O-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-1,H-1)",
    desc: "ベンゼン環の1, 3, 5位に3つのヒドロキシ基が等間隔に並んだ三価フェノール（通称フロログルシノール）だ。高い対称性を持ち、医薬品や染料、試薬の合成原料として利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 1.40, y: 0.00, z: 0.00 },
        { type: "C", x: 0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -1.40, y: 0.00, z: 0.00 },
        { type: "C", x: -0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 0.70, y: -1.21, z: 0.00 },
        { type: "O", x: 2.76, y: 0.00, z: 0.00 },
        { type: "O", x: -1.38, y: 2.39, z: 0.00 },
        { type: "O", x: -1.38, y: -2.39, z: 0.00 },
        { type: "H", x: 1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -2.48, y: 0.00, z: 0.00 },
        { type: "H", x: 1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 3.08, y: 0.90, z: 0.00 },
        { type: "H", x: -2.34, y: 2.10, z: 0.00 },
        { type: "H", x: -0.74, y: -3.12, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 7, to: 13, order: 1 },
        { from: 8, to: 14, order: 1 }
      ]
    }
  },
 {
    id: "C10H8O_2NAPHTHOL",
    formula: "C10H8O",
    name: "2-ナフトール (2-Naphthol)",
    geometry: "二環式芳香族フェノール (ナフタレン環＋2-OH基)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "ナフタレンの2位（β位）にヒドロキシ基が結合した縮合芳香族フェノールだ。アゾ染料や酸化防止剤、香料などの重要な合成中間体として広く用いられる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.70, y: 1.21, z: 0.00 },
        { type: "C", x: 0.70, y: 1.21, z: 0.00 },
        { type: "C", x: 1.40, y: 0.00, z: 0.00 },
        { type: "C", x: 0.70, y: -1.21, z: 0.00 },
        { type: "C", x: -0.70, y: -1.21, z: 0.00 },
        { type: "C", x: -1.40, y: 0.00, z: 0.00 },
        { type: "C", x: 2.81, y: 0.00, z: 0.00 },
        { type: "C", x: 3.51, y: 1.21, z: 0.00 },
        { type: "C", x: 2.81, y: 2.42, z: 0.00 },
        { type: "C", x: 1.40, y: 2.42, z: 0.00 },
        { type: "O", x: 4.87, y: 1.21, z: 0.00 },
        { type: "H", x: -1.24, y: -2.15, z: 0.00 },
        { type: "H", x: -2.48, y: 0.00, z: 0.00 },
        { type: "H", x: 1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 3.35, y: -0.94, z: 0.00 },
        { type: "H", x: 3.35, y: 3.36, z: 0.00 },
        { type: "H", x: 0.86, y: 3.36, z: 0.00 },
        { type: "H", x: -1.24, y: 2.15, z: 0.00 },
        { type: "H", x: 5.19, y: 2.11, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 2 },
        { from: 2, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 7, to: 8, order: 1 },
        { from: 8, to: 9, order: 2 },
        { from: 9, to: 1, order: 1 },
        { from: 7, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 8, to: 15, order: 1 },
        { from: 9, to: 16, order: 1 },
        { from: 0, to: 17, order: 1 },
        { from: 10, to: 18, order: 1 }
      ]
    }
  },
  {
   id: "C7H8O_PCRESOL",
    formula: "C7H8O",
    name: "p-クレゾール (p-Cresol)",
    geometry: "パラ位置換フェノール (ベンゼン環＋CH3基＋OH基)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,H-1)",
    desc: "ベンゼン環のパラ位（対向位置）にメチル基とヒドロキシ基を持つクレゾール異性体だ。殺菌消毒剤や酸化防止剤、樹脂原料などに幅広く利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 1.40, y: 0.00, z: 0.00 },
        { type: "C", x: 0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -1.40, y: 0.00, z: 0.00 },
        { type: "C", x: -0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 0.70, y: -1.21, z: 0.00 },
        { type: "C", x: 2.91, y: 0.00, z: 0.00 },
        { type: "O", x: -2.76, y: 0.00, z: 0.00 },
        { type: "H", x: 1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -1.24, y: 2.15, z: 0.00 },
        { type: "H", x: -1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 1.24, y: -2.15, z: 0.00 },
        { type: "H", x: 3.27, y: 1.03, z: 0.00 },
        { type: "H", x: 3.27, y: -0.51, z: 0.89 },
        { type: "H", x: 3.27, y: -0.51, z: -0.89 },
        { type: "H", x: -3.08, y: 0.90, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 7, to: 15, order: 1 }
      ]
    }
  },

{
    id: "C14H8O4_ALIZARIN",
    formula: "C14H8O4",
 name: "1,2-ジヒドロキシアントラキノン (Alizarin)",
    geometry: "三環式キノンフェノール (アントラキノン骨格＋1,2-ジオール)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,O-2)|C(C-1,C-1,O-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|H(O-1)|O(C-1,H-1)|O(C-1,H-1)|O(C-2)|O(C-2)",
    desc: "アントラキノンの1位と2位にヒドロキシ基を持つ代表的な赤色天然色素（アリザリン）だ。古くから茜染めの染料として用いられ、金属イオンと錯体を作って鮮やかな色調を示す。",
    model3D: {
      atoms: [
        { type: "C", x: -3.51, y: 1.21, z: 0.00 },
        { type: "C", x: -2.81, y: 2.42, z: 0.00 },
        { type: "C", x: -1.40, y: 2.42, z: 0.00 },
        { type: "C", x: -0.70, y: 1.21, z: 0.00 },
        { type: "C", x: -1.40, y: 0.00, z: 0.00 },
        { type: "C", x: -2.81, y: 0.00, z: 0.00 },
        { type: "C", x: 0.70, y: 1.21, z: 0.00 },
        { type: "C", x: 1.40, y: 0.00, z: 0.00 },
        { type: "C", x: 2.81, y: 0.00, z: 0.00 },
        { type: "C", x: 3.51, y: 1.21, z: 0.00 },
        { type: "C", x: 2.81, y: 2.42, z: 0.00 },
        { type: "C", x: 1.40, y: 2.42, z: 0.00 },
        { type: "C", x: 0.70, y: -1.21, z: 0.00 },
        { type: "C", x: -0.70, y: -1.21, z: 0.00 },
        { type: "O", x: 1.26, y: -2.32, z: 0.00 },
        { type: "O", x: -1.26, y: -2.32, z: 0.00 },
        { type: "O", x: -4.87, y: 1.21, z: 0.00 },
        { type: "O", x: -3.51, y: 3.63, z: 0.00 },
    { type: "H", x: -0.86, y: 3.36, z: 0.00 },
        { type: "H", x: 0.86, y: 3.36, z: 0.00 },
        { type: "H", x: -3.35, y: -0.94, z: 0.00 },
        { type: "H", x: 3.35, y: -0.94, z: 0.00 },
        { type: "H", x: 4.59, y: 1.21, z: 0.00 },
        { type: "H", x: 3.35, y: 3.36, z: 0.00 },
        { type: "H", x: -5.19, y: 2.11, z: 0.00 },
        { type: "H", x: -2.97, y: 4.42, z: 0.00 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 6, to: 11, order: 2 },
        { from: 11, to: 10, order: 1 },
        { from: 10, to: 9, order: 2 },
        { from: 9, to: 8, order: 1 },
        { from: 8, to: 7, order: 2 },
        { from: 7, to: 6, order: 1 },
        { from: 7, to: 12, order: 1 },
        { from: 12, to: 13, order: 1 },
        { from: 13, to: 4, order: 1 },
        { from: 12, to: 14, order: 2 },
        { from: 13, to: 15, order: 2 },
        { from: 0, to: 16, order: 1 },
        { from: 1, to: 17, order: 1 },
        { from: 2, to: 18, order: 1 },
        { from: 11, to: 19, order: 1 },
        { from: 5, to: 20, order: 1 },
        { from: 8, to: 21, order: 1 },
        { from: 9, to: 22, order: 1 },
        { from: 10, to: 23, order: 1 },
        { from: 16, to: 24, order: 1 },
        { from: 17, to: 25, order: 1 }
      ]
    }
  },
{
id: "C17H21NO4_COCAINE",
    formula: "C17H21NO4",
    name: "コカイン (Cocaine)",
    geometry: "二環性トロパン骨格 (8-アザビシクロ[3.2.1]オクタン＋ベンゾイルエステル＋メチルエステル)",
    signature: "C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-2)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,N-1)|C(C-1,C-1,H-1,N-1)|C(C-1,C-1,H-1,O-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,O-1,O-2)|C(C-1,O-1,O-2)|C(H-1,H-1,H-1,N-1)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|N(C-1,C-1,C-1)|O(C-1,C-1)|O(C-1,C-1)|O(C-2)|O(C-2)",
   desc: "8-メチル-8-アザビシクロ[3.2.1]オクタン（トロパン）骨格を基盤とし、ベンゾイルオキシ基とメトキシカルボニル基を持つアルカロイド構造の分子。",
    model3D: {
      atoms: [
        { type: "O", x: -0.692, y: -0.155, z: 0.407 },
        { type: "O", x: 2.150, y: 2.760, z: 0.322 },
        { type: "O", x: 0.398, y: 1.795, z: -0.834 },
        { type: "O", x: -1.455, y: -2.310, z: 0.141 },
        { type: "N", x: 3.200, y: -0.346, z: -0.810 },
        { type: "C", x: 3.091, y: 0.124, z: 0.587 },
        { type: "C", x: 2.579, y: -1.681, z: -0.757 },
        { type: "C", x: 1.616, y: 0.533, z: 0.825 },
        { type: "C", x: 3.475, y: -1.104, z: 1.422 },
        { type: "C", x: 3.126, y: -2.302, z: 0.533 },
        { type: "C", x: 1.056, y: -1.450, z: -0.688 },
        { type: "C", x: 0.642, y: -0.628, z: 0.543 },
        { type: "C", x: 4.578, y: -0.377, z: -1.294 },
        { type: "C", x: 1.295, y: 1.749, z: -0.003 },
        { type: "C", x: -1.646, y: -1.106, z: 0.210 },
        { type: "C", x: 1.957, y: 3.983, z: -0.395 },
        { type: "C", x: -2.989, y: -0.486, z: 0.082 },
        { type: "C", x: -3.940, y: -1.108, z: -0.701 },
        { type: "C", x: -3.246, y: 0.693, z: 0.752 },
        { type: "C", x: -5.201, y: -0.526, z: -0.821 },
        { type: "C", x: -4.507, y: 1.276, z: 0.633 },
        { type: "C", x: -5.485, y: 0.666, z: -0.154 },
        { type: "H", x: 3.763, y: 0.964, z: 0.797 },
        { type: "H", x: 2.809, y: -2.292, z: -1.638 },
        { type: "H", x: 1.471, y: 0.839, z: 1.871 },
        { type: "H", x: 2.952, y: -1.144, z: 2.384 },
        { type: "H", x: 4.551, y: -1.108, z: 1.634 },
        { type: "H", x: 4.035, y: -2.880, z: 0.329 },
        { type: "H", x: 2.411, y: -2.975, z: 1.017 },
        { type: "H", x: 0.713, y: -0.953, z: -1.605 },
        { type: "H", x: 0.592, y: -2.440, z: -0.693 },
        { type: "H", x: 0.662, y: -1.286, z: 1.423 },
        { type: "H", x: 4.603, y: -0.739, z: -2.328 },
        { type: "H", x: 5.244, y: -1.010, z: -0.699 },
        { type: "H", x: 4.994, y: 0.636, z: -1.306 },
        { type: "H", x: 0.956, y: 4.382, z: -0.201 },
        { type: "H", x: 2.107, y: 3.821, z: -1.467 },
        { type: "H", x: 2.697, y: 4.705, z: -0.042 },
        { type: "H", x: -3.729, y: -2.034, z: -1.228 },
        { type: "H", x: -2.506, y: 1.181, z: 1.380 },
        { type: "H", x: -5.963, y: -0.999, z: -1.434 },
        { type: "H", x: -4.730, y: 2.202, z: 1.154 },
        { type: "H", x: -6.468, y: 1.120, z: -0.246 }
      ],
      bonds: [
        { from: 0, to: 11, order: 1 },
        { from: 0, to: 14, order: 1 },
        { from: 1, to: 13, order: 1 },
        { from: 1, to: 15, order: 1 },
        { from: 2, to: 13, order: 2 },
        { from: 3, to: 14, order: 2 },
        { from: 4, to: 5, order: 1 },
        { from: 4, to: 6, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 5, to: 7, order: 1 },
        { from: 5, to: 8, order: 1 },
        { from: 5, to: 22, order: 1 },
        { from: 6, to: 9, order: 1 },
        { from: 6, to: 10, order: 1 },
        { from: 6, to: 23, order: 1 },
        { from: 7, to: 11, order: 1 },
        { from: 7, to: 13, order: 1 },
        { from: 7, to: 24, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 8, to: 25, order: 1 },
        { from: 8, to: 26, order: 1 },
        { from: 9, to: 27, order: 1 },
        { from: 9, to: 28, order: 1 },
        { from: 10, to: 11, order: 1 },
        { from: 10, to: 29, order: 1 },
        { from: 10, to: 30, order: 1 },
        { from: 11, to: 31, order: 1 },
        { from: 12, to: 32, order: 1 },
        { from: 12, to: 33, order: 1 },
        { from: 12, to: 34, order: 1 },
        { from: 14, to: 16, order: 1 },
        { from: 15, to: 35, order: 1 },
        { from: 15, to: 36, order: 1 },
        { from: 15, to: 37, order: 1 },
        { from: 16, to: 17, order: 2 },
        { from: 16, to: 18, order: 1 },
        { from: 17, to: 19, order: 1 },
        { from: 17, to: 38, order: 1 },
        { from: 18, to: 20, order: 2 },
        { from: 18, to: 39, order: 1 },
        { from: 19, to: 21, order: 2 },
        { from: 19, to: 40, order: 1 },
        { from: 20, to: 21, order: 1 },
        { from: 20, to: 41, order: 1 },
        { from: 21, to: 42, order: 1 }
      ]
    }
  },

{
    id: "C21H30O2_THC",
    formula: "C21H30O2",
    name: "Δ9-テトラヒドロカンナビノール (Δ9-THC)",
    geometry: "三環性カンナビノイド骨格 (フェノール環＋ピラン環＋シクロヘキセン環＋ペンチル基)",
   signature: "C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,H-1)|C(C-1,C-1,C-1,O-1)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(C-1,C-1)|O(C-1,H-1)",
   desc: "芳香環（ヒドロキシ基・ペンチル基置換）とピラン環、シクロヘキセン環が縮合した三環性構造を持つ分子。",
    model3D: {
      atoms: [
        { type: "O", x: -0.579, y: -1.992, z: 0.499 },
        { type: "O", x: -0.395, y: 2.696, z: -0.829 },
        { type: "C", x: -2.763, y: -0.928, z: 0.168 },
        { type: "C", x: -2.121, y: 0.316, z: -0.494 },
        { type: "C", x: -1.890, y: -2.183, z: -0.074 },
        { type: "C", x: -4.226, y: -1.036, z: -0.283 },
        { type: "C", x: -0.663, y: 0.392, z: -0.081 },
        { type: "C", x: -5.024, y: 0.184, z: 0.193 },
        { type: "C", x: -2.965, y: 1.543, z: -0.220 },
        { type: "C", x: -4.273, y: 1.488, z: 0.093 },
        { type: "C", x: 0.001, y: -0.757, z: 0.376 },
        { type: "C", x: -2.478, y: -3.492, z: 0.475 },
        { type: "C", x: -1.631, y: -2.389, z: -1.577 },
        { type: "C", x: 0.089, y: 1.571, z: -0.228 },
        { type: "C", x: 1.350, y: -0.704, z: 0.750 },
        { type: "C", x: -5.079, y: 2.726, z: 0.364 },
        { type: "C", x: 2.065, y: 0.484, z: 0.635 },
        { type: "C", x: 1.437, y: 1.619, z: 0.136 },
        { type: "C", x: 3.504, y: 0.533, z: 1.023 },
        { type: "C", x: 4.482, y: 0.183, z: -0.113 },
        { type: "C", x: 5.945, y: 0.180, z: 0.343 },
        { type: "C", x: 6.882, y: -0.197, z: -0.806 },
        { type: "C", x: 8.332, y: -0.239, z: -0.350 },
        { type: "H", x: -2.768, y: -0.769, z: 1.260 },
        { type: "H", x: -2.124, y: 0.208, z: -1.587 },
        { type: "H", x: -4.703, y: -1.936, z: 0.117 },
        { type: "H", x: -4.283, y: -1.102, z: -1.377 },
        { type: "H", x: -5.310, y: 0.034, z: 1.242 },
        { type: "H", x: -5.952, y: 0.242, z: -0.388 },
        { type: "H", x: -2.538, y: 2.534, z: -0.299 },
        { type: "H", x: -2.707, y: -3.386, z: 1.541 },
        { type: "H", x: -3.391, y: -3.790, z: -0.050 },
        { type: "H", x: -1.753, y: -4.310, z: 0.396 },
        { type: "H", x: -1.045, y: -3.304, z: -1.734 },
        { type: "H", x: -2.563, y: -2.501, z: -2.139 },
        { type: "H", x: -1.036, y: -1.599, z: -2.046 },
        { type: "H", x: 1.842, y: -1.602, z: 1.117 },
        { type: "H", x: -5.502, y: 2.689, z: 1.373 },
        { type: "H", x: -5.901, y: 2.808, z: -0.355 },
        { type: "H", x: -4.478, y: 3.638, z: 0.288 },
        { type: "H", x: 2.008, y: 2.537, z: 0.011 },
        { type: "H", x: 3.744, y: 1.532, z: 1.412 },
        { type: "H", x: 3.671, y: -0.149, z: 1.867 },
        { type: "H", x: 4.356, y: 0.900, z: -0.935 },
        { type: "H", x: 4.228, y: -0.805, z: -0.518 },
        { type: "H", x: 0.287, y: 3.388, z: -0.843 },
        { type: "H", x: 6.211, y: 1.171, z: 0.729 },
        { type: "H", x: 6.068, y: -0.533, z: 1.167 },
        { type: "H", x: 6.780, y: 0.529, z: -1.621 },
        { type: "H", x: 6.604, y: -1.178, z: -1.207 },
        { type: "H", x: 8.472, y: -0.981, z: 0.443 },
        { type: "H", x: 8.984, y: -0.509, z: -1.187 },
        { type: "H", x: 8.652, y: 0.736, z: 0.030 }
      ],
      bonds: [
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 10, order: 1 },
        { from: 1, to: 13, order: 1 },
        { from: 1, to: 45, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 2, to: 23, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 3, to: 24, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 5, to: 7, order: 1 },
        { from: 5, to: 25, order: 1 },
        { from: 5, to: 26, order: 1 },
        { from: 6, to: 10, order: 1 },
        { from: 6, to: 13, order: 2 },
        { from: 7, to: 9, order: 1 },
        { from: 7, to: 27, order: 1 },
        { from: 7, to: 28, order: 1 },
        { from: 8, to: 9, order: 2 },
        { from: 8, to: 29, order: 1 },
        { from: 9, to: 15, order: 1 },
        { from: 10, to: 14, order: 2 },
        { from: 11, to: 30, order: 1 },
        { from: 11, to: 31, order: 1 },
        { from: 11, to: 32, order: 1 },
        { from: 12, to: 33, order: 1 },
        { from: 12, to: 34, order: 1 },
        { from: 12, to: 35, order: 1 },
        { from: 13, to: 17, order: 1 },
        { from: 14, to: 16, order: 1 },
        { from: 14, to: 36, order: 1 },
        { from: 15, to: 37, order: 1 },
        { from: 15, to: 38, order: 1 },
        { from: 15, to: 39, order: 1 },
        { from: 16, to: 17, order: 2 },
        { from: 16, to: 18, order: 1 },
        { from: 17, to: 40, order: 1 },
        { from: 18, to: 19, order: 1 },
        { from: 18, to: 41, order: 1 },
        { from: 18, to: 42, order: 1 },
        { from: 19, to: 20, order: 1 },
        { from: 19, to: 43, order: 1 },
        { from: 19, to: 44, order: 1 },
        { from: 20, to: 21, order: 1 },
        { from: 20, to: 46, order: 1 },
        { from: 20, to: 47, order: 1 },
        { from: 21, to: 22, order: 1 },
        { from: 21, to: 48, order: 1 },
        { from: 21, to: 49, order: 1 },
        { from: 22, to: 50, order: 1 },
        { from: 22, to: 51, order: 1 },
        { from: 22, to: 52, order: 1 }
      ]
    }
  },

{
    id: "NaCl",
    formula: "NaCl",
    name: "塩化ナトリウム (Sodium Chloride)",
    geometry: "直線構造 (2原子イオン対 / 結合長 2.36 Å)",
    signature: "Cl(Na-1)|Na(Cl-1)",
    desc: "食塩の主成分である代表的なイオン結晶だ。海水中に豊富に存在し、生体の浸透圧維持や神経伝達に不可欠であるほか、ソーダ工業の基礎原料として広く使われる。",
    model3D: {
      atoms: [
        { type: "Na", x: -1.18, y: 0.0, z: 0.0 },
        { type: "Cl", x: 1.18, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "NaF",
    formula: "NaF",
    name: "フッ化ナトリウム (Sodium Fluoride)",
    geometry: "直線構造 (2原子イオン対 / 結合長 1.93 Å)",
    signature: "F(Na-1)|Na(F-1)",
    desc: "ナトリウムとフッ素からなる無色のイオン化合物だ。歯のエナメル質を強化する作用があるため歯磨き粉に配合されるほか、工業的なフッ素化剤としても利用される。",
    model3D: {
      atoms: [
        { type: "Na", x: -0.965, y: 0.0, z: 0.0 },
        { type: "F", x: 0.965, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "NaBr",
    formula: "NaBr",
    name: "臭化ナトリウム (Sodium Bromide)",
    geometry: "直線構造 (2原子イオン対 / 結合長 2.50 Å)",
    signature: "Br(Na-1)|Na(Br-1)",
    desc: "塩化ナトリウムに似た白色の結晶性粉末だ。水によく溶け、写真乳剤の原料や有機合成における臭素源、油田掘削用の高密度塩水などに用いられる。",
    model3D: {
      atoms: [
        { type: "Na", x: -1.25, y: 0.0, z: 0.0 },
        { type: "Br", x: 1.25, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "NaI",
    formula: "NaI",
    name: "ヨウ化ナトリウム (Sodium Iodide)",
    geometry: "直線構造 (2原子イオン対 / 結合長 2.71 Å)",
    signature: "I(Na-1)|Na(I-1)",
    desc: "吸湿性の高い白色のイオン結晶だ。タリウムを微量添加した結晶は放射線検出用のシンチレーターとして使われ、有機化学ではフィンケルシュタイン反応の試薬として知られる。",
    model3D: {
      atoms: [
        { type: "Na", x: -1.355, y: 0.0, z: 0.0 },
        { type: "I", x: 1.355, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "NaH",
    formula: "NaH",
    name: "水素化ナトリウム (Sodium Hydride)",
    geometry: "直線構造 (2原子イオン対 / 結合長 1.89 Å)",
    signature: "H(Na-1)|Na(H-1)",
    desc: "ナトリウムと水素からなる塩型水素化物だ。水と激しく反応して水素ガスを発生するため、有機合成では強力な脱プロトン化試薬（強塩基）として扱われる。",
    model3D: {
      atoms: [
        { type: "Na", x: -0.945, y: 0.0, z: 0.0 },
        { type: "H", x: 0.945, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
{
    id: "NaOH",
    formula: "NaOH",
    name: "水酸化ナトリウム (Sodium Hydroxide)",
    geometry: "直線構造 (気相モノマー / Na-O 1.95 Å, O-H 0.96 Å)",
    signature: "H(O-1)|Na(O-1)|O(H-1,Na-1)",
    desc: "苛性ソーダとも呼ばれる代表的な強塩基だ。空気中の水分や二酸化炭素を吸収しやすい潮解性を持ち、石鹸の製造や化学工業の中和剤・試薬として不可欠な物質である。",
    model3D: {
      atoms: [
        { type: "Na", x: -1.95, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "H", x: 0.96, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "Na2O",
    formula: "Na2O",
    name: "酸化ナトリウム (Sodium Oxide)",
    geometry: "直線構造 (対称型 / Na-O 1.95 Å)",
    signature: "Na(O-1)|Na(O-1)|O(Na-1,Na-1)",
    desc: "ナトリウムの塩基性酸化物だ。水と激しく反応して水酸化ナトリウムを生成する性質を持ち、ソーダ石灰ガラスやセラミックスの融剤として重要な役割を果たす。",
    model3D: {
      atoms: [
        { type: "Na", x: -1.95, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Na", x: 1.95, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "Na2O2",
    formula: "Na2O2",
    name: "過酸化ナトリウム (Sodium Peroxide)",
    geometry: "トランス折れ曲がり構造 (O-O 1.49 Å, Na-O 2.00 Å)",
    signature: "Na(O-1)|Na(O-1)|O(Na-1,O-1)|O(Na-1,O-1)",
    desc: "酸素-酸素単結合（ペルオキシ基）を持つ淡黄色の強力な酸化剤だ。二酸化炭素を吸収して酸素を放出する性質があるため、潜水艦や宇宙船の空気再生剤としても利用される。",
    model3D: {
      atoms: [
        { type: "Na", x: -1.26, y: 1.93, z: 0.0 },
        { type: "O", x: -0.745, y: 0.0, z: 0.0 },
        { type: "O", x: 0.745, y: 0.0, z: 0.0 },
        { type: "Na", x: 1.26, y: -1.93, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "Na2S",
    formula: "Na2S",
    name: "硫化ナトリウム (Sodium Sulfide)",
    geometry: "折れ線構造 (結合角 約115度 / Na-S 2.45 Å)",
    signature: "Na(S-1)|Na(S-1)|S(Na-1,Na-1)",
    desc: "水に溶けて強いアルカリ性を示す硫化物だ。製紙業のクラフトパルプ製造工程や、皮革の脱毛処理、重金属イオンの沈殿除去剤など工業分野で幅広く使われる。",
    model3D: {
      atoms: [
        { type: "Na", x: -2.07, y: -0.67, z: 0.0 },
        { type: "S", x: 0.0, y: 0.65, z: 0.0 },
        { type: "Na", x: 2.07, y: -0.67, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "NaHS",
    formula: "NaHS",
    name: "硫化水素ナトリウム (Sodium Hydrosulfide)",
    geometry: "折れ線構造 (結合角 約90度 / Na-S 2.45 Å, S-H 1.34 Å)",
    signature: "H(S-1)|Na(S-1)|S(H-1,Na-1)",
    desc: "硫化水素の水素1つをナトリウムで置換した酸性塩だ。有機合成におけるチオール合成試薬や、鉱石の浮遊選鉱剤、廃水中の重金属処理剤として利用される。",
    model3D: {
      atoms: [
        { type: "Na", x: -2.38, y: -0.08, z: 0.0 },
        { type: "S", x: 0.0, y: 0.50, z: 0.0 },
        { type: "H", x: 0.32, y: -0.80, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 }
      ]
    }
  },
{
    id: "NaHCO3",
    formula: "NaHCO3",
    name: "炭酸水素ナトリウム (Sodium Bicarbonate)",
    geometry: "平面三角形炭酸骨格 (Na-O-C(=O)-OH)",
    signature: "C(O-1,O-1,O-2)|H(O-1)|Na(O-1)|O(C-1,H-1)|O(C-1,Na-1)|O(C-2)",
    desc: "重曹として広く知られる白色の粉末だ。加熱や酸との反応で二酸化炭素を発生するため、ベーキングパウダーや胃腸薬、掃除用の弱アルカリ洗浄剤として身近に使われる。",
    model3D: {
      atoms: [
        { type: "Na", x: -2.90, y: -0.50, z: 0.0 },
        { type: "O", x: -1.18, y: -0.68, z: 0.0 },
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.22, z: 0.0 },
        { type: "O", x: 1.18, y: -0.68, z: 0.0 },
        { type: "H", x: 1.95, y: -0.10, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "Na2CO3",
    formula: "Na2CO3",
    name: "炭酸ナトリウム (Sodium Carbonate)",
    geometry: "平面三角形炭酸骨格 (Na-O-C(=O)-O-Na)",
    signature: "C(O-1,O-1,O-2)|Na(O-1)|Na(O-1)|O(C-1,Na-1)|O(C-1,Na-1)|O(C-2)",
    desc: "ソーダ灰とも呼ばれる代表的な工業用アルカリだ。水に溶けて強い塩基性を示し、板ガラスの製造原料や洗剤、水軟化剤として世界中で大量に生産されている。",
    model3D: {
      atoms: [
        { type: "Na", x: -2.90, y: -0.50, z: 0.0 },
        { type: "O", x: -1.18, y: -0.68, z: 0.0 },
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.22, z: 0.0 },
        { type: "O", x: 1.18, y: -0.68, z: 0.0 },
        { type: "Na", x: 2.90, y: -0.50, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "NaClO",
    formula: "NaClO",
    name: "次亜塩素酸ナトリウム (Sodium Hypochlorite)",
    geometry: "折れ線構造 (Na-O-Cl / 結合角 約105度)",
    signature: "Cl(O-1)|Na(O-1)|O(Cl-1,Na-1)",
    desc: "塩素系漂白剤や水道水の殺菌剤として利用される酸化剤だ。強力な酸化作用により色素の分解や殺菌を行うが、酸性の洗剤と混ぜると塩素ガスが発生するため注意が必要である。",
    model3D: {
      atoms: [
        { type: "Na", x: -1.60, y: -0.60, z: 0.0 },
        { type: "O", x: 0.0, y: 0.50, z: 0.0 },
        { type: "Cl", x: 1.40, y: -0.45, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "NaCN",
    formula: "NaCN",
    name: "シアン化ナトリウム (Sodium Cyanide)",
    geometry: "直線構造 (Na-C≡N / 三重結合)",
    signature: "C(N-3,Na-1)|N(C-3)|Na(C-1)",
    desc: "青酸ソーダとも呼ばれる白色の結晶だ。金や銀と安定な錯イオンを形成するため鉱業の精錬に用いられるほか、有機合成におけるニトリル化試薬としても知られる。",
    model3D: {
      atoms: [
        { type: "Na", x: -2.20, y: 0.0, z: 0.0 },
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "N", x: 1.16, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 3 }
      ]
    }
  },
  {
    id: "NaNH2",
    formula: "NaNH2",
    name: "ナトリウムアミド (Sodium Amide)",
    geometry: "平面・三角錐型アミド構造 (Na-NH2)",
    signature: "H(N-1)|H(N-1)|N(H-1,H-1,Na-1)|Na(N-1)",
    desc: "アンモニアの水素1つをナトリウムで置換した極めて強い塩基だ。有機化学では末端アルキンの脱プロトン化や、インジゴ染料の工業合成などに利用される。",
    model3D: {
      atoms: [
        { type: "Na", x: -2.15, y: 0.0, z: 0.0 },
        { type: "N", x: 0.0, y: 0.0, z: 0.0 },
        { type: "H", x: 0.55, y: 0.85, z: 0.0 },
        { type: "H", x: 0.55, y: -0.85, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 }
      ]
    }
  },
{
    id: "CH3ONa",
    formula: "CH3ONa",
    name: "ナトリウムメトキシド (Sodium Methoxide)",
    geometry: "四面体メチル基＋アルコキシド構造 (CH3-O-Na)",
    signature: "C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|Na(O-1)|O(C-1,Na-1)",
    desc: "メタノールのヒドロキシ基の水素をナトリウムで置換した強塩基だ。有機合成における脱プロトン化やウィリアムソンエーテル合成、バイオディーゼル製造の触媒として広く用いられる。",
    model3D: {
      atoms: [
        { type: "C", x: -1.42, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Na", x: 1.95, y: 0.0, z: 0.0 },
        { type: "H", x: -1.78, y: 1.03, z: 0.0 },
        { type: "H", x: -1.78, y: -0.51, z: 0.89 },
        { type: "H", x: -1.78, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "C2H5ONa",
    formula: "C2H5ONa",
    name: "ナトリウムエトキシド (Sodium Ethoxide)",
    geometry: "ジグザグ鎖状アルコキシド構造 (CH3-CH2-O-Na)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Na(O-1)|O(C-1,Na-1)",
    desc: "エタノールと金属ナトリウムの反応で得られる代表的なアルコキシド強塩基だ。クライゼン縮合やマロン酸エステル合成など、有機化学の炭素-炭素結合形成反応の定番試薬である。",
    model3D: {
      atoms: [
        { type: "C", x: -2.65, y: -0.50, z: 0.0 },
        { type: "C", x: -1.32, y: 0.25, z: 0.0 },
        { type: "O", x: 0.0, y: -0.25, z: 0.0 },
        { type: "Na", x: 1.90, y: 0.15, z: 0.0 },
        { type: "H", x: -3.48, y: 0.20, z: 0.0 },
        { type: "H", x: -2.72, y: -1.13, z: 0.89 },
        { type: "H", x: -2.72, y: -1.13, z: -0.89 },
        { type: "H", x: -1.25, y: 0.88, z: 0.89 },
        { type: "H", x: -1.25, y: 0.88, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "HCOONa",
    formula: "HCOONa",
    name: "ギ酸ナトリウム (Sodium Formate)",
    geometry: "平面三角形カルボキシラート構造 (H-C(=O)-O-Na)",
    signature: "C(H-1,O-1,O-2)|H(C-1)|Na(O-1)|O(C-1,Na-1)|O(C-2)",
    desc: "最も単純なカルボン酸塩であるギ酸のナトリウム塩だ。皮革のなめし工程や染色助剤、さらに滑走路などで金属を腐食させにくい環境に優しい融雪剤としても利用される。",
    model3D: {
      atoms: [
        { type: "C", x: -0.30, y: 0.0, z: 0.0 },
        { type: "O", x: -0.30, y: 1.22, z: 0.0 },
        { type: "O", x: 0.88, y: -0.68, z: 0.0 },
        { type: "Na", x: 2.65, y: -0.25, z: 0.0 },
        { type: "H", x: -1.25, y: -0.55, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CH3COONa",
    formula: "CH3COONa",
    name: "酢酸ナトリウム (Sodium Acetate)",
    geometry: "四面体メチル基＋平面カルボキシラート構造 (CH3-C(=O)-O-Na)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|Na(O-1)|O(C-1,Na-1)|O(C-2)",
    desc: "酢酸と水酸化ナトリウムの中和で得られる白色結晶だ。過冷却状態から結晶化する際に大きな潜熱を放出するため、繰り返し使えるエコカイロ（ホットパック）の主成分として有名である。",
    model3D: {
      atoms: [
        { type: "C", x: -1.80, y: 0.0, z: 0.0 },
        { type: "C", x: -0.30, y: 0.0, z: 0.0 },
        { type: "O", x: 0.30, y: 1.08, z: 0.0 },
        { type: "O", x: 0.35, y: -1.15, z: 0.0 },
        { type: "Na", x: 2.25, y: -1.15, z: 0.0 },
        { type: "H", x: -2.16, y: 1.03, z: 0.0 },
        { type: "H", x: -2.16, y: -0.51, z: 0.89 },
        { type: "H", x: -2.16, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 1, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 0, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "C6H5ONa",
    formula: "C6H5ONa",
    name: "ナトリウムフェノキシド (Sodium Phenoxide)",
    geometry: "平面芳香環＋フェノキシド構造 (C6H5-O-Na)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Na(O-1)|O(C-1,Na-1)",
    desc: "フェノールと水酸化ナトリウムの中和で生じる塩だ。二酸化炭素と高温高圧で反応させるコルベ・シュミット反応の原料となり、アスピリンの前駆体であるサリチル酸の工業合成に使われる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.70, y: 0.0, z: 0.0 },
        { type: "C", x: 0.0, y: 1.21, z: 0.0 },
        { type: "C", x: -1.40, y: 1.21, z: 0.0 },
        { type: "C", x: -2.10, y: 0.0, z: 0.0 },
        { type: "C", x: -1.40, y: -1.21, z: 0.0 },
        { type: "C", x: 0.0, y: -1.21, z: 0.0 },
        { type: "O", x: 2.06, y: 0.0, z: 0.0 },
        { type: "Na", x: 4.01, y: 0.0, z: 0.0 },
        { type: "H", x: 0.54, y: 2.15, z: 0.0 },
        { type: "H", x: -1.94, y: 2.15, z: 0.0 },
        { type: "H", x: -3.19, y: 0.0, z: 0.0 },
        { type: "H", x: -1.94, y: -2.15, z: 0.0 },
        { type: "H", x: 0.54, y: -2.15, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 }
      ]
    }
  },
  {
    id: "C6H5COONa",
    formula: "C6H5COONa",
    name: "安息香酸ナトリウム (Sodium Benzoate)",
    geometry: "平面芳香環＋カルボキシラート構造 (C6H5-C(=O)-O-Na)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Na(O-1)|O(C-1,Na-1)|O(C-2)",
    desc: "安息香酸のナトリウム塩で、水溶性に優れた白色粉末だ。酸性条件下で強い静菌作用を示すため、清涼飲料水や調味料などの食品保存料として世界中で広く利用されている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.40, y: 0.0, z: 0.0 },
        { type: "C", x: -0.30, y: 1.21, z: 0.0 },
        { type: "C", x: -1.70, y: 1.21, z: 0.0 },
        { type: "C", x: -2.40, y: 0.0, z: 0.0 },
        { type: "C", x: -1.70, y: -1.21, z: 0.0 },
        { type: "C", x: -0.30, y: -1.21, z: 0.0 },
        { type: "C", x: 1.88, y: 0.0, z: 0.0 },
        { type: "O", x: 2.50, y: 1.08, z: 0.0 },
        { type: "O", x: 2.55, y: -1.15, z: 0.0 },
        { type: "Na", x: 4.45, y: -1.15, z: 0.0 },
        { type: "H", x: 0.24, y: 2.15, z: 0.0 },
        { type: "H", x: -2.24, y: 2.15, z: 0.0 },
        { type: "H", x: -3.49, y: 0.0, z: 0.0 },
        { type: "H", x: -2.24, y: -2.15, z: 0.0 },
        { type: "H", x: 0.24, y: -2.15, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 6, to: 8, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 },
        { from: 4, to: 13, order: 1 },
        { from: 5, to: 14, order: 1 }
      ]
    }
  },

{
    id: "MgCl2",
    formula: "MgCl2",
    name: "塩化マグネシウム (Magnesium Chloride)",
    geometry: "直線構造 (結合角 180度 / Mg-Cl 2.18 Å)",
    signature: "Cl(Mg-1)|Cl(Mg-1)|Mg(Cl-1,Cl-1)",
    desc: "海水中に多く含まれ、豆腐を固める「にがり」の主成分として知られる塩だ。金属マグネシウムの電解精錬の原料や、道路の凍結防止剤・防塵剤としても広く使われる。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Cl", x: -2.18, y: 0.0, z: 0.0 },
        { type: "Cl", x: 2.18, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "MgF2",
    formula: "MgF2",
    name: "フッ化マグネシウム (Magnesium Fluoride)",
    geometry: "直線構造 (結合角 180度 / Mg-F 1.77 Å)",
    signature: "F(Mg-1)|F(Mg-1)|Mg(F-1,F-1)",
    desc: "屈折率が低く紫外線から赤外線まで幅広い波長の光を透過する白色結晶だ。カメラレンズや光学機器の反射防止コーティング材（ARコート）として欠かせない材料である。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 0.0, z: 0.0 },
        { type: "F", x: -1.77, y: 0.0, z: 0.0 },
        { type: "F", x: 1.77, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "MgBr2",
    formula: "MgBr2",
    name: "臭化マグネシウム (Magnesium Bromide)",
    geometry: "直線構造 (結合角 180度 / Mg-Br 2.34 Å)",
    signature: "Br(Mg-1)|Br(Mg-1)|Mg(Br-1,Br-1)",
    desc: "吸湿性の高い白色のイオン結晶だ。有機化学では温和なルイス酸触媒として利用されるほか、グリニャール試薬の調製過程や平衡反応（シュレンク平衡）にも深く関わる。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Br", x: -2.34, y: 0.0, z: 0.0 },
        { type: "Br", x: 2.34, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "MgI2",
    formula: "MgI2",
    name: "ヨウ化マグネシウム (Magnesium Iodide)",
    geometry: "直線構造 (結合角 180度 / Mg-I 2.52 Å)",
    signature: "I(Mg-1)|I(Mg-1)|Mg(I-1,I-1)",
    desc: "マグネシウムとヨウ素からなる白色の結晶性粉末だ。水やアルコールによく溶け、有機合成におけるルイス酸試薬や、特定の環化・開環反応の促進剤として用いられる。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 0.0, z: 0.0 },
        { type: "I", x: -2.52, y: 0.0, z: 0.0 },
        { type: "I", x: 2.52, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "MgH2",
    formula: "MgH2",
    name: "水素化マグネシウム (Magnesium Hydride)",
    geometry: "直線構造 (結合角 180度 / Mg-H 1.72 Å)",
    signature: "H(Mg-1)|H(Mg-1)|Mg(H-1,H-1)",
    desc: "重量あたりの水素貯蔵密度が非常に高い金属水素化物だ。加熱によって可逆的に水素を放出・吸収できるため、次世代の水素エネルギー貯蔵材料として研究が進められている。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 0.0, z: 0.0 },
        { type: "H", x: -1.72, y: 0.0, z: 0.0 },
        { type: "H", x: 1.72, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
{
    id: "MgO",
    formula: "MgO",
    name: "酸化マグネシウム (Magnesium Oxide)",
    geometry: "直線構造 (2原子 / Mg=O 1.75 Å)",
    signature: "Mg(O-2)|O(Mg-2)",
    desc: "苦土とも呼ばれる高融点の白色酸化物だ。極めて高い耐熱性を持つため製鉄炉の耐火レンガに使われるほか、穏やかな塩基性を活かして胃薬（制酸剤）や緩下剤にも広く用いられる。",
    model3D: {
      atoms: [
        { type: "Mg", x: -0.875, y: 0.0, z: 0.0 },
        { type: "O", x: 0.875, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }
      ]
    }
  },
  {
    id: "Mg(OH)2",
    formula: "Mg(OH)2",
    name: "水酸化マグネシウム (Magnesium Hydroxide)",
    geometry: "直線構造 (気相モノマー / H-O-Mg-O-H)",
    signature: "H(O-1)|H(O-1)|Mg(O-1,O-1)|O(H-1,Mg-1)|O(H-1,Mg-1)",
    desc: "水に難溶性の白色粉末で、懸濁液は「マグネシア乳」と呼ばれる。加熱すると吸熱分解して水蒸気を放出するため、ハロゲンを含まない安全なプラスチック用難燃剤として重宝される。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.80, y: 0.0, z: 0.0 },
        { type: "O", x: 1.80, y: 0.0, z: 0.0 },
        { type: "H", x: -2.76, y: 0.0, z: 0.0 },
        { type: "H", x: 2.76, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "MgS",
    formula: "MgS",
    name: "硫化マグネシウム (Magnesium Sulfide)",
    geometry: "直線構造 (2原子 / Mg=S 2.14 Å)",
    signature: "Mg(S-2)|S(Mg-2)",
    desc: "マグネシウムと硫黄からなる無機化合物だ。バンドギャップの広い半導体としての性質を持ち、青緑色LEDや蛍光体材料の研究対象となるほか、製鋼工程の脱硫反応でも生成する。",
    model3D: {
      atoms: [
        { type: "Mg", x: -1.07, y: 0.0, z: 0.0 },
        { type: "S", x: 1.07, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }
      ]
    }
  },
  {
    id: "MgO2",
    formula: "MgO2",
    name: "過酸化マグネシウム (Magnesium Peroxide)",
    geometry: "平面3員環構造 (Mg-O-O ペルオキシ環)",
    signature: "Mg(O-1,O-1)|O(Mg-1,O-1)|O(Mg-1,O-1)",
    desc: "水と反応してゆっくりと酸素を放出する無臭の白色粉末だ。持続的な酸素供給源として、土壌や地下水のバイオレメディエーション（微生物による浄化）や養殖池の酸素補給に使われる。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 1.25, z: 0.0 },
        { type: "O", x: -0.745, y: -0.50, z: 0.0 },
        { type: "O", x: 0.745, y: -0.50, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "MgCO3",
    formula: "MgCO3",
    name: "炭酸マグネシウム (Magnesium Carbonate)",
    geometry: "平面4員環炭酸塩構造 (Mg-O-C(=O)-O-)",
    signature: "C(O-1,O-1,O-2)|Mg(O-1,O-1)|O(C-1,Mg-1)|O(C-1,Mg-1)|O(C-2)",
    desc: "天然には菱苦土鉱（マグネサイト）として産出する白色粉末だ。吸湿性と摩擦調整作用に優れるため、体操競技やボルダリング、ウェイトリフティングの滑り止めチョークとして定番である。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.30, z: 0.0 },
        { type: "O", x: 0.0, y: 1.52, z: 0.0 },
        { type: "O", x: -1.12, y: -0.45, z: 0.0 },
        { type: "O", x: 1.12, y: -0.45, z: 0.0 },
        { type: "Mg", x: 0.0, y: -1.95, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "Mg(CN)2",
    formula: "Mg(CN)2",
    name: "シアン化マグネシウム (Magnesium Cyanide)",
    geometry: "直線構造 (N≡C-Mg-C≡N / 三重結合)",
    signature: "C(Mg-1,N-3)|C(Mg-1,N-3)|Mg(C-1,C-1)|N(C-3)|N(C-3)",
    desc: "マグネシウムに2つのシアノ基が結合した直線型分子だ。水や酸と反応してシアン化水素を生じる強い毒性を持つため厳重な管理が必要だが、無機錯体化学の基準構造として知られる。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: -2.05, y: 0.0, z: 0.0 },
        { type: "N", x: -3.21, y: 0.0, z: 0.0 },
        { type: "C", x: 2.05, y: 0.0, z: 0.0 },
        { type: "N", x: 3.21, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 3 },
        { from: 0, to: 3, order: 1 },
        { from: 3, to: 4, order: 3 }
      ]
    }
  },
{
    id: "CH3MgBr",
    formula: "CH3MgBr",
    name: "臭化メチルマグネシウム (Methylmagnesium Bromide)",
    geometry: "四面体メチル基＋直線Mg-Br構造 (CH3-Mg-Br)",
    signature: "Br(Mg-1)|C(H-1,H-1,H-1,Mg-1)|H(C-1)|H(C-1)|H(C-1)|Mg(Br-1,C-1)",
    desc: "最も代表的なグリニャール試薬だ。炭素-マグネシウム結合の強い分極によりメチル基が求核剤として働き、カルボニル化合物と反応して新しい炭素-炭素結合を形成する。",
    model3D: {
      atoms: [
        { type: "C", x: -2.10, y: 0.0, z: 0.0 },
        { type: "Mg", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Br", x: 2.34, y: 0.0, z: 0.0 },
        { type: "H", x: -2.46, y: 1.03, z: 0.0 },
        { type: "H", x: -2.46, y: -0.51, z: 0.89 },
        { type: "H", x: -2.46, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "CH3MgCl",
    formula: "CH3MgCl",
    name: "塩化メチルマグネシウム (Methylmagnesium Chloride)",
    geometry: "四面体メチル基＋直線Mg-Cl構造 (CH3-Mg-Cl)",
    signature: "C(H-1,H-1,H-1,Mg-1)|Cl(Mg-1)|H(C-1)|H(C-1)|H(C-1)|Mg(C-1,Cl-1)",
    desc: "塩素を含むメチル系グリニャール試薬だ。臭化メチルマグネシウムと同様に強力な求核剤・強塩基として機能し、工業的な医薬品や香料の合成で広く利用される。",
    model3D: {
      atoms: [
        { type: "C", x: -2.10, y: 0.0, z: 0.0 },
        { type: "Mg", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Cl", x: 2.18, y: 0.0, z: 0.0 },
        { type: "H", x: -2.46, y: 1.03, z: 0.0 },
        { type: "H", x: -2.46, y: -0.51, z: 0.89 },
        { type: "H", x: -2.46, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "C2H5MgBr",
    formula: "C2H5MgBr",
    name: "臭化エチルマグネシウム (Ethylmagnesium Bromide)",
    geometry: "ジグザグエチル鎖＋直線Mg-Br構造 (CH3-CH2-Mg-Br)",
    signature: "Br(Mg-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,Mg-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Mg(Br-1,C-1)",
    desc: "ブロモエタンと金属マグネシウムから容易に調製できる定番のグリニャール試薬だ。有機合成の実験室において、エチル基の導入や強塩基としての脱プロトン化に頻用される。",
    model3D: {
      atoms: [
        { type: "C", x: -3.20, y: -0.55, z: 0.0 },
        { type: "C", x: -1.85, y: 0.15, z: 0.0 },
        { type: "Mg", x: 0.15, y: 0.0, z: 0.0 },
        { type: "Br", x: 2.49, y: -0.15, z: 0.0 },
        { type: "H", x: -4.02, y: 0.16, z: 0.0 },
        { type: "H", x: -3.28, y: -1.18, z: 0.89 },
        { type: "H", x: -3.28, y: -1.18, z: -0.89 },
        { type: "H", x: -1.78, y: 0.78, z: 0.89 },
        { type: "H", x: -1.78, y: 0.78, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "C6H5MgBr",
    formula: "C6H5MgBr",
    name: "臭化フェニルマグネシウム (Phenylmagnesium Bromide)",
    geometry: "平面芳香環＋直線Mg-Br構造 (C6H5-Mg-Br)",
    signature: "Br(Mg-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,Mg-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Mg(Br-1,C-1)",
    desc: "ブロモベンゼンとマグネシウムから得られる芳香族グリニャール試薬だ。ベンゼン環（フェニル基）を直接アルデヒドやケトンへ付加でき、トリフェニルメタノールなどの合成に用いられる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.40, y: 0.0, z: 0.0 },
        { type: "C", x: -1.10, y: 1.21, z: 0.0 },
        { type: "C", x: -2.50, y: 1.21, z: 0.0 },
        { type: "C", x: -3.20, y: 0.0, z: 0.0 },
        { type: "C", x: -2.50, y: -1.21, z: 0.0 },
        { type: "C", x: -1.10, y: -1.21, z: 0.0 },
        { type: "Mg", x: 1.70, y: 0.0, z: 0.0 },
        { type: "Br", x: 4.04, y: 0.0, z: 0.0 },
        { type: "H", x: -0.56, y: 2.15, z: 0.0 },
        { type: "H", x: -3.04, y: 2.15, z: 0.0 },
        { type: "H", x: -4.29, y: 0.0, z: 0.0 },
        { type: "H", x: -3.04, y: -2.15, z: 0.0 },
        { type: "H", x: -0.56, y: -2.15, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 }
      ]
    }
  },
  {
    id: "Mg(CH3)2",
    formula: "Mg(CH3)2",
    name: "ジメチルマグネシウム (Dimethylmagnesium)",
    geometry: "直線C-Mg-C骨格＋両端四面体メチル基 (CH3-Mg-CH3)",
    signature: "C(H-1,H-1,H-1,Mg-1)|C(H-1,H-1,H-1,Mg-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Mg(C-1,C-1)",
    desc: "マグネシウムに2つのメチル基が結合した対称な有機金属化合物だ。グリニャール試薬の溶液中でシュレンク平衡によって生成し、ハロゲンを含まない強力なメチル化剤として機能する。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: -2.10, y: 0.0, z: 0.0 },
        { type: "C", x: 2.10, y: 0.0, z: 0.0 },
        { type: "H", x: -2.46, y: 1.03, z: 0.0 },
        { type: "H", x: -2.46, y: -0.51, z: 0.89 },
        { type: "H", x: -2.46, y: -0.51, z: -0.89 },
        { type: "H", x: 2.46, y: -1.03, z: 0.0 },
        { type: "H", x: 2.46, y: 0.51, z: 0.89 },
        { type: "H", x: 2.46, y: 0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "Mg(OCH3)2",
    formula: "Mg(OCH3)2",
    name: "マグネシウムメトキシド (Magnesium Methoxide)",
    geometry: "対称アルコキシド構造 (CH3-O-Mg-O-CH3)",
    signature: "C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Mg(O-1,O-1)|O(C-1,Mg-1)|O(C-1,Mg-1)",
    desc: "金属マグネシウムとメタノールの反応で得られる金属アルコキシドだ。有機合成の縮合触媒として使われるほか、古い酸性紙の劣化を防ぐ脱酸処理剤としても文化財保存に利用される。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.85, y: 0.0, z: 0.0 },
        { type: "O", x: 1.85, y: 0.0, z: 0.0 },
        { type: "C", x: -3.27, y: 0.0, z: 0.0 },
        { type: "C", x: 3.27, y: 0.0, z: 0.0 },
        { type: "H", x: -3.63, y: 1.03, z: 0.0 },
        { type: "H", x: -3.63, y: -0.51, z: 0.89 },
        { type: "H", x: -3.63, y: -0.51, z: -0.89 },
        { type: "H", x: 3.63, y: -1.03, z: 0.0 },
        { type: "H", x: 3.63, y: 0.51, z: 0.89 },
        { type: "H", x: 3.63, y: 0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 }
      ]
    }
  },
{
    id: "CaCl2",
    formula: "CaCl2",
    name: "塩化カルシウム (Calcium Chloride)",
    geometry: "直線構造 (結合角 180度 / Ca-Cl 2.51 Å)",
    signature: "Ca(Cl-1,Cl-1)|Cl(Ca-1)|Cl(Ca-1)",
    desc: "極めて高い吸湿性・潮解性を持つ白色の塩だ。押入れ用の除湿剤や実験室の乾燥剤、さらに水に溶ける際の発熱と凝固点降下を活かした道路の融雪剤として広く使われる。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Cl", x: -2.51, y: 0.0, z: 0.0 },
        { type: "Cl", x: 2.51, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "CaF2",
    formula: "CaF2",
    name: "フッ化カルシウム (Calcium Fluoride)",
    geometry: "直線構造 (結合角 180度 / Ca-F 2.10 Å)",
    signature: "Ca(F-1,F-1)|F(Ca-1)|F(Ca-1)",
    desc: "天然には蛍石（フローライト）として産出する鉱物だ。異常部分分散という優れた光学特性を持つため、高級カメラレンズや天体望遠鏡の色収差を補正するレンズ材料として重宝される。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 0.0, z: 0.0 },
        { type: "F", x: -2.10, y: 0.0, z: 0.0 },
        { type: "F", x: 2.10, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "CaBr2",
    formula: "CaBr2",
    name: "臭化カルシウム (Calcium Bromide)",
    geometry: "直線構造 (結合角 180度 / Ca-Br 2.67 Å)",
    signature: "Br(Ca-1)|Br(Ca-1)|Ca(Br-1,Br-1)",
    desc: "水によく溶けて高密度の水溶液を作る吸湿性の白色粉末だ。主に石油・天然ガス採掘時の坑井制御用ブライン（高比重塩水）や、難燃剤・写真材料の原料として利用される。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Br", x: -2.67, y: 0.0, z: 0.0 },
        { type: "Br", x: 2.67, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "CaI2",
    formula: "CaI2",
    name: "ヨウ化カルシウム (Calcium Iodide)",
    geometry: "直線構造 (結合角 180度 / Ca-I 2.88 Å)",
    signature: "Ca(I-1,I-1)|I(Ca-1)|I(Ca-1)",
    desc: "空気中の水分や二酸化炭素を吸収しやすい無色のイオン結晶だ。写真工業の増感剤や特殊なシンチレーター結晶の母体材料、無機合成のヨウ素源として用いられる。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 0.0, z: 0.0 },
        { type: "I", x: -2.88, y: 0.0, z: 0.0 },
        { type: "I", x: 2.88, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "CaH2",
    formula: "CaH2",
    name: "水素化カルシウム (Calcium Hydride)",
    geometry: "直線構造 (結合角 180度 / Ca-H 2.05 Å)",
    signature: "Ca(H-1,H-1)|H(Ca-1)|H(Ca-1)",
    desc: "水と反応して水素ガスを発生する灰白色の金属水素化物だ。有機化学の実験室において、アミンや炭化水素などの溶媒から微量の水分を除去する強力な乾燥剤として定番である。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 0.0, z: 0.0 },
        { type: "H", x: -2.05, y: 0.0, z: 0.0 },
        { type: "H", x: 2.05, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
{
    id: "CaO",
    formula: "CaO",
    name: "酸化カルシウム (Calcium Oxide)",
    geometry: "直線構造 (2原子 / Ca=O 1.82 Å)",
    signature: "Ca(O-2)|O(Ca-2)",
    desc: "生石灰とも呼ばれる白色の塩基性酸化物だ。水と反応すると強い発熱を伴って水酸化カルシウムになる性質を活かし、海苔の乾燥剤や駅弁の発熱ユニット、製鉄の脱リン剤として広く使われる。",
    model3D: {
      atoms: [
        { type: "Ca", x: -0.91, y: 0.0, z: 0.0 },
        { type: "O", x: 0.91, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }
      ]
    }
  },
   {
    id: "CaS",
    formula: "CaS",
    name: "硫化カルシウム (Calcium Sulfide)",
    geometry: "直線構造 (2原子 / Ca=S 2.32 Å)",
    signature: "Ca(S-2)|S(Ca-2)",
    desc: "カルシウムと硫黄からなる淡黄色の無機化合物だ。微量の重金属を添加すると強い蓄光性（リン光）を示すため、古くから夜光塗料や蛍光体の母体材料として研究されてきた。",
    model3D: {
      atoms: [
        { type: "Ca", x: -1.16, y: 0.0, z: 0.0 },
        { type: "S", x: 1.16, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }
      ]
    }
  },
  {
    id: "CaO2",
    formula: "CaO2",
    name: "過酸化カルシウム (Calcium Peroxide)",
    geometry: "平面3員環構造 (Ca-O-O ペルオキシ環)",
    signature: "Ca(O-1,O-1)|O(Ca-1,O-1)|O(Ca-1,O-1)",
    desc: "水と接触すると穏やかに酸素を発生し続ける白色粉末だ。水田の稲の種もみコーティング（酸素供給）や、養殖池の水質改善、土壌浄化用の酸素発生剤として利用される。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 1.50, z: 0.0 },
        { type: "O", x: -0.745, y: -0.50, z: 0.0 },
        { type: "O", x: 0.745, y: -0.50, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "CaCO3",
    formula: "CaCO3",
    name: "炭酸カルシウム (Calcium Carbonate)",
    geometry: "平面4員環炭酸塩構造 (Ca-O-C(=O)-O-)",
    signature: "C(O-1,O-1,O-2)|Ca(O-1,O-1)|O(C-1,Ca-1)|O(C-1,Ca-1)|O(C-2)",
    desc: "石灰石、大理石、貝殻、卵の殻などの主成分として自然界に極めて豊富に存在する。セメントやガラスの原料、紙の填料、チョークなど産業と生活のあらゆる場面を支えている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.35, z: 0.0 },
        { type: "O", x: 0.0, y: 1.57, z: 0.0 },
        { type: "O", x: -1.12, y: -0.40, z: 0.0 },
        { type: "O", x: 1.12, y: -0.40, z: 0.0 },
        { type: "Ca", x: 0.0, y: -2.25, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CaC2",
    formula: "CaC2",
    name: "炭化カルシウム (Calcium Carbide)",
    geometry: "平面3員環構造 (Ca と C≡C の環状結合)",
    signature: "C(C-3,Ca-1)|C(C-3,Ca-1)|Ca(C-1,C-1)",
    desc: "カーバイドの名で知られる工業原料だ。水と反応して可燃性のアセチレンガスを発生するため、かつては鉱山や夜店のカーバイドランプに使われ、現在も製鉄の脱硫剤や化学合成に用いられる。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 1.65, z: 0.0 },
        { type: "C", x: -0.60, y: -0.55, z: 0.0 },
        { type: "C", x: 0.60, y: -0.55, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 2, order: 3 }
      ]
    }
  },
  {
    id: "Ca(CN)2",
    formula: "Ca(CN)2",
    name: "シアン化カルシウム (Calcium Cyanide)",
    geometry: "直線構造 (N≡C-Ca-C≡N / 三重結合)",
    signature: "C(Ca-1,N-3)|C(Ca-1,N-3)|Ca(C-1,C-1)|N(C-3)|N(C-3)",
    desc: "黒色シアン化物とも呼ばれる無機塩だ。金鉱石から金を浸出・回収するシアン化法（青化法）において、シアン化ナトリウムの代替試薬として鉱業分野で利用される。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: -2.35, y: 0.0, z: 0.0 },
        { type: "N", x: -3.51, y: 0.0, z: 0.0 },
        { type: "C", x: 2.35, y: 0.0, z: 0.0 },
        { type: "N", x: 3.51, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 3 },
        { from: 0, to: 3, order: 1 },
        { from: 3, to: 4, order: 3 }
      ]
    }
  },
{
    id: "Ca(HCOO)2",
    formula: "Ca(HCOO)2",
    name: "ギ酸カルシウム (Calcium Formate)",
    geometry: "対称カルボキシラート構造 (H-C(=O)-O-Ca-O-C(=O)-H)",
    signature: "C(H-1,O-1,O-2)|C(H-1,O-1,O-2)|Ca(O-1,O-1)|H(C-1)|H(C-1)|O(C-1,Ca-1)|O(C-1,Ca-1)|O(C-2)|O(C-2)",
    desc: "ギ酸のカルシウム塩で、白色の結晶性粉末だ。セメントの硬化を促進するコンクリート混和剤として建設分野で広く使われるほか、家畜用飼料の保存料や酸性化剤としても利用される。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -2.10, y: 0.0, z: 0.0 },
        { type: "O", x: 2.10, y: 0.0, z: 0.0 },
        { type: "C", x: -3.28, y: 0.68, z: 0.0 },
        { type: "C", x: 3.28, y: -0.68, z: 0.0 },
        { type: "O", x: -3.28, y: 1.90, z: 0.0 },
        { type: "O", x: 3.28, y: -1.90, z: 0.0 },
        { type: "H", x: -4.23, y: 0.13, z: 0.0 },
        { type: "H", x: 4.23, y: -0.13, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 2 },
        { from: 4, to: 6, order: 2 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "Ca(CH3COO)2",
    formula: "Ca(CH3COO)2",
    name: "酢酸カルシウム (Calcium Acetate)",
    geometry: "対称アセタート構造 (CH3-C(=O)-O-Ca-O-C(=O)-CH3)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|C(C-1,O-1,O-2)|Ca(O-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,Ca-1)|O(C-1,Ca-1)|O(C-2)|O(C-2)",
    desc: "酢酸のカルシウム塩だ。食品の安定剤やカルシウム強化剤として使われるほか、医療分野では腎不全患者の血中リン濃度を下げるリン吸着薬としても利用されている。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -2.10, y: 0.0, z: 0.0 },
        { type: "O", x: 2.10, y: 0.0, z: 0.0 },
        { type: "C", x: -3.28, y: 0.68, z: 0.0 },
        { type: "C", x: 3.28, y: -0.68, z: 0.0 },
        { type: "O", x: -3.28, y: 1.90, z: 0.0 },
        { type: "O", x: 3.28, y: -1.90, z: 0.0 },
        { type: "C", x: -4.58, y: -0.07, z: 0.0 },
        { type: "C", x: 4.58, y: 0.07, z: 0.0 },
        { type: "H", x: -5.42, y: 0.63, z: 0.0 },
        { type: "H", x: -4.64, y: -0.70, z: 0.89 },
        { type: "H", x: -4.64, y: -0.70, z: -0.89 },
        { type: "H", x: 5.42, y: -0.63, z: 0.0 },
        { type: "H", x: 4.64, y: 0.70, z: 0.89 },
        { type: "H", x: 4.64, y: 0.70, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 2 },
        { from: 4, to: 6, order: 2 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 7, to: 9, order: 1 },
        { from: 7, to: 10, order: 1 },
        { from: 7, to: 11, order: 1 },
        { from: 8, to: 12, order: 1 },
        { from: 8, to: 13, order: 1 },
        { from: 8, to: 14, order: 1 }
      ]
    }
  },
  {
    id: "Ca(OCH3)2",
    formula: "Ca(OCH3)2",
    name: "カルシウムメトキシド (Calcium Methoxide)",
    geometry: "対称アルコキシド構造 (CH3-O-Ca-O-CH3)",
    signature: "C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|Ca(O-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,Ca-1)|O(C-1,Ca-1)",
    desc: "金属カルシウムとメタノールの反応で得られる白色の金属アルコキシドだ。植物油からバイオディーゼル燃料を製造する際の固体塩基触媒として、再利用性の高さから注目されている。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -2.10, y: 0.0, z: 0.0 },
        { type: "O", x: 2.10, y: 0.0, z: 0.0 },
        { type: "C", x: -3.52, y: 0.0, z: 0.0 },
        { type: "C", x: 3.52, y: 0.0, z: 0.0 },
        { type: "H", x: -3.88, y: 1.03, z: 0.0 },
        { type: "H", x: -3.88, y: -0.51, z: 0.89 },
        { type: "H", x: -3.88, y: -0.51, z: -0.89 },
        { type: "H", x: 3.88, y: -1.03, z: 0.0 },
        { type: "H", x: 3.88, y: 0.51, z: 0.89 },
        { type: "H", x: 3.88, y: 0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 }
      ]
    }
  },
{
    id: "AlCl3",
    formula: "AlCl3",
    name: "塩化アルミニウム (Aluminum Chloride)",
    geometry: "平面三角形構造 (結合角 120度 / Al-Cl 2.06 Å)",
    signature: "Al(Cl-1,Cl-1,Cl-1)|Cl(Al-1)|Cl(Al-1)|Cl(Al-1)",
    desc: "アルミニウムと塩素からなる代表的なルイス酸だ。有機化学におけるフリーデル・クラフツ反応（芳香環のアルキル化・アシル化）の定番触媒として、石油化学や医薬品合成で広く用いられる。",
    model3D: {
      atoms: [
        { type: "Al", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Cl", x: 0.0, y: 2.06, z: 0.0 },
        { type: "Cl", x: -1.78, y: -1.03, z: 0.0 },
        { type: "Cl", x: 1.78, y: -1.03, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "AlF3",
    formula: "AlF3",
    name: "フッ化アルミニウム (Aluminum Fluoride)",
    geometry: "平面三角形構造 (結合角 120度 / Al-F 1.63 Å)",
    signature: "Al(F-1,F-1,F-1)|F(Al-1)|F(Al-1)|F(Al-1)",
    desc: "高い熱的安定性を持つ白色の無機化合物だ。アルミニウムを工業生産するホール・エルー法において、氷晶石の融点を下げて電解効率を高める重要な添加剤として不可欠である。",
    model3D: {
      atoms: [
        { type: "Al", x: 0.0, y: 0.0, z: 0.0 },
        { type: "F", x: 0.0, y: 1.63, z: 0.0 },
        { type: "F", x: -1.41, y: -0.82, z: 0.0 },
        { type: "F", x: 1.41, y: -0.82, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "AlBr3",
    formula: "AlBr3",
    name: "臭化アルミニウム (Aluminum Bromide)",
    geometry: "平面三角形構造 (結合角 120度 / Al-Br 2.22 Å)",
    signature: "Al(Br-1,Br-1,Br-1)|Br(Al-1)|Br(Al-1)|Br(Al-1)",
    desc: "塩化アルミニウムよりもさらに強いルイス酸性を示す試薬だ。有機溶媒への溶解性が高いため、低温でのフリーデル・クラフツ反応や炭化水素の異性化触媒として利用される。",
    model3D: {
      atoms: [
        { type: "Al", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Br", x: 0.0, y: 2.22, z: 0.0 },
        { type: "Br", x: -1.92, y: -1.11, z: 0.0 },
        { type: "Br", x: 1.92, y: -1.11, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "AlI3",
    formula: "AlI3",
    name: "ヨウ化アルミニウム (Aluminum Iodide)",
    geometry: "平面三角形構造 (結合角 120度 / Al-I 2.45 Å)",
    signature: "Al(I-1,I-1,I-1)|I(Al-1)|I(Al-1)|I(Al-1)",
    desc: "金属アルミニウムとヨウ素の直接反応で得られる強いルイス酸だ。有機合成では特定のエーテル結合やエステル結合を選択的に開裂させる脱保護試薬として使われる。",
    model3D: {
      atoms: [
        { type: "Al", x: 0.0, y: 0.0, z: 0.0 },
        { type: "I", x: 0.0, y: 2.45, z: 0.0 },
        { type: "I", x: -2.12, y: -1.23, z: 0.0 },
        { type: "I", x: 2.12, y: -1.23, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "AlH3",
    formula: "AlH3",
    name: "水素化アルミニウム (Aluminum Hydride)",
    geometry: "平面三角形構造 (結合角 120度 / Al-H 1.58 Å)",
    signature: "Al(H-1,H-1,H-1)|H(Al-1)|H(Al-1)|H(Al-1)",
    desc: "アランとも呼ばれるアルミニウムの水素化物だ。高い水素含有率と強力な還元作用を持ち、有機合成における選択的還元剤や、ロケット推進剤・水素貯蔵材料として研究されている。",
    model3D: {
      atoms: [
        { type: "Al", x: 0.0, y: 0.0, z: 0.0 },
        { type: "H", x: 0.0, y: 1.58, z: 0.0 },
        { type: "H", x: -1.37, y: -0.79, z: 0.0 },
        { type: "H", x: 1.37, y: -0.79, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
{
    id: "Al2O3",
    formula: "Al2O3",
    name: "酸化アルミニウム (Aluminum Oxide)",
    geometry: "対称直線架橋構造 (O=Al-O-Al=O / Al-O 1.68 Å)",
    signature: "Al(O-1,O-2)|Al(O-1,O-2)|O(Al-1,Al-1)|O(Al-2)|O(Al-2)",
    desc: "アルミナとも呼ばれる高硬度・高融点の白色酸化物だ。天然の単結晶はコランダムと呼ばれ、微量の不純物を含むとルビーやサファイアになるほか、研磨剤やセラミックス原料として広く使われる。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Al", x: -1.68, y: 0.0, z: 0.0 },
        { type: "Al", x: 1.68, y: 0.0, z: 0.0 },
        { type: "O", x: -3.28, y: 0.0, z: 0.0 },
        { type: "O", x: 3.28, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 2 },
        { from: 2, to: 4, order: 2 }
      ]
    }
  },
    {
    id: "Al2S3",
    formula: "Al2S3",
    name: "硫化アルミニウム (Aluminum Sulfide)",
    geometry: "対称直線架橋構造 (S=Al-S-Al=S / Al-S 2.15 Å)",
    signature: "Al(S-1,S-2)|Al(S-1,S-2)|S(Al-1,Al-1)|S(Al-2)|S(Al-2)",
    desc: "アルミニウムと硫黄の高温反応で得られる灰白色の固体だ。水分に対して非常に敏感で、空気中の湿気や水と速やかに加水分解して水酸化アルミニウムと硫化水素を生成する。",
    model3D: {
      atoms: [
        { type: "S", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Al", x: -2.15, y: 0.0, z: 0.0 },
        { type: "Al", x: 2.15, y: 0.0, z: 0.0 },
        { type: "S", x: -4.15, y: 0.0, z: 0.0 },
        { type: "S", x: 4.15, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 2 },
        { from: 2, to: 4, order: 2 }
      ]
    }
  },
  {
    id: "AlN",
    formula: "AlN",
    name: "窒化アルミニウム (Aluminum Nitride)",
    geometry: "直線構造 (2原子 / Al≡N 1.79 Å)",
    signature: "Al(N-3)|N(Al-3)",
    desc: "電気絶縁体でありながら金属に匹敵する極めて高い熱伝導率を持つセラミックス材料だ。その特殊な物性から、パワー半導体や高出力LEDの放熱基板・ヒートシンク材料として重宝される。",
    model3D: {
      atoms: [
        { type: "Al", x: -0.895, y: 0.0, z: 0.0 },
        { type: "N", x: 0.895, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 3 }
      ]
    }
  },
  {
    id: "AlP",
    formula: "AlP",
    name: "リン化アルミニウム (Aluminum Phosphide)",
    geometry: "直線構造 (2原子 / Al≡P 2.10 Å)",
    signature: "Al(P-3)|P(Al-3)",
    desc: "III-V族のワイドギャップ半導体材料として知られる無機化合物だ。他のIII-V族半導体と混晶を作ることで発光ダイオード（LED）などの光電子デバイス材料に応用される。",
    model3D: {
      atoms: [
        { type: "Al", x: -1.05, y: 0.0, z: 0.0 },
        { type: "P", x: 1.05, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 3 }
      ]
    }
  },
{
    id: "Al(CH3)3",
    formula: "Al(CH3)3",
    name: "トリメチルアルミニウム (Trimethylaluminum)",
    geometry: "平面三角形Al-C3骨格＋四面体メチル基 (Al(-CH3)3)",
    signature: "Al(C-1,C-1,C-1)|C(Al-1,H-1,H-1,H-1)|C(Al-1,H-1,H-1,H-1)|C(Al-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "最も基本的な有機アルミニウム化合物だ。空気や水と激しく反応する自然発火性を持つが、半導体製造における原子層堆積（ALD）法で高品質なアルミナ薄膜を形成するための重要な前駆体として使われる。",
    model3D: {
      atoms: [
        { type: "Al", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: 0.0, y: 1.96, z: 0.0 },
        { type: "C", x: -1.70, y: -0.98, z: 0.0 },
        { type: "C", x: 1.70, y: -0.98, z: 0.0 },
        { type: "H", x: 1.03, y: 2.32, z: 0.0 },
        { type: "H", x: -0.51, y: 2.32, z: 0.89 },
        { type: "H", x: -0.51, y: 2.32, z: -0.89 },
        { type: "H", x: -2.52, y: -0.27, z: 0.0 },
        { type: "H", x: -1.75, y: -1.61, z: 0.89 },
        { type: "H", x: -1.75, y: -1.61, z: -0.89 },
        { type: "H", x: 2.52, y: -0.27, z: 0.0 },
        { type: "H", x: 1.75, y: -1.61, z: 0.89 },
        { type: "H", x: 1.75, y: -1.61, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 }
      ]
    }
  },
  {
    id: "Al(C2H5)3",
    formula: "Al(C2H5)3",
    name: "トリエチルアルミニウム (Triethylaluminum)",
    geometry: "平面三角形Al-C3骨格＋エチル鎖 (Al(-CH2-CH3)3)",
    signature: "Al(C-1,C-1,C-1)|C(Al-1,C-1,H-1,H-1)|C(Al-1,C-1,H-1,H-1)|C(Al-1,C-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "ポリエチレンやポリプロピレンを工業生産するチーグラー・ナッタ触媒の助触媒として不可欠な有機金属化合物だ。現代のプラスチック産業を支える基礎試薬の一つである。",
    model3D: {
      atoms: [
        { type: "Al", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: 0.0, y: 1.96, z: 0.0 },
        { type: "C", x: 1.32, y: 2.72, z: 0.0 },
        { type: "C", x: -1.70, y: -0.98, z: 0.0 },
        { type: "C", x: -3.02, y: -0.22, z: 0.0 },
        { type: "C", x: 1.70, y: -0.98, z: 0.0 },
        { type: "C", x: 1.70, y: -2.50, z: 0.0 },
        { type: "H", x: -0.54, y: 2.27, z: 0.89 },
        { type: "H", x: -0.54, y: 2.27, z: -0.89 },
        { type: "H", x: 1.32, y: 3.81, z: 0.0 },
        { type: "H", x: 1.86, y: 2.41, z: 0.89 },
        { type: "H", x: 1.86, y: 2.41, z: -0.89 },
        { type: "H", x: -1.70, y: -1.61, z: 0.89 },
        { type: "H", x: -1.70, y: -1.61, z: -0.89 },
        { type: "H", x: -3.96, y: -0.76, z: 0.0 },
        { type: "H", x: -3.02, y: 0.41, z: 0.89 },
        { type: "H", x: -3.02, y: 0.41, z: -0.89 },
        { type: "H", x: 2.24, y: -0.67, z: 0.89 },
        { type: "H", x: 2.24, y: -0.67, z: -0.89 },
        { type: "H", x: 2.64, y: -3.04, z: 0.0 },
        { type: "H", x: 1.16, y: -2.81, z: 0.89 },
        { type: "H", x: 1.16, y: -2.81, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 },
        { from: 4, to: 14, order: 1 },
        { from: 4, to: 15, order: 1 },
        { from: 4, to: 16, order: 1 },
        { from: 5, to: 17, order: 1 },
        { from: 5, to: 18, order: 1 },
        { from: 6, to: 19, order: 1 },
        { from: 6, to: 20, order: 1 },
        { from: 6, to: 21, order: 1 }
      ]
    }
  },
  {
    id: "Al(CH3)2Cl",
    formula: "Al(CH3)2Cl",
    name: "塩化ジメチルアルミニウム (Dimethylaluminum Chloride)",
    geometry: "平面三角形構造 (Al(CH3)2Cl)",
    signature: "Al(C-1,C-1,Cl-1)|C(Al-1,H-1,H-1,H-1)|C(Al-1,H-1,H-1,H-1)|Cl(Al-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "トリメチルアルミニウムのメチル基1つを塩素に置き換えた有機金属試薬だ。適度なルイス酸性と求核性を併せ持ち、有機合成におけるエン反応やディールス・アルダー反応の触媒として利用される。",
    model3D: {
      atoms: [
        { type: "Al", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Cl", x: 0.0, y: 2.06, z: 0.0 },
        { type: "C", x: -1.70, y: -0.98, z: 0.0 },
        { type: "C", x: 1.70, y: -0.98, z: 0.0 },
        { type: "H", x: -2.52, y: -0.27, z: 0.0 },
        { type: "H", x: -1.75, y: -1.61, z: 0.89 },
        { type: "H", x: -1.75, y: -1.61, z: -0.89 },
        { type: "H", x: 2.52, y: -0.27, z: 0.0 },
        { type: "H", x: 1.75, y: -1.61, z: 0.89 },
        { type: "H", x: 1.75, y: -1.61, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 }
      ]
    }
  },
  {
    id: "Al(OCH3)3",
    formula: "Al(OCH3)3",
    name: "アルミニウムメトキシド (Aluminum Methoxide)",
    geometry: "平面三角形アルコキシド構造 (Al(-O-CH3)3)",
    signature: "Al(O-1,O-1,O-1)|C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(Al-1,C-1)|O(Al-1,C-1)|O(Al-1,C-1)",
    desc: "アルミニウムに3つのメトキシ基が結合した金属アルコキシドだ。加水分解と重縮合を制御するゾル・ゲル法において、高純度なアルミナ薄膜や多孔質セラミックスの出発原料として用いられる。",
    model3D: {
      atoms: [
        { type: "Al", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.72, z: 0.0 },
        { type: "C", x: 1.23, y: 2.43, z: 0.0 },
        { type: "O", x: -1.49, y: -0.86, z: 0.0 },
        { type: "C", x: -2.72, y: -0.15, z: 0.0 },
        { type: "O", x: 1.49, y: -0.86, z: 0.0 },
        { type: "C", x: 1.49, y: -2.28, z: 0.0 },
        { type: "H", x: 1.23, y: 3.52, z: 0.0 },
        { type: "H", x: 1.77, y: 2.12, z: 0.89 },
        { type: "H", x: 1.77, y: 2.12, z: -0.89 },
        { type: "H", x: -3.66, y: -0.69, z: 0.0 },
        { type: "H", x: -2.72, y: 0.48, z: 0.89 },
        { type: "H", x: -2.72, y: 0.48, z: -0.89 },
        { type: "H", x: 2.43, y: -2.82, z: 0.0 },
        { type: "H", x: 0.95, y: -2.59, z: 0.89 },
        { type: "H", x: 0.95, y: -2.59, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 6, to: 15, order: 1 }
      ]
    }
  },
  {
    id: "Al(OC2H5)3",
    formula: "Al(OC2H5)3",
    name: "アルミニウムエトキシド (Aluminum Ethoxide)",
    geometry: "平面三角形アルコキシド構造 (Al(-O-CH2-CH3)3)",
    signature: "Al(O-1,O-1,O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(Al-1,C-1)|O(Al-1,C-1)|O(Al-1,C-1)",
    desc: "アルミニウムのエトキシド塩だ。アルデヒド2分子からエステルを合成するティシチェンコ反応や、ケトンを選択的にアルコールへ還元する反応の触媒として有機化学で広く知られる。",
    model3D: {
      atoms: [
        { type: "Al", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.72, z: 0.0 },
        { type: "C", x: 1.23, y: 2.43, z: 0.0 },
        { type: "C", x: 1.23, y: 3.95, z: 0.0 },
        { type: "O", x: -1.49, y: -0.86, z: 0.0 },
        { type: "C", x: -2.72, y: -0.15, z: 0.0 },
        { type: "C", x: -4.04, y: -0.91, z: 0.0 },
        { type: "O", x: 1.49, y: -0.86, z: 0.0 },
        { type: "C", x: 1.49, y: -2.28, z: 0.0 },
        { type: "C", x: 2.81, y: -3.04, z: 0.0 },
        { type: "H", x: 1.77, y: 2.12, z: 0.89 },
        { type: "H", x: 1.77, y: 2.12, z: -0.89 },
        { type: "H", x: 2.17, y: 4.49, z: 0.0 },
        { type: "H", x: 0.69, y: 4.26, z: 0.89 },
        { type: "H", x: 0.69, y: 4.26, z: -0.89 },
        { type: "H", x: -2.72, y: 0.48, z: 0.89 },
        { type: "H", x: -2.72, y: 0.48, z: -0.89 },
        { type: "H", x: -4.98, y: -0.37, z: 0.0 },
        { type: "H", x: -4.04, y: -1.54, z: 0.89 },
        { type: "H", x: -4.04, y: -1.54, z: -0.89 },
        { type: "H", x: 0.95, y: -2.59, z: 0.89 },
        { type: "H", x: 0.95, y: -2.59, z: -0.89 },
        { type: "H", x: 2.81, y: -4.13, z: 0.0 },
        { type: "H", x: 3.35, y: -2.73, z: 0.89 },
        { type: "H", x: 3.35, y: -2.73, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 0, to: 7, order: 1 },
        { from: 7, to: 8, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 },
        { from: 3, to: 14, order: 1 },
        { from: 5, to: 15, order: 1 },
        { from: 5, to: 16, order: 1 },
        { from: 6, to: 17, order: 1 },
        { from: 6, to: 18, order: 1 },
        { from: 6, to: 19, order: 1 },
        { from: 8, to: 20, order: 1 },
        { from: 8, to: 21, order: 1 },
        { from: 9, to: 22, order: 1 },
        { from: 9, to: 23, order: 1 },
        { from: 9, to: 24, order: 1 }
      ]
    }
  },
{
    id: "LiH",
    formula: "LiH",
    name: "水素化リチウム (Lithium Hydride)",
    geometry: "直線構造 (2原子 / Li-H 1.60 Å)",
    signature: "H(Li-1)|Li(H-1)",
    desc: "最も軽い金属水素化物だ。水と激しく反応して大量の水素ガスを発生させる性質を持ち、携帯用の水素発生剤や有機合成の還元剤、さらには原子炉の中性子遮蔽材としても利用される。",
    model3D: {
      atoms: [
        { type: "Li", x: -0.80, y: 0.0, z: 0.0 },
        { type: "H", x: 0.80, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "LiF",
    formula: "LiF",
    name: "フッ化リチウム (Lithium Fluoride)",
    geometry: "直線構造 (2原子 / Li-F 1.56 Å)",
    signature: "F(Li-1)|Li(F-1)",
    desc: "紫外線から赤外線まで極めて広い波長域の光を透過する無色のイオン結晶だ。その優れた光学特性から真空紫外線用のレンズやプリズム、さらに放射線量を測定する熱ルミネッセンス線量計（TLD）の素子に使われる。",
    model3D: {
      atoms: [
        { type: "Li", x: -0.78, y: 0.0, z: 0.0 },
        { type: "F", x: 0.78, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "LiCl",
    formula: "LiCl",
    name: "塩化リチウム (Lithium Chloride)",
    geometry: "直線構造 (2原子 / Li-Cl 2.02 Å)",
    signature: "Cl(Li-1)|Li(Cl-1)",
    desc: "極めて強い吸湿性（潮解性）を持つ白色の塩だ。空気中の水分を効率よく吸収するため業務用デシカント除湿機のローターに用いられるほか、金属リチウムを溶融塩電解で製造する際の原料にもなる。",
    model3D: {
      atoms: [
        { type: "Li", x: -1.01, y: 0.0, z: 0.0 },
        { type: "Cl", x: 1.01, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "LiBr",
    formula: "LiBr",
    name: "臭化リチウム (Lithium Bromide)",
    geometry: "直線構造 (2原子 / Li-Br 2.17 Å)",
    signature: "Br(Li-1)|Li(Br-1)",
    desc: "塩化リチウムと同様に非常に強い吸湿性を持つハロゲン化リチウムだ。水蒸気を吸収する性質を活かして、フロンを使わない大型ビルの吸収式冷凍機・空調システムの吸収液として広く利用されている。",
    model3D: {
      atoms: [
        { type: "Li", x: -1.085, y: 0.0, z: 0.0 },
        { type: "Br", x: 1.085, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "LiI",
    formula: "LiI",
    name: "ヨウ化リチウム (Lithium Iodide)",
    geometry: "直線構造 (2原子 / Li-I 2.39 Å)",
    signature: "I(Li-1)|Li(I-1)",
    desc: "高いイオン伝導性を持つハロゲン化リチウムだ。長寿命・高信頼性が求められる心臓ペースメーカー用の固体電解質電池に採用されてきた歴史があり、高温電池や有機合成の試薬としても活躍する。",
    model3D: {
      atoms: [
        { type: "Li", x: -1.195, y: 0.0, z: 0.0 },
        { type: "I", x: 1.195, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
{
    id: "Li2O",
    formula: "Li2O",
    name: "酸化リチウム (Lithium Oxide)",
    geometry: "直線構造 (Li-O-Li / Li-O 1.60 Å)",
    signature: "Li(O-1)|Li(O-1)|O(Li-1,Li-1)",
    desc: "金属リチウムを酸素中で燃焼させると生成する白色の塩基性酸化物だ。低膨張ガラスやセラミックスの融剤として用いられるほか、核融合炉でトリチウムを増殖するブランケット材料の候補としても研究されている。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Li", x: -1.60, y: 0.0, z: 0.0 },
        { type: "Li", x: 1.60, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "LiOH",
    formula: "LiOH",
    name: "水酸化リチウム (Lithium Hydroxide)",
    geometry: "直線構造 (Li-O-H / Li-O 1.58 Å)",
    signature: "H(O-1)|Li(O-1)|O(H-1,Li-1)",
    desc: "軽量でありながら単位質量あたりの二酸化炭素吸収能力が極めて高い強塩基だ。宇宙船や潜水艦の生命維持装置におけるCO2除去剤として活躍し、リチウムイオン電池正極材の原料としても重要である。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Li", x: -1.58, y: 0.0, z: 0.0 },
        { type: "H", x: 0.96, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "Li2S",
    formula: "Li2S",
    name: "硫化リチウム (Lithium Sulfide)",
    geometry: "直線構造 (Li-S-Li / Li-S 2.05 Å)",
    signature: "Li(S-1)|Li(S-1)|S(Li-1,Li-1)",
    desc: "次世代の全固体リチウムイオン電池における硫化物系固体電解質の主要原料であり、高エネルギー密度を誇るリチウム硫黄電池の放電生成物としても注目される無機化合物だ。",
    model3D: {
      atoms: [
        { type: "S", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Li", x: -2.05, y: 0.0, z: 0.0 },
        { type: "Li", x: 2.05, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "Li3N",
    formula: "Li3N",
    name: "窒化リチウム (Lithium Nitride)",
    geometry: "平面三角形構造 (N(-Li)3 / Li-N 1.76 Å)",
    signature: "Li(N-1)|Li(N-1)|Li(N-1)|N(Li-1,Li-1,Li-1)",
    desc: "アルカリ金属の中で唯一、室温でも窒素ガスと直接反応して生成する赤褐色の安定な窒化物だ。高いリチウムイオン伝導性を示し、水素吸蔵材料や固体電解質の研究対象として知られる。",
    model3D: {
      atoms: [
        { type: "N", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Li", x: 0.0, y: 1.76, z: 0.0 },
        { type: "Li", x: -1.52, y: -0.88, z: 0.0 },
        { type: "Li", x: 1.52, y: -0.88, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "Li2CO3",
    formula: "Li2CO3",
    name: "炭酸リチウム (Lithium Carbonate)",
    geometry: "平面炭酸骨格構造 (O=C(-O-Li)2)",
    signature: "C(O-1,O-1,O-2)|Li(O-1)|Li(O-1)|O(C-1,Li-1)|O(C-1,Li-1)|O(C-2)",
    desc: "リチウムイオン電池の正極材料を製造するための最も基礎的な原料であり、現代の電動化社会を支える重要物質だ。耐熱ガラスの添加剤や、医療分野では双極性障害の気分安定薬としても用いられる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.22, z: 0.0 },
        { type: "O", x: -1.16, y: -0.67, z: 0.0 },
        { type: "O", x: 1.16, y: -0.67, z: 0.0 },
        { type: "Li", x: -2.65, y: -0.05, z: 0.0 },
        { type: "Li", x: 2.65, y: -0.05, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 }
      ]
    }
  },
{
    id: "CH3Li",
    formula: "CH3Li",
    name: "メチルリチウム (Methyllithium)",
    geometry: "四面体構造 (Li-CH3 / C-Li 2.00 Å)",
    signature: "C(H-1,H-1,H-1,Li-1)|H(C-1)|H(C-1)|H(C-1)|Li(C-1)",
    desc: "最も単純な有機リチウム試薬だ。炭素-リチウム結合が強く分極しているため極めて高い求核性と強塩基性を持ち、有機合成でメチル基を導入する際の定番試薬として活躍する。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Li", x: -2.00, y: 0.0, z: 0.0 },
        { type: "H", x: 0.36, y: 1.03, z: 0.0 },
        { type: "H", x: 0.36, y: -0.51, z: 0.89 },
        { type: "H", x: 0.36, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "C2H5Li",
    formula: "C2H5Li",
    name: "エチルリチウム (Ethyllithium)",
    geometry: "四面体鎖状構造 (Li-CH2-CH3)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,Li-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Li(C-1)",
    desc: "エチル基にリチウムが直接結合した有機金属化合物だ。高い反応性を持ち、合成ゴムや機能性ポリマーを製造するアニオン重合の開始剤や有機合成試薬として利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: 1.32, y: 0.76, z: 0.0 },
        { type: "Li", x: -1.73, y: 1.00, z: 0.0 },
        { type: "H", x: 0.0, y: -0.63, z: 0.89 },
        { type: "H", x: 0.0, y: -0.63, z: -0.89 },
        { type: "H", x: 2.18, y: 0.10, z: 0.0 },
        { type: "H", x: 1.37, y: 1.39, z: 0.89 },
        { type: "H", x: 1.37, y: 1.39, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "C4H9Li",
    formula: "C4H9Li",
    name: "n-ブチルリチウム (n-Butyllithium)",
    geometry: "ジグザグ炭素鎖＋末端Li (Li-(CH2)3-CH3)",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,C-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,Li-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Li(C-1)",
    desc: "有機化学の研究室や工場で最も広く使われる超強塩基・有機リチウム試薬だ。スチレン・ブタジエンゴム（SBR）の工業的重合開始剤として大量に消費されるほか、医薬品合成の脱プロトン化に欠かせない。",
    model3D: {
      atoms: [
        { type: "C", x: -1.90, y: -0.38, z: 0.0 },
        { type: "C", x: -0.64, y: 0.38, z: 0.0 },
        { type: "C", x: 0.64, y: -0.38, z: 0.0 },
        { type: "C", x: 1.90, y: 0.38, z: 0.0 },
        { type: "Li", x: -3.60, y: 0.62, z: 0.0 },
        { type: "H", x: -1.90, y: -1.01, z: 0.89 },
        { type: "H", x: -1.90, y: -1.01, z: -0.89 },
        { type: "H", x: -0.64, y: 1.01, z: 0.89 },
        { type: "H", x: -0.64, y: 1.01, z: -0.89 },
        { type: "H", x: 0.64, y: -1.01, z: 0.89 },
        { type: "H", x: 0.64, y: -1.01, z: -0.89 },
        { type: "H", x: 2.81, y: -0.22, z: 0.0 },
        { type: "H", x: 1.90, y: 1.01, z: 0.89 },
        { type: "H", x: 1.90, y: 1.01, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 }
      ]
    }
  },
  {
    id: "LiOCH3",
    formula: "LiOCH3",
    name: "リチウムメトキシド (Lithium Methoxide)",
    geometry: "折れ線O骨格＋四面体メチル基 (Li-O-CH3)",
    signature: "C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|Li(O-1)|O(C-1,Li-1)",
    desc: "メタノールの水素をリチウムに置き換えた金属アルコキシドだ。有機合成において穏やかで扱いやすい塩基触媒として、エステル交換反応や縮合反応などに広く利用される。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Li", x: -1.62, y: 0.0, z: 0.0 },
        { type: "C", x: 1.23, y: 0.71, z: 0.0 },
        { type: "H", x: 2.08, y: 0.03, z: 0.0 },
        { type: "H", x: 1.28, y: 1.34, z: 0.89 },
        { type: "H", x: 1.28, y: 1.34, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "CH3COOLi",
    formula: "CH3COOLi",
    name: "酢酸リチウム (Lithium Acetate)",
    geometry: "平面カルボキシ骨格＋メチル基 (CH3-C(=O)-O-Li)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|Li(O-1)|O(C-1,Li-1)|O(C-2)",
    desc: "酢酸のリチウム塩だ。分子生物学の実験において酵母へDNAを導入する形質転換（酢酸リチウム法）の必須試薬として知られ、DNA電気泳動の緩衝液としても使われる。",
    model3D: {
      atoms: [
        { type: "C", x: -1.50, y: 0.0, z: 0.0 },
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.61, y: 1.06, z: 0.0 },
        { type: "O", x: 0.67, y: -1.16, z: 0.0 },
        { type: "Li", x: 2.27, y: -1.16, z: 0.0 },
        { type: "H", x: -1.86, y: 1.03, z: 0.0 },
        { type: "H", x: -1.86, y: -0.51, z: 0.89 },
        { type: "H", x: -1.86, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 1, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 0, to: 7, order: 1 }
      ]
    }
  },

{
    id: "KH",
    formula: "KH",
    name: "水素化カリウム (Potassium Hydride)",
    geometry: "直線構造 (2原子 / K-H 2.24 Å)",
    signature: "H(K-1)|K(H-1)",
    desc: "水素化ナトリウムよりもさらに強力な塩基性を持つ金属水素化物だ。水と極めて激しく反応して水素ガスを発生させるため、通常は鉱油に分散させて保管され、有機合成の脱プロトン化試薬として利用される。",
    model3D: {
      atoms: [
        { type: "K", x: -1.12, y: 0.0, z: 0.0 },
        { type: "H", x: 1.12, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "KF",
    formula: "KF",
    name: "フッ化カリウム (Potassium Fluoride)",
    geometry: "直線構造 (2原子 / K-F 2.17 Å)",
    signature: "F(K-1)|K(F-1)",
    desc: "有機合成において塩素などをフッ素に置き換えるフッ素化剤として広く用いられる無色の塩だ。ガラスのエッチング加工やはんだ付けのフラックス（融剤）の成分としても活躍する。",
    model3D: {
      atoms: [
        { type: "K", x: -1.085, y: 0.0, z: 0.0 },
        { type: "F", x: 1.085, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "KCl",
    formula: "KCl",
    name: "塩化カリウム (Potassium Chloride)",
    geometry: "直線構造 (2原子 / K-Cl 2.67 Å)",
    signature: "Cl(K-1)|K(Cl-1)",
    desc: "植物の生育に不可欠なカリウム肥料の最も主要な原料だ。食塩の代替となる減塩調味料や、医療分野での電解質補給液など、農業から食品・医療まで極めて幅広い用途を持つ。",
    model3D: {
      atoms: [
        { type: "K", x: -1.335, y: 0.0, z: 0.0 },
        { type: "Cl", x: 1.335, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "KBr",
    formula: "KBr",
    name: "臭化カリウム (Potassium Bromide)",
    geometry: "直線構造 (2原子 / K-Br 2.82 Å)",
    signature: "Br(K-1)|K(Br-1)",
    desc: "赤外線をよく透過する性質を持つため、赤外分光法（IR）で固体試料を測定する際のKBr錠剤法のマトリックスとして化学分析に欠かせない。古くは鎮静剤や写真フィルムの現像抑制剤としても使われた。",
    model3D: {
      atoms: [
        { type: "K", x: -1.41, y: 0.0, z: 0.0 },
        { type: "Br", x: 1.41, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "KI",
    formula: "KI",
    name: "ヨウ化カリウム (Potassium Iodide)",
    geometry: "直線構造 (2原子 / K-I 3.05 Å)",
    signature: "I(K-1)|K(I-1)",
    desc: "ヨウ素を水に溶けやすくする性質があり、ヨウ素デンプン反応の試薬（ルゴール液）の調整に必須の塩だ。医療分野では原子力災害時に甲状腺を保護する安定ヨウ素剤としても知られる。",
    model3D: {
      atoms: [
        { type: "K", x: -1.525, y: 0.0, z: 0.0 },
        { type: "I", x: 1.525, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
{
    id: "K2O",
    formula: "K2O",
    name: "酸化カリウム (Potassium Oxide)",
    geometry: "直線構造 (K-O-K / K-O 2.18 Å)",
    signature: "K(O-1)|K(O-1)|O(K-1,K-1)",
    desc: "水と激しく反応して水酸化カリウムを生成する強い塩基性酸化物だ。農業用のカリウム肥料の成分表示では酸化カリウム換算（K2O%）が標準指標として用いられるほか、ガラスや陶磁器の釉薬の原料にもなる。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "K", x: -2.18, y: 0.0, z: 0.0 },
        { type: "K", x: 2.18, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "KOH",
    formula: "KOH",
    name: "水酸化カリウム (Potassium Hydroxide)",
    geometry: "直線構造 (K-O-H / K-O 2.20 Å)",
    signature: "H(O-1)|K(O-1)|O(H-1,K-1)",
    desc: "別名「苛性カリ」と呼ばれる代表的な強塩基だ。水への溶解度とイオン伝導率が非常に高いため、アルカリ乾電池の電解液として広く使われるほか、液体石鹸（カリ石鹸）の製造原料としても欠かせない。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "K", x: -2.20, y: 0.0, z: 0.0 },
        { type: "H", x: 0.96, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "K2S",
    formula: "K2S",
    name: "硫化カリウム (Potassium Sulfide)",
    geometry: "直線構造 (K-S-K / K-S 2.65 Å)",
    signature: "K(S-1)|K(S-1)|S(K-1,K-1)",
    desc: "空気中の水分や酸素と反応しやすい無色〜淡黄色の硫化物だ。金属表面の着色（いぶし銀加工など）や分析化学の試薬として利用される。",
    model3D: {
      atoms: [
        { type: "S", x: 0.0, y: 0.0, z: 0.0 },
        { type: "K", x: -2.65, y: 0.0, z: 0.0 },
        { type: "K", x: 2.65, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "KCN",
    formula: "KCN",
    name: "シアン化カリウム (Potassium Cyanide)",
    geometry: "直線構造 (K-C≡N / K-C 2.50 Å)",
    signature: "C(K-1,N-3)|K(C-1)|N(C-3)",
    desc: "シアン化物イオン（CN-）が金や銀と安定な錯体を形成する性質を持つため、工業分野では鉱石からの金・銀の精錬や貴金属の電気めっきなどに厳重な管理のもとで利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "K", x: -2.50, y: 0.0, z: 0.0 },
        { type: "N", x: 1.16, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 3 }
      ]
    }
  },
  {
    id: "K2CO3",
    formula: "K2CO3",
    name: "炭酸カリウム (Potassium Carbonate)",
    geometry: "平面炭酸骨格構造 (O=C(-O-K)2)",
    signature: "C(O-1,O-1,O-2)|K(O-1)|K(O-1)|O(C-1,K-1)|O(C-1,K-1)|O(C-2)",
    desc: "古くから草木灰（ポタッシュ）の主成分として知られ、英語でカリウムを意味するPotassiumの語源にもなった塩だ。光学ガラスやクリスタルガラスの原料、さらには中華麺のコシを生む「かんすい」の主成分として活躍する。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.22, z: 0.0 },
        { type: "O", x: -1.16, y: -0.67, z: 0.0 },
        { type: "O", x: 1.16, y: -0.67, z: 0.0 },
        { type: "K", x: -3.15, y: 0.15, z: 0.0 },
        { type: "K", x: 3.15, y: 0.15, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 }
      ]
    }
  },
{
    id: "KHCO3",
    formula: "KHCO3",
    name: "炭酸水素カリウム (Potassium Bicarbonate)",
    geometry: "平面炭酸水素骨格 (O=C(-OH)(-OK))",
    signature: "C(O-1,O-1,O-2)|H(O-1)|K(O-1)|O(C-1,H-1)|O(C-1,K-1)|O(C-2)",
    desc: "重曹（炭酸水素ナトリウム）のカリウム版にあたる弱塩基性の塩だ。加熱すると二酸化炭素を放出するため、ナトリウムを控えたい食品の膨張剤や、油火災・電気火災向けの粉末消火剤（パープルK）の主成分として活躍する。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.22, z: 0.0 },
        { type: "O", x: -1.16, y: -0.67, z: 0.0 },
        { type: "O", x: 1.16, y: -0.67, z: 0.0 },
        { type: "H", x: -1.98, y: -0.17, z: 0.0 },
        { type: "K", x: 3.15, y: 0.15, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "HCOOK",
    formula: "HCOOK",
    name: "ギ酸カリウム (Potassium Formate)",
    geometry: "平面カルボキシ骨格 (H-C(=O)-O-K)",
    signature: "C(H-1,O-1,O-2)|H(C-1)|K(O-1)|O(C-1,K-1)|O(C-2)",
    desc: "ギ酸のカリウム塩だ。塩化物イオンを含まず金属腐食性が極めて低いため、寒冷地の空港滑走路で使われる環境に優しい凍結防止剤（融雪剤）や、油田掘削用の高密度ブライン液として広く利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "H", x: -1.09, y: 0.0, z: 0.0 },
        { type: "O", x: 0.61, y: 1.06, z: 0.0 },
        { type: "O", x: 0.67, y: -1.16, z: 0.0 },
        { type: "K", x: 2.85, y: -1.16, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 2 },
        { from: 0, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CH3COOK",
    formula: "CH3COOK",
    name: "酢酸カリウム (Potassium Acetate)",
    geometry: "平面カルボキシ骨格＋メチル基 (CH3-C(=O)-O-K)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|K(O-1)|O(C-1,K-1)|O(C-2)",
    desc: "酢酸のカリウム塩だ。生分解性が高く腐食性も少ないため空港滑走路の凍結防止剤として定番であるほか、厨房の天ぷら油火災を消火する強化液消火剤や、分子生物学のDNA抽出試薬としても欠かせない。",
    model3D: {
      atoms: [
        { type: "C", x: -1.50, y: 0.0, z: 0.0 },
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.61, y: 1.06, z: 0.0 },
        { type: "O", x: 0.67, y: -1.16, z: 0.0 },
        { type: "K", x: 2.85, y: -1.16, z: 0.0 },
        { type: "H", x: -1.86, y: 1.03, z: 0.0 },
        { type: "H", x: -1.86, y: -0.51, z: 0.89 },
        { type: "H", x: -1.86, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 1, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 0, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "KOCH3",
    formula: "KOCH3",
    name: "カリウムメトキシド (Potassium Methoxide)",
    geometry: "折れ線O骨格＋四面体メチル基 (K-O-CH3)",
    signature: "C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|K(O-1)|O(C-1,K-1)",
    desc: "メタノールの水素をカリウムに置き換えた強塩基性のアルコキシドだ。植物油からバイオディーゼル燃料（BDF）を製造するエステル交換反応の工業触媒として高い活性を発揮する。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "K", x: -2.20, y: 0.0, z: 0.0 },
        { type: "C", x: 1.23, y: 0.71, z: 0.0 },
        { type: "H", x: 2.08, y: 0.03, z: 0.0 },
        { type: "H", x: 1.28, y: 1.34, z: 0.89 },
        { type: "H", x: 1.28, y: 1.34, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "KOC2H5",
    formula: "KOC2H5",
    name: "カリウムエトキシド (Potassium Ethoxide)",
    geometry: "折れ線O骨格＋エチル鎖 (K-O-CH2-CH3)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|K(O-1)|O(C-1,K-1)",
    desc: "エタノール由来のカリウムアルコキシドだ。ナトリウムエトキシドよりもさらに強い塩基性を示し、有機合成におけるクライゼン縮合や脱離反応などの強塩基触媒として利用される。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "K", x: -2.20, y: 0.0, z: 0.0 },
        { type: "C", x: 1.23, y: 0.71, z: 0.0 },
        { type: "C", x: 2.55, y: -0.05, z: 0.0 },
        { type: "H", x: 1.23, y: 1.34, z: 0.89 },
        { type: "H", x: 1.23, y: 1.34, z: -0.89 },
        { type: "H", x: 3.49, y: 0.49, z: 0.0 },
        { type: "H", x: 2.55, y: -0.68, z: 0.89 },
        { type: "H", x: 2.55, y: -0.68, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 }
      ]
    }
  },

{
    id: "ZnH2",
    formula: "ZnH2",
    name: "水素化亜鉛 (Zinc Hydride)",
    geometry: "直線構造 (H-Zn-H / Zn-H 1.53 Å)",
    signature: "H(Zn-1)|H(Zn-1)|Zn(H-1,H-1)",
    desc: "亜鉛と水素からなる無色の金属水素化物だ。水や空気と反応してゆっくり水素を発生させる性質を持ち、有機合成における穏やかな還元剤や金属錯体合成の原料として利用される。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 0.0, z: 0.0 },
        { type: "H", x: -1.53, y: 0.0, z: 0.0 },
        { type: "H", x: 1.53, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "ZnF2",
    formula: "ZnF2",
    name: "フッ化亜鉛 (Zinc Fluoride)",
    geometry: "直線構造 (F-Zn-F / Zn-F 1.74 Å)",
    signature: "F(Zn-1)|F(Zn-1)|Zn(F-1,F-1)",
    desc: "他のハロゲン化亜鉛に比べて水に溶けにくく、高い融点を持つイオン性の強い化合物だ。光学ガラスの屈折率調整剤や蛍光体の母材、金属表面のめっき処理剤として使われる。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 0.0, z: 0.0 },
        { type: "F", x: -1.74, y: 0.0, z: 0.0 },
        { type: "F", x: 1.74, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "ZnCl2",
    formula: "ZnCl2",
    name: "塩化亜鉛 (Zinc Chloride)",
    geometry: "直線構造 (Cl-Zn-Cl / Zn-Cl 2.07 Å)",
    signature: "Cl(Zn-1)|Cl(Zn-1)|Zn(Cl-1,Cl-1)",
    desc: "強い吸湿性とルイス酸性を併せ持つ代表的な亜鉛塩だ。マンガン乾電池の電解液や、はんだ付け時の金属酸化膜を除去するフラックス、さらには有機合成の酸触媒として幅広く活躍する。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Cl", x: -2.07, y: 0.0, z: 0.0 },
        { type: "Cl", x: 2.07, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "ZnBr2",
    formula: "ZnBr2",
    name: "臭化亜鉛 (Zinc Bromide)",
    geometry: "直線構造 (Br-Zn-Br / Zn-Br 2.20 Å)",
    signature: "Br(Zn-1)|Br(Zn-1)|Zn(Br-1,Br-1)",
    desc: "水への溶解度が極めて高く、高密度の透明な水溶液を作るハロゲン化亜鉛だ。その高い密度を活かして油田掘削の仕上げ液や、放射線遮蔽用の透明窓液、亜鉛臭素レドックスフロー電池の電解液に用いられる。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Br", x: -2.20, y: 0.0, z: 0.0 },
        { type: "Br", x: 2.20, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "ZnI2",
    formula: "ZnI2",
    name: "ヨウ化亜鉛 (Zinc Iodide)",
    geometry: "直線構造 (I-Zn-I / Zn-I 2.38 Å)",
    signature: "I(Zn-1)|I(Zn-1)|Zn(I-1,I-1)",
    desc: "光に当たると分解してヨウ素を遊離しやすい無色の結晶だ。有機合成におけるルイス酸触媒として用いられるほか、X線撮影の造影剤や電子顕微鏡での生体試料染色試薬としても利用される。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 0.0, z: 0.0 },
        { type: "I", x: -2.38, y: 0.0, z: 0.0 },
        { type: "I", x: 2.38, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
{
    id: "ZnO",
    formula: "ZnO",
    name: "酸化亜鉛 (Zinc Oxide)",
    geometry: "直線構造 (Zn=O / 1.70 Å)",
    signature: "O(Zn-2)|Zn(O-2)",
    desc: "紫外線を強く吸収・散乱する白色の半導体酸化物だ。日焼け止め化粧品や軟膏（亜鉛華軟膏）の主成分として身近であるほか、ゴムの加硫促進剤や透明導電膜・LED材料としても幅広く活躍する。",
    model3D: {
      atoms: [
        { type: "Zn", x: -0.85, y: 0.0, z: 0.0 },
        { type: "O", x: 0.85, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }
      ]
    }
  },
  {
    id: "ZnS",
    formula: "ZnS",
    name: "硫化亜鉛 (Zinc Sulfide)",
    geometry: "直線構造 (Zn=S / 2.05 Å)",
    signature: "S(Zn-2)|Zn(S-2)",
    desc: "閃亜鉛鉱やウルツ鉱の主成分であり、微量の金属を添加することで鮮やかな蛍光や蓄光を発する化合物だ。夜光塗料やブラウン管・X線スクリーンの蛍光体、赤外線光学窓の材料として利用される。",
    model3D: {
      atoms: [
        { type: "Zn", x: -1.025, y: 0.0, z: 0.0 },
        { type: "S", x: 1.025, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }
      ]
    }
  },

  {
    id: "ZnCO3",
    formula: "ZnCO3",
    name: "炭酸亜鉛 (Zinc Carbonate)",
    geometry: "平面キレート環状構造 (O=C(-O-)2Zn)",
    signature: "C(O-1,O-1,O-2)|O(C-1,Zn-1)|O(C-1,Zn-1)|O(C-2)|Zn(O-1,O-1)",
    desc: "自然界では菱亜鉛鉱（スミソナイト）として産出する白色の無機塩だ。皮膚を保護する収れん作用があるためカラミンローションなどの外用薬に配合されるほか、脱硫剤やゴム添加剤としても使われる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.55, z: 0.0 },
        { type: "O", x: 0.0, y: 1.77, z: 0.0 },
        { type: "O", x: -1.14, y: -0.15, z: 0.0 },
        { type: "O", x: 1.14, y: -0.15, z: 0.0 },
        { type: "Zn", x: 0.0, y: -1.65, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "Zn(CN)2",
    formula: "Zn(CN)2",
    name: "シアン化亜鉛 (Zinc Cyanide)",
    geometry: "直線構造 (N≡C-Zn-C≡N)",
    signature: "C(N-3,Zn-1)|C(N-3,Zn-1)|N(C-3)|N(C-3)|Zn(C-1,C-1)",
    desc: "亜鉛めっきの電解浴や有機合成におけるホルミル化反応（ガッターマン反応）の試薬として知られる無機化合物だ。結晶中では温度が上がると収縮する「負の熱膨張」を示す特異な性質でも研究されている。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: -1.90, y: 0.0, z: 0.0 },
        { type: "C", x: 1.90, y: 0.0, z: 0.0 },
        { type: "N", x: -3.06, y: 0.0, z: 0.0 },
        { type: "N", x: 3.06, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 3 },
        { from: 2, to: 4, order: 3 }
      ]
    }
  },
{
    id: "Zn(CH3)2",
    formula: "Zn(CH3)2",
    name: "ジメチル亜鉛 (Dimethylzinc)",
    geometry: "直線Zn中心＋両端メチル基 (CH3-Zn-CH3)",
    signature: "C(H-1,H-1,H-1,Zn-1)|C(H-1,H-1,H-1,Zn-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Zn(C-1,C-1)",
    desc: "空気中で自然発火するほど反応性が高い有機亜鉛化合物だ。半導体製造における有機金属気相成長法（MOCVD）で酸化亜鉛薄膜などを成膜する際の原料や、有機合成のメチル化試薬として利用される。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: -1.93, y: 0.0, z: 0.0 },
        { type: "C", x: 1.93, y: 0.0, z: 0.0 },
        { type: "H", x: -2.29, y: 1.03, z: 0.0 },
        { type: "H", x: -2.29, y: -0.51, z: 0.89 },
        { type: "H", x: -2.29, y: -0.51, z: -0.89 },
        { type: "H", x: 2.29, y: -1.03, z: 0.0 },
        { type: "H", x: 2.29, y: 0.51, z: 0.89 },
        { type: "H", x: 2.29, y: 0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "Zn(C2H5)2",
    formula: "Zn(C2H5)2",
    name: "ジエチル亜鉛 (Diethylzinc)",
    geometry: "直線Zn中心＋両端エチル鎖 (C2H5-Zn-C2H5)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,Zn-1)|C(C-1,H-1,H-1,Zn-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Zn(C-1,C-1)",
    desc: "1848年に世界で初めて合成された有機金属化合物の1つだ。有機合成におけるシモンズ・スミス反応（シクロプロパン環の合成）や不斉付加反応の試薬として重要であり、太陽電池用透明電極の成膜原料にも使われる。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: -1.95, y: 0.0, z: 0.0 },
        { type: "C", x: -2.71, y: 1.32, z: 0.0 },
        { type: "C", x: 1.95, y: 0.0, z: 0.0 },
        { type: "C", x: 2.71, y: -1.32, z: 0.0 },
        { type: "H", x: -2.31, y: -0.54, z: 0.89 },
        { type: "H", x: -2.31, y: -0.54, z: -0.89 },
        { type: "H", x: -3.79, y: 1.18, z: 0.0 },
        { type: "H", x: -2.43, y: 1.91, z: 0.89 },
        { type: "H", x: -2.43, y: 1.91, z: -0.89 },
        { type: "H", x: 2.31, y: 0.54, z: 0.89 },
        { type: "H", x: 2.31, y: 0.54, z: -0.89 },
        { type: "H", x: 3.79, y: -1.18, z: 0.0 },
        { type: "H", x: 2.43, y: -1.91, z: 0.89 },
        { type: "H", x: 2.43, y: -1.91, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 4, to: 13, order: 1 },
        { from: 4, to: 14, order: 1 }
      ]
    }
  },
  {
    id: "Zn(OCH3)2",
    formula: "Zn(OCH3)2",
    name: "亜鉛メトキシド (Zinc Methoxide)",
    geometry: "直線Zn中心＋両端メトキシ基 (CH3-O-Zn-O-CH3)",
    signature: "C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,Zn-1)|O(C-1,Zn-1)|Zn(O-1,O-1)",
    desc: "亜鉛の金属アルコキシドだ。ゾル・ゲル法による高純度な酸化亜鉛ナノ粒子や機能性薄膜の合成前駆体として、材料化学の分野で広く利用される。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.80, y: 0.0, z: 0.0 },
        { type: "O", x: 1.80, y: 0.0, z: 0.0 },
        { type: "C", x: -2.65, y: 1.14, z: 0.0 },
        { type: "C", x: 2.65, y: -1.14, z: 0.0 },
        { type: "H", x: -3.69, y: 0.81, z: 0.0 },
        { type: "H", x: -2.47, y: 1.75, z: 0.89 },
        { type: "H", x: -2.47, y: 1.75, z: -0.89 },
        { type: "H", x: 3.69, y: -0.81, z: 0.0 },
        { type: "H", x: 2.47, y: -1.75, z: 0.89 },
        { type: "H", x: 2.47, y: -1.75, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 }
      ]
    }
  },
  {
    id: "Zn(HCOO)2",
    formula: "Zn(HCOO)2",
    name: "ギ酸亜鉛 (Zinc Formate)",
    geometry: "直線Zn中心＋両端ギ酸基 (H-C(=O)-O-Zn-O-C(=O)-H)",
    signature: "C(H-1,O-1,O-2)|C(H-1,O-1,O-2)|H(C-1)|H(C-1)|O(C-1,Zn-1)|O(C-1,Zn-1)|O(C-2)|O(C-2)|Zn(O-1,O-1)",
    desc: "ギ酸の亜鉛塩だ。繊維の防水加工剤や防腐剤として用いられるほか、熱分解すると高純度の酸化亜鉛が得られるため、触媒や電子材料の前駆体としても注目される。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.85, y: 0.0, z: 0.0 },
        { type: "C", x: -2.65, y: 1.05, z: 0.0 },
        { type: "O", x: -2.15, y: 2.18, z: 0.0 },
        { type: "H", x: -3.74, y: 0.90, z: 0.0 },
        { type: "O", x: 1.85, y: 0.0, z: 0.0 },
        { type: "C", x: 2.65, y: -1.05, z: 0.0 },
        { type: "O", x: 2.15, y: -2.18, z: 0.0 },
        { type: "H", x: 3.74, y: -0.90, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 6, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "Zn(CH3COO)2",
    formula: "Zn(CH3COO)2",
    name: "酢酸亜鉛 (Zinc Acetate)",
    geometry: "直線Zn中心＋両端酢酸基 (CH3-C(=O)-O-Zn-O-C(=O)-CH3)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,Zn-1)|O(C-1,Zn-1)|O(C-2)|O(C-2)|Zn(O-1,O-1)",
    desc: "酢酸の亜鉛塩だ。医療分野では亜鉛欠乏症の治療薬や風邪ののど飴（トローチ）の有効成分として使われ、工業的には木材の防腐剤や金属有機構造体（MOF）合成の出発原料としても重要である。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.85, y: 0.0, z: 0.0 },
        { type: "C", x: -2.65, y: 1.05, z: 0.0 },
        { type: "O", x: -2.15, y: 2.18, z: 0.0 },
        { type: "C", x: -4.15, y: 0.85, z: 0.0 },
        { type: "H", x: -4.60, y: 1.84, z: 0.0 },
        { type: "H", x: -4.48, y: 0.31, z: 0.89 },
        { type: "H", x: -4.48, y: 0.31, z: -0.89 },
        { type: "O", x: 1.85, y: 0.0, z: 0.0 },
        { type: "C", x: 2.65, y: -1.05, z: 0.0 },
        { type: "O", x: 2.15, y: -2.18, z: 0.0 },
        { type: "C", x: 4.15, y: -0.85, z: 0.0 },
        { type: "H", x: 4.60, y: -1.84, z: 0.0 },
        { type: "H", x: 4.48, y: -0.31, z: 0.89 },
        { type: "H", x: 4.48, y: -0.31, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 2, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 4, to: 6, order: 1 },
        { from: 4, to: 7, order: 1 },
        { from: 0, to: 8, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 2 },
        { from: 9, to: 11, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 11, to: 13, order: 1 },
        { from: 11, to: 14, order: 1 }
      ]
    }
  },

{
    id: "AgH",
    formula: "AgH",
    name: "水素化銀 (Silver Hydride)",
    geometry: "直線構造 (2原子 / Ag-H 1.62 Å)",
    signature: "Ag(H-1)|H(Ag-1)",
    desc: "銀と水素からなる二原子分子だ。常温常圧の固体としては不安定で分解しやすいが、高温の気相中や極低温マトリックス中、さらには太陽や恒星の大気スペクトル中にも観測される分子として分光学的に研究されている。",
    model3D: {
      atoms: [
        { type: "Ag", x: -0.81, y: 0.0, z: 0.0 },
        { type: "H", x: 0.81, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "AgF",
    formula: "AgF",
    name: "フッ化銀(I) (Silver(I) Fluoride)",
    geometry: "直線構造 (2原子 / Ag-F 1.98 Å)",
    signature: "Ag(F-1)|F(Ag-1)",
    desc: "他のハロゲン化銀が水にほとんど溶けないのに対し、例外的に水へ極めてよく溶ける性質を持つ銀塩だ。有機合成におけるフッ素化剤として用いられるほか、歯科医療では虫歯の進行を抑える塗布剤としても利用される。",
    model3D: {
      atoms: [
        { type: "Ag", x: -0.99, y: 0.0, z: 0.0 },
        { type: "F", x: 0.99, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "AgCl",
    formula: "AgCl",
    name: "塩化銀 (Silver Chloride)",
    geometry: "直線構造 (2原子 / Ag-Cl 2.28 Å)",
    signature: "Ag(Cl-1)|Cl(Ag-1)",
    desc: "水に極めて溶けにくい白色沈殿として分析化学の塩化物イオン検出に欠かせない化合物だ。光を受けると分解して銀を析出する感光性を持ち、写真印画紙や調光レンズ（フォトクロミックレンズ）、pH測定用の参照電極に広く使われる。",
    model3D: {
      atoms: [
        { type: "Ag", x: -1.14, y: 0.0, z: 0.0 },
        { type: "Cl", x: 1.14, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "AgBr",
    formula: "AgBr",
    name: "臭化銀 (Silver Bromide)",
    geometry: "直線構造 (2原子 / Ag-Br 2.39 Å)",
    signature: "Ag(Br-1)|Br(Ag-1)",
    desc: "ハロゲン化銀の中でも特に優れた感光性を持つ淡黄色の結晶だ。銀塩写真フィルムの感光乳剤の主成分として写真史を支えてきた物質であり、赤外線を透過する光学材料としても利用される。",
    model3D: {
      atoms: [
        { type: "Ag", x: -1.195, y: 0.0, z: 0.0 },
        { type: "Br", x: 1.195, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "AgI",
    formula: "AgI",
    name: "ヨウ化銀 (Silver Iodide)",
    geometry: "直線構造 (2原子 / Ag-I 2.54 Å)",
    signature: "Ag(I-1)|I(Ag-1)",
    desc: "結晶構造が氷と非常によく似ているため、雲の中に散布して氷晶の核を作る「人工降雨（クラウドシーディング）」の薬剤として有名な黄色の塩だ。高温相では極めて高い銀イオン伝導性を示す超イオン伝導体としても知られる。",
    model3D: {
      atoms: [
        { type: "Ag", x: -1.27, y: 0.0, z: 0.0 },
        { type: "I", x: 1.27, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
{
    id: "Ag2O",
    formula: "Ag2O",
    name: "酸化銀(I) (Silver(I) Oxide)",
    geometry: "直線/折れ線O中心構造 (Ag-O-Ag / Ag-O 2.05 Å)",
    signature: "Ag(O-1)|Ag(O-1)|O(Ag-1,Ag-1)",
    desc: "暗褐色の固体で、小型の酸化銀ボタン電池の正極活物質として広く利用される化合物だ。穏やかな酸化剤や有機合成の触媒としても使われ、加熱すると約200℃以上で銀と酸素に分解する。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Ag", x: -2.05, y: 0.0, z: 0.0 },
        { type: "Ag", x: 2.05, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "Ag2S",
    formula: "Ag2S",
    name: "硫化銀(I) (Silver(I) Sulfide)",
    geometry: "直線/折れ線S中心構造 (Ag-S-Ag / Ag-S 2.45 Å)",
    signature: "Ag(S-1)|Ag(S-1)|S(Ag-1,Ag-1)",
    desc: "銀製品が空気中の微量な硫化水素などと反応して黒ずむときの主成分となる黒色の硫化物だ。自然界では輝銀鉱（アキャンサイト）として産出し、写真乳剤の感光核形成やイオン選択性電極の材料としても知られる。",
    model3D: {
      atoms: [
        { type: "S", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Ag", x: -2.45, y: 0.0, z: 0.0 },
        { type: "Ag", x: 2.45, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "Ag2CO3",
    formula: "Ag2CO3",
    name: "炭酸銀 (Silver Carbonate)",
    geometry: "平面炭酸骨格構造 (O=C(-O-Ag)2)",
    signature: "Ag(O-1)|Ag(O-1)|C(O-1,O-1,O-2)|O(Ag-1,C-1)|O(Ag-1,C-1)|O(C-2)",
    desc: "淡黄色の粉末で、光や熱に対して敏感な炭酸塩だ。有機合成においてはアルコールをアルデヒドやケトンへ酸化するフェチゾン試薬の成分や、カップリング反応の試薬として利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.22, z: 0.0 },
        { type: "O", x: -1.16, y: -0.67, z: 0.0 },
        { type: "O", x: 1.16, y: -0.67, z: 0.0 },
        { type: "Ag", x: -3.05, y: 0.10, z: 0.0 },
        { type: "Ag", x: 3.05, y: 0.10, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "AgCN",
    formula: "AgCN",
    name: "シアン化銀 (Silver Cyanide)",
    geometry: "直線構造 (Ag-C≡N / Ag-C 2.06 Å)",
    signature: "Ag(C-1)|C(Ag-1,N-3)|N(C-3)",
    desc: "銀イオン水溶液にシアン化物イオンを加えると生じる白色の沈殿だ。銀めっき浴の調製や、ハロゲン化アルキルをイソニトリルへ変換する有機合成の試薬として利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Ag", x: -2.06, y: 0.0, z: 0.0 },
        { type: "N", x: 1.16, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 3 }
      ]
    }
  },
  {
    id: "AgOCN",
    formula: "AgOCN",
    name: "シアン酸銀 (Silver Cyanate)",
    geometry: "折れ線O骨格構造 (Ag-O-C≡N)",
    signature: "Ag(O-1)|C(N-3,O-1)|N(C-3)|O(Ag-1,C-1)",
    desc: "シアン酸の銀塩だ。1828年にフリードリヒ・ヴェーラーがシアン酸アンモニウム（異性体）から尿素を合成し、無機物から有機物が作られることを示した近代有機化学の転換点とも深く関わる化合物群の一角である。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Ag", x: -2.05, y: 0.0, z: 0.0 },
        { type: "C", x: 1.38, y: 0.0, z: 0.0 },
        { type: "N", x: 2.54, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 3 }
      ]
    }
  },
{
    id: "HCOOAg",
    formula: "HCOOAg",
    name: "ギ酸銀 (Silver Formate)",
    geometry: "平面カルボキシ骨格 (H-C(=O)-O-Ag)",
    signature: "Ag(O-1)|C(H-1,O-1,O-2)|H(C-1)|O(Ag-1,C-1)|O(C-2)",
    desc: "ギ酸の銀塩だ。光や加熱によって金属銀と二酸化炭素・水素へ分解しやすい性質を持ち、銀鏡反応のモデル系や導電性銀ペースト・微細銀パターンの前駆体として研究・利用される。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "H", x: -1.09, y: 0.0, z: 0.0 },
        { type: "O", x: 0.61, y: 1.06, z: 0.0 },
        { type: "O", x: 0.67, y: -1.16, z: 0.0 },
        { type: "Ag", x: 2.72, y: -1.16, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 2 },
        { from: 0, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CH3COOAg",
    formula: "CH3COOAg",
    name: "酢酸銀 (Silver Acetate)",
    geometry: "平面カルボキシ骨格＋メチル基 (CH3-C(=O)-O-Ag)",
    signature: "Ag(O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,O-1,O-2)|H(C-1)|H(C-1)|H(C-1)|O(Ag-1,C-1)|O(C-2)",
    desc: "酢酸の銀塩だ。有機合成における脱ハロゲン化や炭素-炭素結合形成反応の試薬として利用されるほか、ハロゲン化銀の除去や分析化学の試薬としても使われる白色の結晶性粉末だ。",
    model3D: {
      atoms: [
        { type: "C", x: -1.50, y: 0.0, z: 0.0 },
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.61, y: 1.06, z: 0.0 },
        { type: "O", x: 0.67, y: -1.16, z: 0.0 },
        { type: "Ag", x: 2.72, y: -1.16, z: 0.0 },
        { type: "H", x: -1.86, y: 1.03, z: 0.0 },
        { type: "H", x: -1.86, y: -0.51, z: 0.89 },
        { type: "H", x: -1.86, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 1, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 0, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "AgOCH3",
    formula: "AgOCH3",
    name: "銀メトキシド (Silver Methoxide)",
    geometry: "折れ線O骨格＋四面体メチル基 (Ag-O-CH3)",
    signature: "Ag(O-1)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|O(Ag-1,C-1)",
    desc: "メタノール由来の銀アルコキシドだ。有機合成における触媒や銀含有材料の前駆体として扱われ、銀-酸素結合の反応性を活かした錯体化学・材料化学の研究対象となる。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Ag", x: -2.05, y: 0.0, z: 0.0 },
        { type: "C", x: 1.23, y: 0.71, z: 0.0 },
        { type: "H", x: 2.08, y: 0.03, z: 0.0 },
        { type: "H", x: 1.28, y: 1.34, z: 0.89 },
        { type: "H", x: 1.28, y: 1.34, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "AgOC2H5",
    formula: "AgOC2H5",
    name: "銀エトキシド (Silver Ethoxide)",
    geometry: "折れ線O骨格＋エチル鎖 (Ag-O-CH2-CH3)",
    signature: "Ag(O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(Ag-1,C-1)",
    desc: "エタノールと銀成分から得られる銀アルコキシドだ。有機金属化学や薄膜形成プロセスにおける前駆体として検討されるほか、アルコキシド骨格の比較対象として有用な化合物である。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Ag", x: -2.05, y: 0.0, z: 0.0 },
        { type: "C", x: 1.23, y: 0.71, z: 0.0 },
        { type: "C", x: 2.55, y: -0.05, z: 0.0 },
        { type: "H", x: 1.23, y: 1.34, z: 0.89 },
        { type: "H", x: 1.23, y: 1.34, z: -0.89 },
        { type: "H", x: 3.49, y: 0.49, z: 0.0 },
        { type: "H", x: 2.55, y: -0.68, z: 0.89 },
        { type: "H", x: 2.55, y: -0.68, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "C2H5Ag",
    formula: "C2H5Ag",
    name: "エチル銀 (Ethylsilver)",
    geometry: "四面体鎖状構造 (Ag-CH2-CH3)",
    signature: "Ag(C-1)|C(Ag-1,C-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "エチル基が銀原子に直接結合した単純な有機銀化合物だ。熱的安定性が低く分解しやすい特性を持つため、有機金属化合物の安定性や結合解離の挙動を学ぶうえで興味深い分子である。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: 1.32, y: 0.76, z: 0.0 },
        { type: "Ag", x: -2.06, y: 0.0, z: 0.0 },
        { type: "H", x: 0.0, y: -0.63, z: 0.89 },
        { type: "H", x: 0.0, y: -0.63, z: -0.89 },
        { type: "H", x: 2.18, y: 0.10, z: 0.0 },
        { type: "H", x: 1.37, y: 1.39, z: 0.89 },
        { type: "H", x: 1.37, y: 1.39, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 }
      ]
    }
  },
{
    id: "TiH4",
    formula: "TiH4",
    name: "水素化チタン(IV) (Titanium(IV) Hydride)",
    geometry: "四面体構造 (Ti-H / 1.71 Å)",
    signature: "H(Ti-1)|H(Ti-1)|H(Ti-1)|H(Ti-1)|Ti(H-1,H-1,H-1,H-1)",
    desc: "4価のチタン原子に4つの水素が結合した基本の水素化物だ。金属チタンの水素貯蔵や水素化関連の文脈とも結びつきやすく、4価の結合手の広がりを直感的に確かめられる分子である。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.0, y: 0.0, z: 0.0 },
        { type: "H", x: 0.99, y: 0.99, z: 0.99 },
        { type: "H", x: -0.99, y: -0.99, z: 0.99 },
        { type: "H", x: -0.99, y: 0.99, z: -0.99 },
        { type: "H", x: 0.99, y: -0.99, z: -0.99 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "TiF4",
    formula: "TiF4",
    name: "フッ化チタン(IV) (Titanium(IV) Fluoride)",
    geometry: "四面体構造 (Ti-F / 1.75 Å)",
    signature: "F(Ti-1)|F(Ti-1)|F(Ti-1)|F(Ti-1)|Ti(F-1,F-1,F-1,F-1)",
    desc: "吸湿性の高い白色固体で、強いルイス酸性を示す4価のフッ化物だ。有機合成におけるフッ素導入や重合・反応の触媒、特殊光学ガラスやフッ化物材料の原料として扱われる。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.0, y: 0.0, z: 0.0 },
        { type: "F", x: 1.01, y: 1.01, z: 1.01 },
        { type: "F", x: -1.01, y: -1.01, z: 1.01 },
        { type: "F", x: -1.01, y: 1.01, z: -1.01 },
        { type: "F", x: 1.01, y: -1.01, z: -1.01 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "TiCl4",
    formula: "TiCl4",
    name: "四塩化チタン (Titanium(IV) Tetrachloride)",
    geometry: "四面体構造 (Ti-Cl / 2.17 Å)",
    signature: "Cl(Ti-1)|Cl(Ti-1)|Cl(Ti-1)|Cl(Ti-1)|Ti(Cl-1,Cl-1,Cl-1,Cl-1)",
    desc: "金属チタン精錬の重要な中間体であり、湿った空気中で白煙を生じる代表的な4価塩化物だ。チーグラー・ナッタ系触媒の成分や有機合成のルイス酸試薬、酸化チタン顔料の出発原料としても広く利用される。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Cl", x: 1.25, y: 1.25, z: 1.25 },
        { type: "Cl", x: -1.25, y: -1.25, z: 1.25 },
        { type: "Cl", x: -1.25, y: 1.25, z: -1.25 },
        { type: "Cl", x: 1.25, y: -1.25, z: -1.25 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "TiO2",
    formula: "TiO2",
    name: "酸化チタン(IV) (Titanium(IV) Oxide)",
    geometry: "直線構造 (O=Ti=O / Ti=O 1.62 Å)",
    signature: "O(Ti-2)|O(Ti-2)|Ti(O-2,O-2)",
    desc: "非常に高い屈折率と隠蔽力を持ち、白色顔料の王道として塗料・プラスチック・紙・化粧品などに広く使われる酸化物だ。紫外線を受けると強い酸化力を示す光触媒としても有名である。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.62, y: 0.0, z: 0.0 },
        { type: "O", x: 1.62, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 2 }
      ]
    }
  },
  {
    id: "TiS2",
    formula: "TiS2",
    name: "二硫化チタン (Titanium(IV) Disulfide)",
    geometry: "直線構造 (S=Ti=S / Ti=S 2.08 Å)",
    signature: "S(Ti-2)|S(Ti-2)|Ti(S-2,S-2)",
    desc: "層状構造と電気伝導性を併せ持つ4価の硫化物だ。リチウムイオン電池や固体電池の電極材料研究、さらには潤滑や機能性材料の文脈でも注目される化合物である。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.0, y: 0.0, z: 0.0 },
        { type: "S", x: -2.08, y: 0.0, z: 0.0 },
        { type: "S", x: 2.08, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 2 }
      ]
    }
  },
{
    id: "Ti(OH)4",
    formula: "Ti(OH)4",
    name: "水酸化チタン(IV) (Titanium(IV) Hydroxide)",
    geometry: "四面体Ti中心＋ヒドロキシ基 (Ti(-OH)4)",
    signature: "H(O-1)|H(O-1)|H(O-1)|H(O-1)|O(H-1,Ti-1)|O(H-1,Ti-1)|O(H-1,Ti-1)|O(H-1,Ti-1)|Ti(O-1,O-1,O-1,O-1)",
    desc: "4価のチタン原子に4つのヒドロキシ基が結びついた含水酸化物・水酸化物モデルだ。加水分解や脱水縮合を経て酸化チタン網目へ変化する前駆体イメージを掴みやすい分子である。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 1.05, y: 1.05, z: 1.05 },
        { type: "O", x: -1.05, y: -1.05, z: 1.05 },
        { type: "O", x: -1.05, y: 1.05, z: -1.05 },
        { type: "O", x: 1.05, y: -1.05, z: -1.05 },
        { type: "H", x: 1.65, y: 1.65, z: 0.45 },
        { type: "H", x: -1.65, y: -1.65, z: 0.45 },
        { type: "H", x: -1.65, y: 1.65, z: -0.45 },
        { type: "H", x: 1.65, y: -1.65, z: -0.45 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "Ti(OCH3)4",
    formula: "Ti(OCH3)4",
    name: "チタン(IV)メトキシド (Titanium(IV) Methoxide)",
    geometry: "四面体Ti中心＋メトキシ基 (Ti(-OCH3)4)",
    signature: "C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,Ti-1)|O(C-1,Ti-1)|O(C-1,Ti-1)|O(C-1,Ti-1)|Ti(O-1,O-1,O-1,O-1)",
    desc: "4つのメトキシ基を持つチタンアルコキシドだ。ゾル・ゲル法による薄膜形成や酸化チタン微粒子合成の原料群の一角として扱われ、加水分解反応のモデルとしてもよく知られる。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 1.05, y: 1.05, z: 1.05 },
        { type: "O", x: -1.05, y: -1.05, z: 1.05 },
        { type: "O", x: -1.05, y: 1.05, z: -1.05 },
        { type: "O", x: 1.05, y: -1.05, z: -1.05 },
        { type: "C", x: 2.25, y: 1.35, z: 0.65 },
        { type: "C", x: -2.25, y: -1.35, z: 0.65 },
        { type: "C", x: -2.25, y: 1.35, z: -0.65 },
        { type: "C", x: 2.25, y: -1.35, z: -0.65 },
        { type: "H", x: 2.95, y: 0.52, z: 0.65 },
        { type: "H", x: 2.15, y: 1.75, z: -0.35 },
        { type: "H", x: 2.65, y: 2.12, z: 1.32 },
        { type: "H", x: -2.95, y: -0.52, z: 0.65 },
        { type: "H", x: -2.15, y: -1.75, z: -0.35 },
        { type: "H", x: -2.65, y: -2.12, z: 1.32 },
        { type: "H", x: -2.95, y: 0.52, z: -0.65 },
        { type: "H", x: -2.15, y: 1.75, z: 0.35 },
        { type: "H", x: -2.65, y: 2.12, z: -1.32 },
        { type: "H", x: 2.95, y: -0.52, z: -0.65 },
        { type: "H", x: 2.15, y: -1.75, z: 0.35 },
        { type: "H", x: 2.65, y: -2.12, z: -1.32 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 5, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 6, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 7, to: 15, order: 1 },
        { from: 7, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 8, to: 18, order: 1 },
        { from: 8, to: 19, order: 1 },
        { from: 8, to: 20, order: 1 }
      ]
    }
  },
  {
    id: "Ti(OC2H5)4",
    formula: "Ti(OC2H5)4",
    name: "チタン(IV)エトキシド (Titanium(IV) Ethoxide)",
    geometry: "四面体Ti中心＋エトキシ基 (Ti(-OC2H5)4)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,Ti-1)|O(C-1,Ti-1)|O(C-1,Ti-1)|O(C-1,Ti-1)|Ti(O-1,O-1,O-1,O-1)",
    desc: "エタノール由来の代表的なチタンアルコキシドだ。コーティング剤や酸化チタン薄膜・ナノ粒子の作製、さらには有機合成におけるルイス酸・反応制御試薬としても広く利用される。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 1.05, y: 1.05, z: 1.05 },
        { type: "O", x: -1.05, y: -1.05, z: 1.05 },
        { type: "O", x: -1.05, y: 1.05, z: -1.05 },
        { type: "O", x: 1.05, y: -1.05, z: -1.05 },
        { type: "C", x: 2.25, y: 1.35, z: 0.65 },
        { type: "C", x: -2.25, y: -1.35, z: 0.65 },
        { type: "C", x: -2.25, y: 1.35, z: -0.65 },
        { type: "C", x: 2.25, y: -1.35, z: -0.65 },
        { type: "C", x: 3.45, y: 0.45, z: 0.85 },
        { type: "C", x: -3.45, y: -0.45, z: 0.85 },
        { type: "C", x: -3.45, y: 0.45, z: -0.85 },
        { type: "C", x: 3.45, y: -0.45, z: -0.85 },
        { type: "H", x: 2.15, y: 1.75, z: -0.35 },
        { type: "H", x: 2.45, y: 2.22, z: 1.28 },
        { type: "H", x: -2.15, y: -1.75, z: -0.35 },
        { type: "H", x: -2.45, y: -2.22, z: 1.28 },
        { type: "H", x: -2.15, y: 1.75, z: 0.35 },
        { type: "H", x: -2.45, y: 2.22, z: -1.28 },
        { type: "H", x: 2.15, y: -1.75, z: 0.35 },
        { type: "H", x: 2.45, y: -2.22, z: -1.28 },
        { type: "H", x: 4.35, y: 0.85, z: 0.38 },
        { type: "H", x: 3.65, y: 0.35, z: 1.92 },
        { type: "H", x: 3.25, y: -0.55, z: 0.45 },
        { type: "H", x: -4.35, y: -0.85, z: 0.38 },
        { type: "H", x: -3.65, y: -0.35, z: 1.92 },
        { type: "H", x: -3.25, y: 0.55, z: 0.45 },
        { type: "H", x: -4.35, y: 0.85, z: -0.38 },
        { type: "H", x: -3.65, y: -0.35, z: -1.92 },
        { type: "H", x: -3.25, y: -0.55, z: -0.45 },
        { type: "H", x: 4.35, y: -0.85, z: -0.38 },
        { type: "H", x: 3.65, y: 0.35, z: -1.92 },
        { type: "H", x: 3.25, y: -0.55, z: -0.45 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 5, to: 9, order: 1 },
        { from: 6, to: 10, order: 1 },
        { from: 7, to: 11, order: 1 },
        { from: 8, to: 12, order: 1 },
        { from: 5, to: 13, order: 1 },
        { from: 5, to: 14, order: 1 },
        { from: 6, to: 15, order: 1 },
        { from: 6, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 7, to: 18, order: 1 },
        { from: 8, to: 19, order: 1 },
        { from: 8, to: 20, order: 1 },
        { from: 9, to: 21, order: 1 },
        { from: 9, to: 22, order: 1 },
        { from: 9, to: 23, order: 1 },
        { from: 10, to: 24, order: 1 },
        { from: 10, to: 25, order: 1 },
        { from: 10, to: 26, order: 1 },
        { from: 11, to: 27, order: 1 },
        { from: 11, to: 28, order: 1 },
        { from: 11, to: 29, order: 1 },
        { from: 12, to: 30, order: 1 },
        { from: 12, to: 31, order: 1 },
        { from: 12, to: 32, order: 1 }
      ]
    }
  },
  {
    id: "Ti(CH3)4",
    formula: "Ti(CH3)4",
    name: "テトラメチルチタン (Tetramethyltitanium)",
    geometry: "四面体Ti中心＋4つのメチル基 (Ti(CH3)4)",
    signature: "C(H-1,H-1,H-1,Ti-1)|C(H-1,H-1,H-1,Ti-1)|C(H-1,H-1,H-1,Ti-1)|C(H-1,H-1,H-1,Ti-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Ti(C-1,C-1,C-1,C-1)",
    desc: "4価のチタン中心に4つのメチル基が直接結合した有機チタン化合物だ。熱分解や反応性の高さを示す遷移金属アルキルの代表例であり、炭素-金属結合の性質を学ぶうえでも興味深い分子である。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: 1.22, y: 1.22, z: 1.22 },
        { type: "C", x: -1.22, y: -1.22, z: 1.22 },
        { type: "C", x: -1.22, y: 1.22, z: -1.22 },
        { type: "C", x: 1.22, y: -1.22, z: -1.22 },
        { type: "H", x: 1.98, y: 0.58, z: 1.62 },
        { type: "H", x: 1.58, y: 1.98, z: 0.52 },
        { type: "H", x: 0.72, y: 1.68, z: 2.08 },
        { type: "H", x: -1.98, y: -0.58, z: 1.62 },
        { type: "H", x: -1.58, y: -1.98, z: 0.52 },
        { type: "H", x: -0.72, y: -1.68, z: 2.08 },
        { type: "H", x: -1.98, y: 0.58, z: -1.62 },
        { type: "H", x: -1.58, y: 1.98, z: -0.52 },
        { type: "H", x: -0.72, y: 1.68, z: -2.08 },
        { type: "H", x: 1.98, y: -0.58, z: -1.62 },
        { type: "H", x: 1.58, y: -1.98, z: -0.52 },
        { type: "H", x: 0.72, y: -1.68, z: -2.08 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 },
        { from: 4, to: 14, order: 1 },
        { from: 4, to: 15, order: 1 },
        { from: 4, to: 16, order: 1 }
      ]
    }
  },
  {
    id: "Ti(C2H5)4",
    formula: "Ti(C2H5)4",
    name: "テトラエチルチタン (Tetraethyltitanium)",
    geometry: "四面体Ti中心＋4つのエチル基 (Ti(C2H5)4)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,Ti-1)|C(C-1,H-1,H-1,Ti-1)|C(C-1,H-1,H-1,Ti-1)|C(C-1,H-1,H-1,Ti-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Ti(C-1,C-1,C-1,C-1)",
    desc: "4価のチタン原子に4つのエチル基が結合した有機チタン分子だ。4方向へ伸びるアルキル鎖の立体的な広がりを3Dビューアで眺めると、四面体中心の存在感が際立つ。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: 1.22, y: 1.22, z: 1.22 },
        { type: "C", x: -1.22, y: -1.22, z: 1.22 },
        { type: "C", x: -1.22, y: 1.22, z: -1.22 },
        { type: "C", x: 1.22, y: -1.22, z: -1.22 },
        { type: "C", x: 2.38, y: 0.42, z: 1.82 },
        { type: "C", x: -2.38, y: -0.42, z: 1.82 },
        { type: "C", x: -2.38, y: 0.42, z: -1.82 },
        { type: "C", x: 2.38, y: -0.42, z: -1.82 },
        { type: "H", x: 1.58, y: 1.98, z: 0.52 },
        { type: "H", x: 0.72, y: 1.68, z: 2.08 },
        { type: "H", x: -1.58, y: -1.98, z: 0.52 },
        { type: "H", x: -0.72, y: -1.68, z: 2.08 },
        { type: "H", x: -1.58, y: 1.98, z: -0.52 },
        { type: "H", x: -0.72, y: 1.68, z: -2.08 },
        { type: "H", x: 1.58, y: -1.98, z: -0.52 },
        { type: "H", x: 0.72, y: -1.68, z: -2.08 },
        { type: "H", x: 3.18, y: 1.05, z: 2.22 },
        { type: "H", x: 2.78, y: -0.22, z: 1.02 },
        { type: "H", x: 1.98, y: -0.22, z: 2.62 },
       { type: "H", x: -3.18, y: -1.05, z: 2.22 },
        { type: "H", x: -2.78, y: 0.22, z: 1.02 },
        { type: "H", x: -1.98, y: 0.22, z: 2.62 },
        { type: "H", x: -3.18, y: 1.05, z: -2.22 },
        { type: "H", x: -2.78, y: -0.22, z: -1.02 },
        { type: "H", x: -1.98, y: -0.22, z: -2.62 },
        { type: "H", x: 3.18, y: -1.05, z: -2.22 },
        { type: "H", x: 2.78, y: 0.22, z: -1.02 },
        { type: "H", x: 1.98, y: 0.22, z: -2.62 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 1, to: 10, order: 1 },
        { from: 2, to: 11, order: 1 },
        { from: 2, to: 12, order: 1 },
        { from: 3, to: 13, order: 1 },
        { from: 3, to: 14, order: 1 },
        { from: 4, to: 15, order: 1 },
        { from: 4, to: 16, order: 1 },
        { from: 5, to: 17, order: 1 },
        { from: 5, to: 18, order: 1 },
        { from: 5, to: 19, order: 1 },
        { from: 6, to: 20, order: 1 },
        { from: 6, to: 21, order: 1 },
        { from: 6, to: 22, order: 1 },
        { from: 7, to: 23, order: 1 },
        { from: 7, to: 24, order: 1 },
        { from: 7, to: 25, order: 1 },
        { from: 8, to: 26, order: 1 },
        { from: 8, to: 27, order: 1 },
        { from: 8, to: 28, order: 1 }
      ]
    }
  },
{
    id: "NiH2",
    formula: "NiH2",
    name: "水素化ニッケル(II) (Nickel(II) Hydride)",
    geometry: "折れ線構造 (H-Ni-H)",
    signature: "H(Ni-1)|H(Ni-1)|Ni(H-1,H-1)",
    desc: "2価のニッケル原子に2つの水素が結合した基本の水素化物モデルだ。ニッケル系蓄電池や水素関連反応の文脈と結びつきやすく、2価の結合手のシンプルさを確かめられる分子である。",
    model3D: {
      atoms: [
        { type: "Ni", x: 0.0, y: 0.0, z: 0.0 },
        { type: "H", x: -1.15, y: -0.75, z: 0.0 },
        { type: "H", x: 1.15, y: -0.75, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "NiF2",
    formula: "NiF2",
    name: "フッ化ニッケル(II) (Nickel(II) Fluoride)",
    geometry: "折れ線構造 (F-Ni-F / Ni-F 1.73 Å)",
    signature: "F(Ni-1)|F(Ni-1)|Ni(F-1,F-1)",
    desc: "淡緑色〜黄緑色の結晶性を示す2価のフッ化物だ。フッ素化反応の試薬や特殊光学・フッ化物材料の文脈で扱われ、高い電気陰性度を持つフッ素との組み合わせを分かりやすく見られる。",
    model3D: {
      atoms: [
        { type: "Ni", x: 0.0, y: 0.0, z: 0.0 },
        { type: "F", x: -1.25, y: -0.82, z: 0.0 },
        { type: "F", x: 1.25, y: -0.82, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "NiCl2",
    formula: "NiCl2",
    name: "塩化ニッケル(II) (Nickel(II) Chloride)",
    geometry: "折れ線構造 (Cl-Ni-Cl / Ni-Cl 2.08 Å)",
    signature: "Cl(Ni-1)|Cl(Ni-1)|Ni(Cl-1,Cl-1)",
    desc: "ニッケルめっきやニッケル化合物合成の定番出発物質としてよく知られる2価の塩化物だ。無水物と水和物で色調や扱いが変わる点も特徴的で、遷移金属塩の代表格のひとつである。",
    model3D: {
      atoms: [
        { type: "Ni", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Cl", x: -1.52, y: -0.95, z: 0.0 },
        { type: "Cl", x: 1.52, y: -0.95, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "NiO",
    formula: "NiO",
    name: "酸化ニッケル(II) (Nickel(II) Oxide)",
    geometry: "二原子直線構造 (Ni=O / 1.63 Å)",
    signature: "Ni(O-2)|O(Ni-2)",
    desc: "緑色〜黒色の固体として知られ、触媒・ガスセンサ・電池材料やセラミックス・顔料などの分野で幅広く登場する2価の酸化物だ。二重結合1本で完結するシンプルな構造を持つ。",
    model3D: {
      atoms: [
        { type: "Ni", x: -0.82, y: 0.0, z: 0.0 },
        { type: "O", x: 0.81, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }
      ]
    }
  },
  {
    id: "NiS",
    formula: "NiS",
    name: "硫化ニッケル(II) (Nickel(II) Sulfide)",
    geometry: "二原子直線構造 (Ni=S / 1.98 Å)",
    signature: "Ni(S-2)|S(Ni-2)",
    desc: "硫黄とニッケルが2価の結合で結ばれた代表的な硫化物だ。鉱物・触媒・電気化学や硫化物系材料の文脈で顔を出すことがあり、酸化ニッケル（NiO）との対比でも見やすい分子である。",
    model3D: {
      atoms: [
        { type: "Ni", x: -0.99, y: 0.0, z: 0.0 },
        { type: "S", x: 0.99, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }
      ]
    }
  },
{
    id: "Ni(OH)2",
    formula: "Ni(OH)2",
    name: "水酸化ニッケル(II) (Nickel(II) Hydroxide)",
    geometry: "折れ線Ni中心＋ヒドロキシ基 (Ni(-OH)2)",
    signature: "H(O-1)|H(O-1)|Ni(O-1,O-1)|O(H-1,Ni-1)|O(H-1,Ni-1)",
    desc: "淡緑色の固体として知られ、ニッケル水素電池やニッケルカドミウム電池の正極活物質として広く使われる2価の水酸化物だ。加熱すると脱水して酸化ニッケル(II)へ変化する。",
    model3D: {
      atoms: [
        { type: "Ni", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.32, y: -0.78, z: 0.0 },
        { type: "O", x: 1.32, y: -0.78, z: 0.0 },
        { type: "H", x: -2.05, y: -0.15, z: 0.0 },
        { type: "H", x: 2.05, y: -0.15, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "Ni(OCH3)2",
    formula: "Ni(OCH3)2",
    name: "ニッケル(II)メトキシド (Nickel(II) Methoxide)",
    geometry: "折れ線Ni中心＋メトキシ基 (Ni(-OCH3)2)",
    signature: "C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Ni(O-1,O-1)|O(C-1,Ni-1)|O(C-1,Ni-1)",
    desc: "2価のニッケル原子に2つのメトキシ基が結合した金属アルコキシドだ。酸化ニッケル薄膜や触媒担持体のゾル・ゲル前駆体モデルとして扱われる化合物である。",
    model3D: {
      atoms: [
        { type: "Ni", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.32, y: -0.78, z: 0.0 },
        { type: "O", x: 1.32, y: -0.78, z: 0.0 },
        { type: "C", x: -2.55, y: -0.10, z: 0.0 },
        { type: "C", x: 2.55, y: -0.10, z: 0.0 },
        { type: "H", x: -3.35, y: -0.82, z: 0.0 },
        { type: "H", x: -2.62, y: 0.52, z: 0.89 },
        { type: "H", x: -2.62, y: 0.52, z: -0.89 },
        { type: "H", x: 3.35, y: -0.82, z: 0.0 },
        { type: "H", x: 2.62, y: 0.52, z: 0.89 },
        { type: "H", x: 2.62, y: 0.52, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 }
      ]
    }
  },
  {
    id: "Ni(OC2H5)2",
    formula: "Ni(OC2H5)2",
    name: "ニッケル(II)エトキシド (Nickel(II) Ethoxide)",
    geometry: "折れ線Ni中心＋エトキシ基 (Ni(-OC2H5)2)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Ni(O-1,O-1)|O(C-1,Ni-1)|O(C-1,Ni-1)",
    desc: "エタノール由来の2つのエトキシ基を持つニッケルアルコキシドだ。有機溶媒へのなじみやすさを活かした薄膜形成や酸化物ナノ材料合成の前駆体として位置づけられる。",
    model3D: {
      atoms: [
        { type: "Ni", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.32, y: -0.78, z: 0.0 },
        { type: "O", x: 1.32, y: -0.78, z: 0.0 },
        { type: "C", x: -2.55, y: -0.10, z: 0.0 },
        { type: "C", x: 2.55, y: -0.10, z: 0.0 },
        { type: "C", x: -3.72, y: -1.06, z: 0.0 },
        { type: "C", x: 3.72, y: -1.06, z: 0.0 },
        { type: "H", x: -2.62, y: 0.52, z: 0.89 },
        { type: "H", x: -2.62, y: 0.52, z: -0.89 },
        { type: "H", x: 2.62, y: 0.52, z: 0.89 },
        { type: "H", x: 2.62, y: 0.52, z: -0.89 },
        { type: "H", x: -4.65, y: -0.50, z: 0.0 },
        { type: "H", x: -3.68, y: -1.68, z: 0.89 },
        { type: "H", x: -3.68, y: -1.68, z: -0.89 },
        { type: "H", x: 4.65, y: -0.50, z: 0.0 },
        { type: "H", x: 3.68, y: -1.68, z: 0.89 },
        { type: "H", x: 3.68, y: -1.68, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 },
        { from: 4, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 },
        { from: 5, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 6, to: 15, order: 1 },
        { from: 6, to: 16, order: 1 }
      ]
    }
  },
  {
    id: "Ni(CH3)2",
    formula: "Ni(CH3)2",
    name: "ジメチルニッケル (Dimethylnickel)",
    geometry: "折れ線Ni中心＋2つのメチル基 (Ni(CH3)2)",
    signature: "C(H-1,H-1,H-1,Ni-1)|C(H-1,H-1,H-1,Ni-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Ni(C-1,C-1)",
    desc: "2価のニッケル原子に2つのメチル基が直接結合した有機ニッケルモデルだ。クロスカップリングや有機金属触媒の中間体イメージを掴みやすいシンプルな分子である。",
    model3D: {
      atoms: [
        { type: "Ni", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: -1.55, y: -0.88, z: 0.0 },
        { type: "C", x: 1.55, y: -0.88, z: 0.0 },
        { type: "H", x: -2.42, y: -0.22, z: 0.0 },
        { type: "H", x: -1.58, y: -1.50, z: 0.89 },
        { type: "H", x: -1.58, y: -1.50, z: -0.89 },
        { type: "H", x: 2.42, y: -0.22, z: 0.0 },
        { type: "H", x: 1.58, y: -1.50, z: 0.89 },
        { type: "H", x: 1.58, y: -1.50, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "Ni(C2H5)2",
    formula: "Ni(C2H5)2",
    name: "ジエチルニッケル (Diethylnickel)",
    geometry: "折れ線Ni中心＋2つのエチル基 (Ni(C2H5)2)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,Ni-1)|C(C-1,H-1,H-1,Ni-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|Ni(C-1,C-1)",
    desc: "2価のニッケル中心に2つのエチル基が伸びた有機ニッケル分子だ。ジメチルニッケルと比べて炭素鎖が1段伸びた立体感の違いを3Dビューアで分かりやすく比べられる。",
    model3D: {
      atoms: [
        { type: "Ni", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: -1.55, y: -0.88, z: 0.0 },
        { type: "C", x: 1.55, y: -0.88, z: 0.0 },
        { type: "C", x: -2.82, y: -0.04, z: 0.0 },
        { type: "C", x: 2.82, y: -0.04, z: 0.0 },
        { type: "H", x: -1.58, y: -1.50, z: 0.89 },
        { type: "H", x: -1.58, y: -1.50, z: -0.89 },
        { type: "H", x: 1.58, y: -1.50, z: 0.89 },
        { type: "H", x: 1.58, y: -1.50, z: -0.89 },
        { type: "H", x: -3.72, y: -0.66, z: 0.0 },
        { type: "H", x: -2.82, y: 0.58, z: 0.89 },
        { type: "H", x: -2.82, y: 0.58, z: -0.89 },
        { type: "H", x: 3.72, y: -0.66, z: 0.0 },
        { type: "H", x: 2.82, y: 0.58, z: 0.89 },
        { type: "H", x: 2.82, y: 0.58, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 4, to: 13, order: 1 },
        { from: 4, to: 14, order: 1 }
      ]
    }
  },
{
    id: "CuH2",
    formula: "CuH2",
    name: "水素化銅(II) (Copper(II) Hydride)",
    geometry: "折れ線構造 (H-Cu-H)",
    signature: "Cu(H-1,H-1)|H(Cu-1)|H(Cu-1)",
    desc: "2価の銅原子に2つの水素が結合した水素化物モデルだ。固定価数ルールのもとで、2本の単結合が作る折れ線骨格をシンプルに確かめられる分子である。",
    model3D: {
      atoms: [
        { type: "Cu", x: 0.0, y: 0.0, z: 0.0 },
        { type: "H", x: -1.18, y: -0.78, z: 0.0 },
        { type: "H", x: 1.18, y: -0.78, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "CuF2",
    formula: "CuF2",
    name: "フッ化銅(II) (Copper(II) Fluoride)",
    geometry: "折れ線構造 (F-Cu-F / Cu-F 1.72 Å)",
    signature: "Cu(F-1,F-1)|F(Cu-1)|F(Cu-1)",
    desc: "白色〜淡青色の結晶性を示す2価のフッ化物だ。フッ素化反応の試薬やフッ化物系材料・電池関連の文脈で扱われ、高い電気陰性度を持つフッ素と銅の結合を直感的に見られる。",
    model3D: {
      atoms: [
        { type: "Cu", x: 0.0, y: 0.0, z: 0.0 },
        { type: "F", x: -1.24, y: -0.82, z: 0.0 },
        { type: "F", x: 1.24, y: -0.82, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "CuCl2",
    formula: "CuCl2",
    name: "塩化銅(II) (Copper(II) Chloride)",
    geometry: "折れ線構造 (Cl-Cu-Cl / Cu-Cl 2.05 Å)",
    signature: "Cl(Cu-1)|Cl(Cu-1)|Cu(Cl-1,Cl-1)",
    desc: "無水物は黄褐色、水和物は青緑色を呈することでよく知られる2価の塩化物だ。有機合成や触媒反応、花火・炎色反応や電気化学の文脈でもなじみ深い定番化合物である。",
    model3D: {
      atoms: [
        { type: "Cu", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Cl", x: -1.50, y: -0.94, z: 0.0 },
        { type: "Cl", x: 1.50, y: -0.94, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "CuO",
    formula: "CuO",
    name: "酸化銅(II) (Copper(II) Oxide)",
    geometry: "二原子直線構造 (Cu=O / 1.72 Å)",
    signature: "Cu(O-2)|O(Cu-2)",
    desc: "黒色の固体としてよく知られる2価の酸化物だ。酸化剤や触媒、顔料・ガラス・セラミックス着色、さらには半導体や電池関連材料の文脈でも頻繁に登場する代表的な分子である。",
    model3D: {
      atoms: [
        { type: "Cu", x: -0.86, y: 0.0, z: 0.0 },
        { type: "O", x: 0.86, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }
      ]
    }
  },
  {
    id: "CuS",
    formula: "CuS",
    name: "硫化銅(II) (Copper(II) Sulfide)",
    geometry: "二原子直線構造 (Cu=S / 2.05 Å)",
    signature: "Cu(S-2)|S(Cu-2)",
    desc: "濃青色〜黒色の硫化物で、天然のコベリン（銅藍）とも結びつく2価の化合物だ。硫化物の沈殿反応や触媒・機能性材料の文脈で登場し、酸化銅(II)との対比でも見やすい分子である。",
    model3D: {
      atoms: [
        { type: "Cu", x: -1.03, y: 0.0, z: 0.0 },
        { type: "S", x: 1.02, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }
      ]
    }
  },
{
    id: "Cu(OH)2",
    formula: "Cu(OH)2",
    name: "水酸化銅(II) (Copper(II) Hydroxide)",
    geometry: "折れ線Cu中心＋ヒドロキシ基 (Cu(-OH)2)",
    signature: "Cu(O-1,O-1)|H(O-1)|H(O-1)|O(Cu-1,H-1)|O(Cu-1,H-1)",
    desc: "鮮やかな淡青色の沈殿としてよく知られる2価の水酸化物だ。加熱すると容易に脱水して黒色の酸化銅(II)へ変化し、農薬（ボルドー液系）や顔料・銅塩合成の中間体としても登場する。",
    model3D: {
      atoms: [
        { type: "Cu", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.35, y: -0.80, z: 0.0 },
        { type: "O", x: 1.35, y: -0.80, z: 0.0 },
        { type: "H", x: -2.08, y: -0.16, z: 0.0 },
        { type: "H", x: 2.08, y: -0.16, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "Cu(OCH3)2",
    formula: "Cu(OCH3)2",
    name: "銅(II)メトキシド (Copper(II) Methoxide)",
    geometry: "折れ線Cu中心＋メトキシ基 (Cu(-OCH3)2)",
    signature: "C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|Cu(O-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,Cu-1)|O(C-1,Cu-1)",
    desc: "2価の銅原子に2つのメトキシ基が結合した銅アルコキシドだ。有機合成における銅触媒・試薬の前駆体や、酸化銅薄膜のゾル・ゲル原料モデルとして扱われる化合物である。",
    model3D: {
      atoms: [
        { type: "Cu", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.35, y: -0.80, z: 0.0 },
        { type: "O", x: 1.35, y: -0.80, z: 0.0 },
        { type: "C", x: -2.58, y: -0.12, z: 0.0 },
        { type: "C", x: 2.58, y: -0.12, z: 0.0 },
        { type: "H", x: -3.38, y: -0.84, z: 0.0 },
        { type: "H", x: -2.65, y: 0.50, z: 0.89 },
        { type: "H", x: -2.65, y: 0.50, z: -0.89 },
        { type: "H", x: 3.38, y: -0.84, z: 0.0 },
        { type: "H", x: 2.65, y: 0.50, z: 0.89 },
        { type: "H", x: 2.65, y: 0.50, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 }
      ]
    }
  },
  {
    id: "Cu(OC2H5)2",
    formula: "Cu(OC2H5)2",
    name: "銅(II)エトキシド (Copper(II) Ethoxide)",
    geometry: "折れ線Cu中心＋エトキシ基 (Cu(-OC2H5)2)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|Cu(O-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,Cu-1)|O(C-1,Cu-1)",
    desc: "エタノール由来の2つのエトキシ基を持つ銅アルコキシドだ。銅酸化物系材料や機能性薄膜の調製において、アルコキシ鎖の長さによる溶解性や反応性の違いを見るモデルになる。",
    model3D: {
      atoms: [
        { type: "Cu", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.35, y: -0.80, z: 0.0 },
        { type: "O", x: 1.35, y: -0.80, z: 0.0 },
        { type: "C", x: -2.58, y: -0.12, z: 0.0 },
        { type: "C", x: 2.58, y: -0.12, z: 0.0 },
        { type: "C", x: -3.75, y: -1.08, z: 0.0 },
        { type: "C", x: 3.75, y: -1.08, z: 0.0 },
        { type: "H", x: -2.65, y: 0.50, z: 0.89 },
        { type: "H", x: -2.65, y: 0.50, z: -0.89 },
        { type: "H", x: 2.65, y: 0.50, z: 0.89 },
        { type: "H", x: 2.65, y: 0.50, z: -0.89 },
        { type: "H", x: -4.68, y: -0.52, z: 0.0 },
        { type: "H", x: -3.71, y: -1.70, z: 0.89 },
        { type: "H", x: -3.71, y: -1.70, z: -0.89 },
        { type: "H", x: 4.68, y: -0.52, z: 0.0 },
        { type: "H", x: 3.71, y: -1.70, z: 0.89 },
        { type: "H", x: 3.71, y: -1.70, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 },
        { from: 4, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 },
        { from: 5, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 6, to: 15, order: 1 },
        { from: 6, to: 16, order: 1 }
      ]
    }
  },
  {
    id: "Cu(CH3)2",
    formula: "Cu(CH3)2",
    name: "ジメチル銅 (Dimethylcopper)",
    geometry: "折れ線Cu中心＋2つのメチル基 (Cu(CH3)2)",
    signature: "C(Cu-1,H-1,H-1,H-1)|C(Cu-1,H-1,H-1,H-1)|Cu(C-1,C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "2価の銅原子に2つのメチル基が直接結合した有機銅モデルだ。ギルマン試薬などの有機銅反応の骨格イメージとつながりやすく、炭素-銅結合のシンプルさを確かめられる。",
    model3D: {
      atoms: [
        { type: "Cu", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: -1.58, y: -0.90, z: 0.0 },
        { type: "C", x: 1.58, y: -0.90, z: 0.0 },
        { type: "H", x: -2.45, y: -0.24, z: 0.0 },
        { type: "H", x: -1.61, y: -1.52, z: 0.89 },
        { type: "H", x: -1.61, y: -1.52, z: -0.89 },
        { type: "H", x: 2.45, y: -0.24, z: 0.0 },
        { type: "H", x: 1.61, y: -1.52, z: 0.89 },
        { type: "H", x: 1.61, y: -1.52, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "Cu(C2H5)2",
    formula: "Cu(C2H5)2",
    name: "ジエチル銅 (Diethylcopper)",
    geometry: "折れ線Cu中心＋2つのエチル基 (Cu(C2H5)2)",
    signature: "C(C-1,Cu-1,H-1,H-1)|C(C-1,Cu-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|Cu(C-1,C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "2価の銅中心に2つのエチル基が伸びた有機銅分子だ。ジメチル銅から炭素鎖が1段伸びた立体的な広がりを、ジエチルニッケルとも並べて見比べられる。",
    model3D: {
      atoms: [
        { type: "Cu", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: -1.58, y: -0.90, z: 0.0 },
        { type: "C", x: 1.58, y: -0.90, z: 0.0 },
        { type: "C", x: -2.85, y: -0.06, z: 0.0 },
        { type: "C", x: 2.85, y: -0.06, z: 0.0 },
        { type: "H", x: -1.61, y: -1.52, z: 0.89 },
        { type: "H", x: -1.61, y: -1.52, z: -0.89 },
        { type: "H", x: 1.61, y: -1.52, z: 0.89 },
        { type: "H", x: 1.61, y: -1.52, z: -0.89 },
        { type: "H", x: -3.75, y: -0.68, z: 0.0 },
        { type: "H", x: -2.85, y: 0.56, z: 0.89 },
        { type: "H", x: -2.85, y: 0.56, z: -0.89 },
        { type: "H", x: 3.75, y: -0.68, z: 0.0 },
        { type: "H", x: 2.85, y: 0.56, z: 0.89 },
        { type: "H", x: 2.85, y: 0.56, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 4, to: 13, order: 1 },
        { from: 4, to: 14, order: 1 }
      ]
    }
  },
{
    id: "FeH3",
    formula: "FeH3",
    name: "水素化鉄(III) (Iron(III) Hydride)",
    geometry: "三角平面構造 (FeH3 / Fe-H 1.56 Å)",
    signature: "Fe(H-1,H-1,H-1)|H(Fe-1)|H(Fe-1)|H(Fe-1)",
    desc: "3価の鉄原子に3つの水素が結合した基本の水素化物モデルだ。4価（Ti）や2価（Ni, Cu）とは異なる3本手の三角平面バランスを直感的に確かめられる。",
    model3D: {
      atoms: [
        { type: "Fe", x: 0.0, y: 0.0, z: 0.0 },
        { type: "H", x: 0.0, y: 1.56, z: 0.0 },
        { type: "H", x: -1.35, y: -0.78, z: 0.0 },
        { type: "H", x: 1.35, y: -0.78, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "FeF3",
    formula: "FeF3",
    name: "フッ化鉄(III) (Iron(III) Fluoride)",
    geometry: "三角平面構造 (FeF3 / Fe-F 1.76 Å)",
    signature: "F(Fe-1)|F(Fe-1)|F(Fe-1)|Fe(F-1,F-1,F-1)",
    desc: "淡緑色〜白色の結晶性を示す3価のフッ化物だ。有機合成におけるフッ素化・触媒反応や、リチウムイオン電池向け正極材料の研究文脈でも登場する化合物である。",
    model3D: {
      atoms: [
        { type: "Fe", x: 0.0, y: 0.0, z: 0.0 },
        { type: "F", x: 0.0, y: 1.76, z: 0.0 },
        { type: "F", x: -1.52, y: -0.88, z: 0.0 },
        { type: "F", x: 1.52, y: -0.88, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "FeCl3",
    formula: "FeCl3",
    name: "塩化鉄(III) (Iron(III) Chloride)",
    geometry: "三角平面構造 (FeCl3 / Fe-Cl 2.14 Å)",
    signature: "Cl(Fe-1)|Cl(Fe-1)|Cl(Fe-1)|Fe(Cl-1,Cl-1,Cl-1)",
    desc: "プリント基板の銅エッチング液や水処理の凝集剤、さらには有機合成のルイス酸触媒・フェノール類の呈色試薬として幅広く活躍する代表的な3価塩化物だ。",
    model3D: {
      atoms: [
        { type: "Fe", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Cl", x: 0.0, y: 2.14, z: 0.0 },
        { type: "Cl", x: -1.85, y: -1.07, z: 0.0 },
        { type: "Cl", x: 1.85, y: -1.07, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "Fe2O3",
    formula: "Fe2O3",
    name: "酸化鉄(III) (Iron(III) Oxide)",
    geometry: "酸素架橋構造 (O=Fe-O-Fe=O)",
    signature: "Fe(O-1,O-2)|Fe(O-1,O-2)|O(Fe-1,Fe-1)|O(Fe-2)|O(Fe-2)",
    desc: "赤鉄鉱や赤錆・弁柄（べんがら）顔料の主成分として極めて身近な3価の酸化物だ。製鉄原料や磁性材料・触媒としても重要で、2つの鉄原子を酸素が橋渡しする骨格を持つ。",
    model3D: {
      atoms: [
        { type: "Fe", x: -1.55, y: -0.25, z: 0.0 },
        { type: "Fe", x: 1.55, y: -0.25, z: 0.0 },
        { type: "O", x: -3.05, y: 0.45, z: 0.0 },
        { type: "O", x: 0.0, y: 0.65, z: 0.0 },
        { type: "O", x: 3.05, y: 0.45, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 2, order: 2 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 1, to: 4, order: 2 }
      ]
    }
  },
  {
    id: "Fe2S3",
    formula: "Fe2S3",
    name: "硫化鉄(III) (Iron(III) Sulfide)",
    geometry: "硫黄架橋構造 (S=Fe-S-Fe=S)",
    signature: "Fe(S-1,S-2)|Fe(S-1,S-2)|S(Fe-1,Fe-1)|S(Fe-2)|S(Fe-2)",
    desc: "3価の鉄と硫黄からなる黒褐色の硫化物だ。酸化鉄(III)と同じ架橋骨格を持ち、鉄-硫黄系の鉱物化学や脱硫反応の文脈で酸化物と対比しながら見られる分子である。",
    model3D: {
      atoms: [
        { type: "Fe", x: -1.85, y: -0.30, z: 0.0 },
        { type: "Fe", x: 1.85, y: -0.30, z: 0.0 },
        { type: "S", x: -3.65, y: 0.55, z: 0.0 },
        { type: "S", x: 0.0, y: 0.80, z: 0.0 },
        { type: "S", x: 3.65, y: 0.55, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 2, order: 2 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 1, to: 4, order: 2 }
      ]
    }
  },
{
    id: "AuH",
    formula: "AuH",
    name: "水素化金(I) (Gold(I) Hydride)",
    geometry: "二原子直線構造 (Au-H / 1.52 Å)",
    signature: "Au(H-1)|H(Au-1)",
    desc: "1価の金原子と水素原子が単結合で結ばれたシンプルな二原子分子だ。相対論効果による金-水素結合の短さや、貴金属水素化物のモデルとして物理化学の文脈で注目される。",
    model3D: {
      atoms: [
        { type: "Au", x: -0.76, y: 0.0, z: 0.0 },
        { type: "H", x: 0.76, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "AuF",
    formula: "AuF",
    name: "フッ化金(I) (Gold(I) Fluoride)",
    geometry: "二原子直線構造 (Au-F / 1.92 Å)",
    signature: "Au(F-1)|F(Au-1)",
    desc: "1価の金とフッ素からなる二原子分子だ。電気陰性度が非常に高いフッ素と貴金属である金の組み合わせとして、気相分光学や理論化学の研究対象として知られる。",
    model3D: {
      atoms: [
        { type: "Au", x: -0.96, y: 0.0, z: 0.0 },
        { type: "F", x: 0.96, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "AuCl",
    formula: "AuCl",
    name: "塩化金(I) (Gold(I) Chloride)",
    geometry: "二原子直線構造 (Au-Cl / 2.20 Å)",
    signature: "Au(Cl-1)|Cl(Au-1)",
    desc: "淡黄色の固体として知られる1価の塩化金だ。有機合成における金触媒反応の前駆体や、各種金錯体を合成する際の出発物質として利用される定番化合物である。",
    model3D: {
      atoms: [
        { type: "Au", x: -1.10, y: 0.0, z: 0.0 },
        { type: "Cl", x: 1.10, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "Au2O",
    formula: "Au2O",
    name: "酸化金(I) (Gold(I) Oxide)",
    geometry: "折れ線構造 (Au-O-Au / Au-O 2.02 Å)",
    signature: "Au(O-1)|Au(O-1)|O(Au-1,Au-1)",
    desc: "酸素原子を2つの1価金原子が挟む折れ線構造の酸化物だ。酸化銀(I)と同じ骨格を持ち、金ナノ粒子の表面酸化や触媒活性点のモデルとして対比しやすい分子である。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.65, z: 0.0 },
        { type: "Au", x: -1.65, y: -0.52, z: 0.0 },
        { type: "Au", x: 1.65, y: -0.52, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "Au2S",
    formula: "Au2S",
    name: "硫化金(I) (Gold(I) Sulfide)",
    geometry: "折れ線構造 (Au-S-Au / Au-S 2.28 Å)",
    signature: "Au(S-1)|Au(S-1)|S(Au-1,Au-1)",
    desc: "金と硫黄の強い親和性を反映した1価の硫化物だ。金表面へのチオール自己組織化単分子膜（SAM）や金ナノ材料の化学とも縁が深く、硫化銀(I)との比較も面白い。",
    model3D: {
      atoms: [
        { type: "S", x: 0.0, y: 0.78, z: 0.0 },
        { type: "Au", x: -1.85, y: -0.58, z: 0.0 },
        { type: "Au", x: 1.85, y: -0.58, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
{
    id: "Fe(OH)3",
    formula: "Fe(OH)3",
    name: "水酸化鉄(III) (Iron(III) Hydroxide)",
    geometry: "三角平面Fe中心＋ヒドロキシ基 (Fe(-OH)3)",
    signature: "Fe(O-1,O-1,O-1)|H(O-1)|H(O-1)|H(O-1)|O(Fe-1,H-1)|O(Fe-1,H-1)|O(Fe-1,H-1)",
    desc: "赤褐色の沈殿としてよく知られる3価の水酸化物だ。水処理における凝集沈殿や、加熱脱水によって酸化鉄(III)へ変化する過程を学ぶうえでも定番の化合物である。",
    model3D: {
      atoms: [
        { type: "Fe", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.82, z: 0.0 },
        { type: "O", x: -1.58, y: -0.91, z: 0.0 },
        { type: "O", x: 1.58, y: -0.91, z: 0.0 },
        { type: "H", x: 0.78, y: 2.38, z: 0.0 },
        { type: "H", x: -2.45, y: -0.45, z: 0.0 },
        { type: "H", x: 1.68, y: -1.88, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "Fe(OCH3)3",
    formula: "Fe(OCH3)3",
    name: "鉄(III)メトキシド (Iron(III) Methoxide)",
    geometry: "三角平面Fe中心＋メトキシ基 (Fe(-OCH3)3)",
    signature: "C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|Fe(O-1,O-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,Fe-1)|O(C-1,Fe-1)|O(C-1,Fe-1)",
    desc: "3価の鉄原子に3つのメトキシ基が結合した鉄アルコキシドだ。ゾル・ゲル法による酸化鉄薄膜や磁性ナノ粒子合成の前駆体モデルとして位置づけられる。",
    model3D: {
      atoms: [
        { type: "Fe", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.82, z: 0.0 },
        { type: "O", x: -1.58, y: -0.91, z: 0.0 },
        { type: "O", x: 1.58, y: -0.91, z: 0.0 },
        { type: "C", x: 1.15, y: 2.65, z: 0.0 },
        { type: "C", x: -2.88, y: -0.32, z: 0.0 },
        { type: "C", x: 1.72, y: -2.32, z: 0.0 },
        { type: "H", x: 0.92, y: 3.72, z: 0.0 },
        { type: "H", x: 1.75, y: 2.42, z: 0.89 },
        { type: "H", x: 1.75, y: 2.42, z: -0.89 },
        { type: "H", x: -3.65, y: -1.10, z: 0.0 },
        { type: "H", x: -3.02, y: 0.30, z: 0.89 },
        { type: "H", x: -3.02, y: 0.30, z: -0.89 },
        { type: "H", x: 2.78, y: -2.58, z: 0.0 },
        { type: "H", x: 1.25, y: -2.75, z: 0.89 },
        { type: "H", x: 1.25, y: -2.75, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 4, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 6, to: 15, order: 1 }
      ]
    }
  },
  {
    id: "Fe(OC2H5)3",
    formula: "Fe(OC2H5)3",
    name: "鉄(III)エトキシド (Iron(III) Ethoxide)",
    geometry: "三角平面Fe中心＋エトキシ基 (Fe(-OC2H5)3)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|Fe(O-1,O-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,Fe-1)|O(C-1,Fe-1)|O(C-1,Fe-1)",
    desc: "エタノール由来の3つのエトキシ基を持つ鉄アルコキシドだ。酸化鉄コーティングや触媒担体作製の前駆体として扱われ、3方向へ伸びるエトキシ鎖の広がりが特徴的である。",
    model3D: {
      atoms: [
        { type: "Fe", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.82, z: 0.0 },
        { type: "O", x: -1.58, y: -0.91, z: 0.0 },
        { type: "O", x: 1.58, y: -0.91, z: 0.0 },
        { type: "C", x: 1.15, y: 2.65, z: 0.0 },
        { type: "C", x: -2.88, y: -0.32, z: 0.0 },
        { type: "C", x: 1.72, y: -2.32, z: 0.0 },
        { type: "C", x: 0.85, y: 4.14, z: 0.0 },
        { type: "C", x: -4.02, y: -1.32, z: 0.0 },
        { type: "C", x: 3.16, y: -2.82, z: 0.0 },
        { type: "H", x: 1.75, y: 2.42, z: 0.89 },
        { type: "H", x: 1.75, y: 2.42, z: -0.89 },
        { type: "H", x: -3.02, y: 0.30, z: 0.89 },
        { type: "H", x: -3.02, y: 0.30, z: -0.89 },
        { type: "H", x: 1.25, y: -2.75, z: 0.89 },
        { type: "H", x: 1.25, y: -2.75, z: -0.89 },
        { type: "H", x: 1.78, y: 4.72, z: 0.0 },
        { type: "H", x: 0.25, y: 4.42, z: 0.89 },
        { type: "H", x: 0.25, y: 4.42, z: -0.89 },
        { type: "H", x: -4.98, y: -0.80, z: 0.0 },
        { type: "H", x: -3.98, y: -1.94, z: 0.89 },
        { type: "H", x: -3.98, y: -1.94, z: -0.89 },
        { type: "H", x: 3.22, y: -3.91, z: 0.0 },
        { type: "H", x: 3.68, y: -2.42, z: 0.89 },
        { type: "H", x: 3.68, y: -2.42, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 4, to: 7, order: 1 },
        { from: 5, to: 8, order: 1 },
        { from: 6, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 },
        { from: 5, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 6, to: 15, order: 1 },
        { from: 7, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 7, to: 18, order: 1 },
        { from: 8, to: 19, order: 1 },
        { from: 8, to: 20, order: 1 },
        { from: 8, to: 21, order: 1 },
        { from: 9, to: 22, order: 1 },
        { from: 9, to: 23, order: 1 },
        { from: 9, to: 24, order: 1 }
      ]
    }
  },
  {
    id: "Fe(CH3)3",
    formula: "Fe(CH3)3",
    name: "トリメチル鉄 (Trimethyliron)",
    geometry: "三角平面Fe中心＋3つのメチル基 (Fe(CH3)3)",
    signature: "C(Fe-1,H-1,H-1,H-1)|C(Fe-1,H-1,H-1,H-1)|C(Fe-1,H-1,H-1,H-1)|Fe(C-1,C-1,C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "3価の鉄原子に3つのメチル基が直接結合した有機鉄モデルだ。鉄触媒によるクロスカップリング反応の活性種イメージを掴みやすいシンプルな骨格を持つ。",
    model3D: {
      atoms: [
        { type: "Fe", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: 0.0, y: 1.98, z: 0.0 },
        { type: "C", x: -1.71, y: -0.99, z: 0.0 },
        { type: "C", x: 1.71, y: -0.99, z: 0.0 },
        { type: "H", x: 0.0, y: 2.52, z: 0.95 },
        { type: "H", x: 0.89, y: 2.35, z: -0.52 },
        { type: "H", x: -0.89, y: 2.35, z: -0.52 },
        { type: "H", x: -2.62, y: -0.40, z: 0.0 },
        { type: "H", x: -1.75, y: -1.62, z: 0.89 },
        { type: "H", x: -1.75, y: -1.62, z: -0.89 },
        { type: "H", x: 2.62, y: -0.40, z: 0.0 },
        { type: "H", x: 1.75, y: -1.62, z: 0.89 },
        { type: "H", x: 1.75, y: -1.62, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 }
      ]
    }
  },
  {
    id: "Fe(C2H5)3",
    formula: "Fe(C2H5)3",
    name: "トリエチル鉄 (Triethyliron)",
    geometry: "三角平面Fe中心＋3つのエチル基 (Fe(C2H5)3)",
    signature: "C(C-1,Fe-1,H-1,H-1)|C(C-1,Fe-1,H-1,H-1)|C(C-1,Fe-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|Fe(C-1,C-1,C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "3価の鉄中心から3方向へエチル基が伸びる有機鉄分子だ。トリメチル鉄と比べると腕が1段長くなり、3回対称の立体シルエットが3Dビューアで際立つ。",
    model3D: {
      atoms: [
        { type: "Fe", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: 0.0, y: 1.98, z: 0.0 },
        { type: "C", x: -1.71, y: -0.99, z: 0.0 },
        { type: "C", x: 1.71, y: -0.99, z: 0.0 },
        { type: "C", x: 1.25, y: 2.86, z: 0.0 },
        { type: "C", x: -3.10, y: -0.35, z: 0.0 },
        { type: "C", x: 1.85, y: -2.51, z: 0.0 },
        { type: "H", x: -0.62, y: 2.25, z: 0.89 },
        { type: "H", x: -0.62, y: 2.25, z: -0.89 },
        { type: "H", x: -1.65, y: -1.62, z: 0.89 },
        { type: "H", x: -1.65, y: -1.62, z: -0.89 },
        { type: "H", x: 2.28, y: -0.68, z: 0.89 },
        { type: "H", x: 2.28, y: -0.68, z: -0.89 },
        { type: "H", x: 1.25, y: 3.95, z: 0.0 },
        { type: "H", x: 1.85, y: 2.58, z: 0.89 },
        { type: "H", x: 1.85, y: 2.58, z: -0.89 },
        { type: "H", x: -3.95, y: -1.04, z: 0.0 },
        { type: "H", x: -3.18, y: 0.28, z: 0.89 },
        { type: "H", x: -3.18, y: 0.28, z: -0.89 },
        { type: "H", x: 2.91, y: -2.78, z: 0.0 },
        { type: "H", x: 1.38, y: -2.95, z: 0.89 },
        { type: "H", x: 1.38, y: -2.95, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 },
        { from: 4, to: 13, order: 1 },
        { from: 4, to: 14, order: 1 },
        { from: 4, to: 15, order: 1 },
        { from: 5, to: 16, order: 1 },
        { from: 5, to: 17, order: 1 },
        { from: 5, to: 18, order: 1 },
        { from: 6, to: 19, order: 1 },
        { from: 6, to: 20, order: 1 },
        { from: 6, to: 21, order: 1 }
      ]
    }
  },
{
    id: "AuOH",
    formula: "AuOH",
    name: "水酸化金(I) (Gold(I) Hydroxide)",
    geometry: "折れ線構造 (Au-O-H)",
    signature: "Au(O-1)|H(O-1)|O(Au-1,H-1)",
    desc: "1価の金原子にヒドロキシ基が結合したシンプルな水酸化物モデルだ。金触媒表面での水酸基種や、酸化金(I)へ脱水する前駆体イメージを掴みやすい分子である。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Au", x: -2.02, y: 0.0, z: 0.0 },
        { type: "H", x: 0.35, y: 0.90, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "AuOCH3",
    formula: "AuOCH3",
    name: "金(I)メトキシド (Gold(I) Methoxide)",
    geometry: "折れ線O骨格＋四面体メチル基 (Au-O-CH3)",
    signature: "Au(O-1)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|O(Au-1,C-1)",
    desc: "メタノール由来の1価金アルコキシドだ。有機合成における金触媒反応の中間体や、銀メトキシド（AgOCH3）との貴金属比較モデルとして見やすい構造を持つ。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Au", x: -2.02, y: 0.0, z: 0.0 },
        { type: "C", x: 1.23, y: 0.71, z: 0.0 },
        { type: "H", x: 2.08, y: 0.03, z: 0.0 },
        { type: "H", x: 1.28, y: 1.34, z: 0.89 },
        { type: "H", x: 1.28, y: 1.34, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "AuOC2H5",
    formula: "AuOC2H5",
    name: "金(I)エトキシド (Gold(I) Ethoxide)",
    geometry: "折れ線O骨格＋エチル鎖 (Au-O-CH2-CH3)",
    signature: "Au(O-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(Au-1,C-1)",
    desc: "エタノール由来の1価金アルコキシドだ。酸素を介した金-有機鎖のつながりを3Dビューアで確認でき、銀エトキシド（AgOC2H5）と対比しやすい分子である。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Au", x: -2.02, y: 0.0, z: 0.0 },
        { type: "C", x: 1.23, y: 0.71, z: 0.0 },
        { type: "C", x: 2.55, y: -0.05, z: 0.0 },
        { type: "H", x: 1.23, y: 1.34, z: 0.89 },
        { type: "H", x: 1.23, y: 1.34, z: -0.89 },
        { type: "H", x: 3.49, y: 0.49, z: 0.0 },
        { type: "H", x: 2.55, y: -0.68, z: 0.89 },
        { type: "H", x: 2.55, y: -0.68, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "CH3Au",
    formula: "CH3Au",
    name: "メチル金 (Methylgold)",
    geometry: "四面体メチル基＋Au単結合 (Au-CH3)",
    signature: "Au(C-1)|C(Au-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "1価の金原子にメチル基が直接結合した単純な有機金化合物だ。有機金属化学における金-炭素結合の基本骨格として、配位子付き錯体の土台イメージを掴みやすい。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Au", x: -2.05, y: 0.0, z: 0.0 },
        { type: "H", x: 0.36, y: 1.03, z: 0.0 },
        { type: "H", x: 0.36, y: -0.51, z: 0.89 },
        { type: "H", x: 0.36, y: -0.51, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "C2H5Au",
    formula: "C2H5Au",
    name: "エチル金 (Ethylgold)",
    geometry: "四面体鎖状構造 (Au-CH2-CH3)",
    signature: "Au(C-1)|C(Au-1,C-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "エチル基が1価の金原子に直接結合した有機金分子だ。エチル銀（C2H5Ag）と同じ骨格を持ち、貴金属とアルキル鎖の組み合わせを3Dビューアで比べられる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: 1.32, y: 0.76, z: 0.0 },
        { type: "Au", x: -2.05, y: 0.0, z: 0.0 },
        { type: "H", x: 0.0, y: -0.63, z: 0.89 },
        { type: "H", x: 0.0, y: -0.63, z: -0.89 },
        { type: "H", x: 2.18, y: 0.10, z: 0.0 },
        { type: "H", x: 1.37, y: 1.39, z: 0.89 },
        { type: "H", x: 1.37, y: 1.39, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 }
      ]
    }
  },

{
    id: "SiO2",
    formula: "SiO2",
    name: "水晶 / クォーツ (Quartz)",
    geometry: "直線構造 (O=Si=O)",
    signature: "O(Si-2)|O(Si-2)|Si(O-2,O-2)",
    desc: "二酸化ケイ素からなる最も代表的な宝石鉱物だ。ケイ素原子の両側に酸素が二重結合する基本骨格を持ち、水晶や石英の出発点となる。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.60, y: 0.0, z: 0.0 },
        { type: "O", x: 1.60, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 2 }
      ]
    }
  },
  {
    id: "Si3O6",
    formula: "Si3O6",
    name: "アメジスト骨格 / 環状石英 (Cyclotrisiloxane Quartz)",
    geometry: "平面6員環構造 (Si-O 環状骨格)",
    signature: "O(Si-1,Si-1)|O(Si-1,Si-1)|O(Si-1,Si-1)|O(Si-2)|O(Si-2)|O(Si-2)|Si(O-1,O-1,O-2)|Si(O-1,O-1,O-2)|Si(O-1,O-1,O-2)",
    desc: "ケイ素と酸素が交互に連なる6員環に、3つの末端酸素が二重結合した環状シリカ骨格だ。水晶の結晶ネットワークを3Dビューアで観察できる。",
    model3D: {
      atoms: [
        { type: "Si", x: 1.60, y: 0.0, z: 0.0 },
        { type: "O", x: 0.80, y: 1.39, z: 0.0 },
        { type: "Si", x: -0.80, y: 1.39, z: 0.0 },
        { type: "O", x: -1.60, y: 0.0, z: 0.0 },
        { type: "Si", x: -0.80, y: -1.39, z: 0.0 },
        { type: "O", x: 0.80, y: -1.39, z: 0.0 },
        { type: "O", x: 3.15, y: 0.0, z: 0.0 },
        { type: "O", x: -1.58, y: 2.73, z: 0.0 },
        { type: "O", x: -1.58, y: -2.73, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 2 },
        { from: 2, to: 7, order: 2 },
        { from: 4, to: 8, order: 2 }
      ]
    }
  },
  {
    id: "Si2C2",
    formula: "Si2C2",
    name: "モアッサナイト骨格 (Moissanite Unit)",
    geometry: "平面4員環構造 (Si=C 環状骨格)",
    signature: "C(Si-2,Si-2)|C(Si-2,Si-2)|Si(C-2,C-2)|Si(C-2,C-2)",
    desc: "ダイヤモンドに匹敵する屈折率と輝きを持つ炭化ケイ素（SiC）の環状結晶ユニットだ。4価のケイ素と炭素が二重結合で交互に閉じた高対称構造をとる。",
    model3D: {
      atoms: [
        { type: "Si", x: 1.24, y: 0.0, z: 0.0 },
        { type: "C", x: 0.0, y: 1.24, z: 0.0 },
        { type: "Si", x: -1.24, y: 0.0, z: 0.0 },
        { type: "C", x: 0.0, y: -1.24, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 0, order: 2 }
      ]
    }
  },
  {
    id: "AlOOH",
    formula: "AlO(OH)",
    name: "ズルタナイト / ダイアスポア (Zultanite)",
    geometry: "折れ線鎖状構造 (O=Al-O-H)",
    signature: "Al(O-1,O-2)|H(O-1)|O(Al-1,H-1)|O(Al-2)",
    desc: "光源によってグリーンからピンク系へ劇的に変色する希少宝石ダイアスポアの基本分子だ。3価のアルミニウムにオキソ酸素とヒドロキシ基が結合する。",
    model3D: {
      atoms: [
        { type: "Al", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.65, y: 0.0, z: 0.0 },
        { type: "O", x: 1.75, y: 0.0, z: 0.0 },
        { type: "H", x: 2.35, y: 0.78, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "Mg2SiO4",
    formula: "Mg2SiO4",
    name: "ペリドット / 苦土カンラン石 (Peridot)",
    geometry: "スピロ四面体構造 (Mg-O2-Si-O2-Mg)",
    signature: "Mg(O-1,O-1)|Mg(O-1,O-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "地球のマントルや隕石にも含まれる鮮やかな黄緑色の8月の誕生石だ。中央のSiO4四面体を2つのマグネシウム原子が直交する面で架橋している。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.05, y: 1.15, z: 0.0 },
        { type: "O", x: -1.05, y: -1.15, z: 0.0 },
        { type: "O", x: 1.05, y: 0.0, z: 1.15 },
        { type: "O", x: 1.05, y: 0.0, z: -1.15 },
        { type: "Mg", x: -2.55, y: 0.0, z: 0.0 },
        { type: "Mg", x: 2.55, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 5, to: 1, order: 1 },
        { from: 5, to: 2, order: 1 },
        { from: 6, to: 3, order: 1 },
        { from: 6, to: 4, order: 1 }
      ]
    }
  },
{
    id: "MgAl2O4",
    formula: "MgAl2O4",
    name: "レッドスピネル母体 (Spinel)",
    geometry: "縮合環骨格 (Mg-O2-Al2-O2)",
    signature: "Al(O-1,O-1,O-1)|Al(O-1,O-1,O-1)|Mg(O-1,O-1)|O(Al-1,Al-1)|O(Al-1,Al-1)|O(Al-1,Mg-1)|O(Al-1,Mg-1)",
    desc: "かつてルビーと混同された歴史を持つ代表的な宝石スピネルの基本骨格だ。2つのアルミニウムを酸素が二重架橋し、マグネシウムと環を閉じる。",
    model3D: {
      atoms: [
        { type: "Mg", x: -2.40, y: 0.0, z: 0.0 },
        { type: "O", x: -1.10, y: 1.25, z: 0.0 },
        { type: "O", x: -1.10, y: -1.25, z: 0.0 },
        { type: "Al", x: 0.65, y: 1.20, z: 0.0 },
        { type: "Al", x: 0.65, y: -1.20, z: 0.0 },
        { type: "O", x: 1.75, y: 0.0, z: 0.95 },
        { type: "O", x: 1.75, y: 0.0, z: -0.95 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 4, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "ZnAl2O4",
    formula: "ZnAl2O4",
    name: "ブルースピネル / ガーナイト (Gahnite)",
    geometry: "縮合環骨格 (Zn-O2-Al2-O2)",
    signature: "Al(O-1,O-1,O-1)|Al(O-1,O-1,O-1)|O(Al-1,Al-1)|O(Al-1,Al-1)|O(Al-1,Zn-1)|O(Al-1,Zn-1)|Zn(O-1,O-1)",
    desc: "スピネルのマグネシウムが亜鉛に置き換わった亜鉛スピネルだ。深い青や緑の結晶として産出し、Mg体と同じ骨格で元素の違いを比較できる。",
    model3D: {
      atoms: [
        { type: "Zn", x: -2.42, y: 0.0, z: 0.0 },
        { type: "O", x: -1.10, y: 1.25, z: 0.0 },
        { type: "O", x: -1.10, y: -1.25, z: 0.0 },
        { type: "Al", x: 0.65, y: 1.20, z: 0.0 },
        { type: "Al", x: 0.65, y: -1.20, z: 0.0 },
        { type: "O", x: 1.75, y: 0.0, z: 0.95 },
        { type: "O", x: 1.75, y: 0.0, z: -0.95 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 4, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "Al2SiO5",
    formula: "Al2SiO5",
    name: "カイヤナイト / 藍晶石 (Kyanite)",
    geometry: "架橋ケージ構造 (Al-O-Al + SiO4)",
    signature: "Al(O-1,O-1,O-1)|Al(O-1,O-1,O-1)|O(Al-1,Al-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "深いサファイアブルーで知られるケイ酸アルミニウム宝石だ。SiO4四面体を2つのアルミニウムが挟み、さらに頂点の酸素で橋渡しされた立体ケージ構造をとる。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: -0.35, z: 0.0 },
        { type: "O", x: -1.05, y: -1.35, z: 0.65 },
        { type: "O", x: -1.05, y: -1.35, z: -0.65 },
        { type: "O", x: 1.05, y: -1.35, z: 0.65 },
        { type: "O", x: 1.05, y: -1.35, z: -0.65 },
        { type: "Al", x: -1.65, y: 0.35, z: 0.0 },
        { type: "Al", x: 1.65, y: 0.35, z: 0.0 },
        { type: "O", x: 0.0, y: 1.45, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 5, to: 1, order: 1 },
        { from: 5, to: 2, order: 1 },
        { from: 6, to: 3, order: 1 },
        { from: 6, to: 4, order: 1 },
        { from: 5, to: 7, order: 1 },
        { from: 6, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "CaTiSiO5",
    formula: "CaTiSiO5",
    name: "スフェーン / チタン石 (Sphene)",
    geometry: "チタニル架橋四面体 (Ca-O2-Si-O2-Ti=O)",
    signature: "Ca(O-1,O-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Si-1,Ti-1)|O(Si-1,Ti-1)|O(Ti-2)|Si(O-1,O-1,O-1,O-1)|Ti(O-1,O-1,O-2)",
    desc: "ダイヤモンドを超える強い虹色の分散光（ファイア）を放つ希少宝石だ。SiO4四面体の片側にカルシウム、反対側にチタニル基（Ti=O）が結合する。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.05, y: 1.15, z: 0.0 },
        { type: "O", x: -1.05, y: -1.15, z: 0.0 },
        { type: "O", x: 1.05, y: 0.0, z: 1.15 },
        { type: "O", x: 1.05, y: 0.0, z: -1.15 },
        { type: "Ca", x: -2.65, y: 0.0, z: 0.0 },
        { type: "Ti", x: 2.55, y: 0.0, z: 0.0 },
        { type: "O", x: 4.18, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 5, to: 1, order: 1 },
        { from: 5, to: 2, order: 1 },
        { from: 6, to: 3, order: 1 },
        { from: 6, to: 4, order: 1 },
        { from: 6, to: 7, order: 2 }
      ]
    }
  },
  {
    id: "Al2SiO4F2",
    formula: "Al2SiO4F2",
    name: "フッ素トパーズ (Fluorotopaz)",
    geometry: "フッ素末端スピロ構造 (F-Al-O2-Si-O2-Al-F)",
    signature: "Al(F-1,O-1,O-1)|Al(F-1,O-1,O-1)|F(Al-1)|F(Al-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "11月の誕生石として親しまれるトパーズのフッ素端成分だ。中央のSiO4四面体を2つのアルミニウムが挟み、両端をフッ素原子がキャップしている。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.05, y: 1.15, z: 0.0 },
        { type: "O", x: -1.05, y: -1.15, z: 0.0 },
        { type: "O", x: 1.05, y: 0.0, z: 1.15 },
        { type: "O", x: 1.05, y: 0.0, z: -1.15 },
        { type: "Al", x: -2.45, y: 0.0, z: 0.0 },
        { type: "Al", x: 2.45, y: 0.0, z: 0.0 },
        { type: "F", x: -4.15, y: 0.0, z: 0.0 },
        { type: "F", x: 4.15, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 5, to: 1, order: 1 },
        { from: 5, to: 2, order: 1 },
        { from: 6, to: 3, order: 1 },
        { from: 6, to: 4, order: 1 },
        { from: 5, to: 7, order: 1 },
        { from: 6, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "Al2SiO4OH2",
    formula: "Al2SiO4(OH)2",
    name: "インペリアルトパーズ (Imperial Topaz)",
    geometry: "ヒドロキシ末端スピロ構造 (HO-Al-O2-Si-O2-Al-OH)",
    signature: "Al(O-1,O-1,O-1)|Al(O-1,O-1,O-1)|H(O-1)|H(O-1)|O(Al-1,H-1)|O(Al-1,H-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "シェリー酒のような気品ある黄金色を帯びる最高級トパーズのOH端成分だ。フッ素トパーズの両端Fをヒドロキシ基に置換した構造を比較できる。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.05, y: 1.15, z: 0.0 },
        { type: "O", x: -1.05, y: -1.15, z: 0.0 },
        { type: "O", x: 1.05, y: 0.0, z: 1.15 },
        { type: "O", x: 1.05, y: 0.0, z: -1.15 },
        { type: "Al", x: -2.45, y: 0.0, z: 0.0 },
        { type: "Al", x: 2.45, y: 0.0, z: 0.0 },
        { type: "O", x: -4.18, y: 0.0, z: 0.0 },
        { type: "O", x: 4.18, y: 0.0, z: 0.0 },
        { type: "H", x: -4.78, y: 0.78, z: 0.0 },
        { type: "H", x: 4.78, y: 0.0, z: 0.78 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 5, to: 1, order: 1 },
        { from: 5, to: 2, order: 1 },
        { from: 6, to: 3, order: 1 },
        { from: 6, to: 4, order: 1 },
        { from: 5, to: 7, order: 1 },
        { from: 6, to: 8, order: 1 },
        { from: 7, to: 9, order: 1 },
        { from: 8, to: 10, order: 1 }
      ]
    }
  },

{
    id: "CuSiO3",
    formula: "CuSiO3",
    name: "クリソコラ / 珪孔雀石 (Chrysocolla)",
    geometry: "4員環オキソ骨格 (O=Si-O2-Cu)",
    signature: "Cu(O-1,O-1)|O(Cu-1,Si-1)|O(Cu-1,Si-1)|O(Si-2)|Si(O-1,O-1,O-2)",
    desc: "ターコイズに似た鮮やかな青緑色を帯びる銅のケイ酸塩宝石だ。銅とケイ素が2つの酸素で4員環を結び、末端にSi=O二重結合を持つ。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.70, y: 0.0, z: 0.0 },
        { type: "O", x: -0.40, y: 1.15, z: 0.0 },
        { type: "O", x: -0.40, y: -1.15, z: 0.0 },
        { type: "O", x: 2.28, y: 0.0, z: 0.0 },
        { type: "Cu", x: -1.85, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 2 },
        { from: 4, to: 1, order: 1 },
        { from: 4, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "Zn2SiO4",
    formula: "Zn2SiO4",
    name: "ウィレマイト / 蛍光珪亜鉛鉱 (Willemite)",
    geometry: "スピロ四面体構造 (Zn-O2-Si-O2-Zn)",
    signature: "O(Si-1,Zn-1)|O(Si-1,Zn-1)|O(Si-1,Zn-1)|O(Si-1,Zn-1)|Si(O-1,O-1,O-1,O-1)|Zn(O-1,O-1)|Zn(O-1,O-1)",
    desc: "紫外線を当てると強烈なネオングリーンに発光する希少な蛍光鉱物だ。ペリドット（Mg2SiO4）のマグネシウムを亜鉛に置き換えたスピロ骨格を持つ。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: -1.05, y: 1.15, z: 0.0 },
        { type: "O", x: -1.05, y: -1.15, z: 0.0 },
        { type: "O", x: 1.05, y: 0.0, z: 1.15 },
        { type: "O", x: 1.05, y: 0.0, z: -1.15 },
        { type: "Zn", x: -2.58, y: 0.0, z: 0.0 },
        { type: "Zn", x: 2.58, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 5, to: 1, order: 1 },
        { from: 5, to: 2, order: 1 },
        { from: 6, to: 3, order: 1 },
        { from: 6, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CaSiO3",
    formula: "CaSiO3",
    name: "ウォラストナイト / 珪灰石 (Wollastonite)",
    geometry: "4員環オキソ骨格 (O=Si-O2-Ca)",
    signature: "Ca(O-1,O-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Si-2)|Si(O-1,O-1,O-2)",
    desc: "絹糸のような光沢を持つ白色の繊維状ケイ酸塩鉱物だ。カルシウムとケイ素が酸素架橋で結ばれ、工業用セラミックスの原料としても重要である。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.72, y: 0.0, z: 0.0 },
        { type: "O", x: -0.38, y: 1.16, z: 0.0 },
        { type: "O", x: -0.38, y: -1.16, z: 0.0 },
        { type: "O", x: 2.30, y: 0.0, z: 0.0 },
        { type: "Ca", x: -2.02, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 2 },
        { from: 4, to: 1, order: 1 },
        { from: 4, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "MgSiO3",
    formula: "MgSiO3",
    name: "エンスタタイト / 頑火輝石 (Enstatite)",
    geometry: "4員環オキソ骨格 (O=Si-O2-Mg)",
    signature: "Mg(O-1,O-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|O(Si-2)|Si(O-1,O-1,O-2)",
    desc: "深い緑や茶褐色の結晶として産出し、隕石や地球下部マントルの主要構成鉱物でもある輝石族の宝石だ。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.70, y: 0.0, z: 0.0 },
        { type: "O", x: -0.40, y: 1.15, z: 0.0 },
        { type: "O", x: -0.40, y: -1.15, z: 0.0 },
        { type: "O", x: 2.28, y: 0.0, z: 0.0 },
        { type: "Mg", x: -1.90, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 2 },
        { from: 4, to: 1, order: 1 },
        { from: 4, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "CaTiO3",
    formula: "CaTiO3",
    name: "ペロブスカイト / 灰チタン石 (Perovskite)",
    geometry: "4員環チタニル骨格 (O=Ti-O2-Ca)",
    signature: "Ca(O-1,O-1)|O(Ca-1,Ti-1)|O(Ca-1,Ti-1)|O(Ti-2)|Ti(O-1,O-1,O-2)",
    desc: "次世代太陽電池の結晶構造名としても有名なチタン酸カルシウム鉱物だ。ウォラストナイトのケイ素を4価のチタンに置換した構造をとる。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.78, y: 0.0, z: 0.0 },
        { type: "O", x: -0.42, y: 1.22, z: 0.0 },
        { type: "O", x: -0.42, y: -1.22, z: 0.0 },
        { type: "O", x: 2.42, y: 0.0, z: 0.0 },
        { type: "Ca", x: -2.08, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 2 },
        { from: 4, to: 1, order: 1 },
        { from: 4, to: 2, order: 1 }
      ]
    }
  },
{
    id: "NaAlSi2O6",
    formula: "NaAlSi2O6",
    name: "ジェダイト / 本翡翠・硬玉 (Jadeite)",
    geometry: "架橋6員環骨格 (Na-O-Si2-Al-O5)",
    signature: "Al(O-1,O-1,O-1)|Na(O-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Na-1,Si-1)|O(Si-1,Si-1)|O(Si-2)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-2)",
    desc: "東洋を代表する深い緑の宝石、本翡翠（硬玉）の基本分子だ。ケイ素とアルミニウムが酸素を介して立体的に架橋し、末端にナトリウムが結合する。",
    model3D: {
      atoms: [
        { type: "Si", x: -1.35, y: 0.95, z: 0.0 },
        { type: "O", x: 0.0, y: 1.65, z: 0.0 },
        { type: "Si", x: 1.35, y: 0.95, z: 0.0 },
        { type: "O", x: 1.35, y: -0.65, z: 0.85 },
        { type: "Al", x: 0.0, y: -1.45, z: 0.0 },
        { type: "O", x: -1.35, y: -0.65, z: 0.0 },
        { type: "O", x: -2.75, y: 1.70, z: 0.0 },
        { type: "O", x: 2.75, y: 1.65, z: 0.0 },
        { type: "Na", x: 4.35, y: 0.85, z: 0.0 },
        { type: "O", x: 1.35, y: -0.65, z: -0.85 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 2 },
        { from: 2, to: 7, order: 1 },
        { from: 7, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 4, to: 9, order: 1 }
      ]
    }
  },
  {
    id: "LiAlSi2O6",
    formula: "LiAlSi2O6",
    name: "クンツァイト / リシア輝石 (Kunzite)",
    geometry: "架橋6員環骨格 (Li-O-Si2-Al-O5)",
    signature: "Al(O-1,O-1,O-1)|Li(O-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Li-1,Si-1)|O(Si-1,Si-1)|O(Si-2)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-2)",
    desc: "優美なライラックピンクを帯びる宝石クンツァイトの基本骨格だ。本翡翠（NaAlSi2O6）のナトリウムがリチウムに置き換わった同型構造を持つ。",
    model3D: {
      atoms: [
        { type: "Si", x: -1.35, y: 0.95, z: 0.0 },
        { type: "O", x: 0.0, y: 1.65, z: 0.0 },
        { type: "Si", x: 1.35, y: 0.95, z: 0.0 },
        { type: "O", x: 1.35, y: -0.65, z: 0.85 },
        { type: "Al", x: 0.0, y: -1.45, z: 0.0 },
        { type: "O", x: -1.35, y: -0.65, z: 0.0 },
        { type: "O", x: -2.75, y: 1.70, z: 0.0 },
        { type: "O", x: 2.75, y: 1.65, z: 0.0 },
        { type: "Li", x: 4.18, y: 0.95, z: 0.0 },
        { type: "O", x: 1.35, y: -0.65, z: -0.85 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 2 },
        { from: 2, to: 7, order: 1 },
        { from: 7, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 4, to: 9, order: 1 }
      ]
    }
  },
  {
    id: "CaMgSi2O6",
    formula: "CaMgSi2O6",
    name: "クロムダイオプサイド母体 (Diopside)",
    geometry: "3連スピロ環骨格 (Ca-O2-Si-O2-Si-O2-Mg)",
    signature: "Ca(O-1,O-1)|Mg(O-1,O-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|O(Si-1,Si-1)|O(Si-1,Si-1)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "エメラルドに匹敵する深い緑を放つ宝石ダイオプサイドの母体だ。中央のSi2O2環を挟んでカルシウムとマグネシウムが直交するスピロ環を連ねる。",
    model3D: {
      atoms: [
        { type: "Si", x: -1.15, y: 0.0, z: 0.0 },
        { type: "Si", x: 1.15, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.12, z: 0.0 },
        { type: "O", x: 0.0, y: -1.12, z: 0.0 },
        { type: "O", x: -2.25, y: 0.0, z: 1.12 },
        { type: "O", x: -2.25, y: 0.0, z: -1.12 },
        { type: "Ca", x: -3.85, y: 0.0, z: 0.0 },
        { type: "O", x: 2.25, y: 0.0, z: 1.12 },
        { type: "O", x: 2.25, y: 0.0, z: -1.12 },
        { type: "Mg", x: 3.72, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 6, to: 4, order: 1 },
        { from: 6, to: 5, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 9, to: 7, order: 1 },
        { from: 9, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "Cu2OH2CO3",
    formula: "Cu2(OH)2CO3",
    name: "マラカイト / 孔雀石 (Malachite)",
    geometry: "対称鎖状炭酸銅構造 (HO-Cu-O-CO-O-Cu-OH)",
    signature: "C(O-1,O-1,O-2)|Cu(O-1,O-1)|Cu(O-1,O-1)|H(O-1)|H(O-1)|O(C-1,Cu-1)|O(C-1,Cu-1)|O(C-2)|O(Cu-1,H-1)|O(Cu-1,H-1)",
    desc: "孔雀の羽のような深い緑の縞模様で知られる塩基性炭酸銅の宝石だ。中央の炭酸基の両側を2つの銅原子とヒドロキシ基が対称に挟んでいる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.45, z: 0.0 },
        { type: "O", x: 0.0, y: 1.72, z: 0.0 },
        { type: "O", x: -1.18, y: -0.22, z: 0.0 },
        { type: "O", x: 1.18, y: -0.22, z: 0.0 },
        { type: "Cu", x: -2.88, y: 0.35, z: 0.0 },
        { type: "Cu", x: 2.88, y: 0.35, z: 0.0 },
        { type: "O", x: -4.55, y: -0.25, z: 0.0 },
        { type: "O", x: 4.55, y: -0.25, z: 0.0 },
        { type: "H", x: -5.18, y: 0.52, z: 0.0 },
        { type: "H", x: 5.18, y: 0.52, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 },
        { from: 4, to: 6, order: 1 },
        { from: 5, to: 7, order: 1 },
        { from: 6, to: 8, order: 1 },
        { from: 7, to: 9, order: 1 }
      ]
    }
  },
  {
    id: "Cu3CO32OH2",
    formula: "Cu3(CO3)2(OH)2",
    name: "アズライト / 藍銅鉱 (Azurite)",
    geometry: "長鎖状複炭酸銅構造 (HO-Cu-CO3-Cu-CO3-Cu-OH)",
    signature: "C(O-1,O-1,O-2)|C(O-1,O-1,O-2)|Cu(O-1,O-1)|Cu(O-1,O-1)|Cu(O-1,O-1)|H(O-1)|H(O-1)|O(C-1,Cu-1)|O(C-1,Cu-1)|O(C-1,Cu-1)|O(C-1,Cu-1)|O(C-2)|O(C-2)|O(Cu-1,H-1)|O(Cu-1,H-1)",
    desc: "マラカイトと対をなす深い群青色の宝石、藍銅鉱だ。中央の銅原子が2つの炭酸基を橋渡しし、両端にさらに銅とヒドロキシ基が連なる15原子構造をとる。",
    model3D: {
      atoms: [
        { type: "Cu", x: 0.0, y: -0.45, z: 0.0 },
        { type: "O", x: -1.68, y: -0.15, z: 0.0 },
        { type: "O", x: 1.68, y: -0.15, z: 0.0 },
        { type: "C", x: -2.75, y: 0.65, z: 0.0 },
        { type: "C", x: 2.75, y: 0.65, z: 0.0 },
        { type: "O", x: -2.65, y: 1.92, z: 0.0 },
        { type: "O", x: 2.65, y: 1.92, z: 0.0 },
        { type: "O", x: -3.95, y: 0.0, z: 0.0 },
        { type: "O", x: 3.95, y: 0.0, z: 0.0 },
        { type: "Cu", x: -5.58, y: 0.62, z: 0.0 },
        { type: "Cu", x: 5.58, y: 0.62, z: 0.0 },
        { type: "O", x: -7.22, y: 0.0, z: 0.0 },
        { type: "O", x: 7.22, y: 0.0, z: 0.0 },
        { type: "H", x: -7.85, y: 0.78, z: 0.0 },
        { type: "H", x: 7.85, y: 0.78, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 2 },
        { from: 4, to: 6, order: 2 },
        { from: 3, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 7, to: 9, order: 1 },
        { from: 8, to: 10, order: 1 },
        { from: 9, to: 11, order: 1 },
        { from: 10, to: 12, order: 1 },
        { from: 11, to: 13, order: 1 },
        { from: 12, to: 14, order: 1 }
      ]
    }
  },
  {
    id: "CaB2Si2O8",
    formula: "CaB2Si2O8",
    name: "ダンビュライト / ダンブリ石 (Danburite)",
    geometry: "ホウケイ酸塩ケージ構造 (Ca + B2O + Si2O)",
    signature: "B(O-1,O-1,O-1)|B(O-1,O-1,O-1)|Ca(O-1,O-1)|O(B-1,B-1)|O(B-1,Si-1)|O(B-1,Si-1)|O(B-1,Si-1)|O(B-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Si-1,Si-1)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "ダイヤモンドに似た高い透明度と輝きを持つ希少宝石だ。Si-O-Si骨格の上下をホウ素架橋（B-O-B）とカルシウムが立体的に閉じ込めた美しいケージ構造をとる。",
    model3D: {
      atoms: [
        { type: "Si", x: -1.45, y: 0.0, z: 0.0 },
        { type: "Si", x: 1.45, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 0.45, z: 0.0 },
        { type: "O", x: -1.95, y: 1.15, z: 0.95 },
        { type: "O", x: -1.95, y: 1.15, z: -0.95 },
        { type: "O", x: 1.95, y: 1.15, z: 0.95 },
        { type: "O", x: 1.95, y: 1.15, z: -0.95 },
        { type: "B", x: -1.35, y: 2.25, z: 0.0 },
        { type: "B", x: 1.35, y: 2.25, z: 0.0 },
        { type: "O", x: 0.0, y: 2.85, z: 0.0 },
        { type: "O", x: -1.45, y: -1.55, z: 0.0 },
        { type: "O", x: 1.45, y: -1.55, z: 0.0 },
        { type: "Ca", x: 0.0, y: -2.75, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 7, to: 3, order: 1 },
        { from: 7, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 8, to: 5, order: 1 },
        { from: 8, to: 6, order: 1 },
        { from: 7, to: 9, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 0, to: 10, order: 1 },
        { from: 1, to: 11, order: 1 },
        { from: 12, to: 10, order: 1 },
        { from: 12, to: 11, order: 1 }
      ]
    }
  },
{
    id: "KAlSi3O8",
    formula: "KAlSi3O8",
    name: "ムーンストーン / 正長石 (Moonstone)",
    geometry: "架橋8員環長石骨格 (K-O-Si3Al-O7)",
    signature: "Al(O-1,O-1,O-1)|K(O-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(K-1,Si-1)|O(Si-1,Si-1)|O(Si-1,Si-1)|O(Si-2)|O(Si-2)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-2)|Si(O-1,O-1,O-2)",
    desc: "月光のような青いシラー効果で知られる6月の誕生石ムーンストーン（正長石）の基本骨格だ。3つのケイ素とアルミニウムが酸素架橋で立体環を組み、末端にカリウムが結合する。",
    model3D: {
      atoms: [
        { type: "Si", x: -1.80, y: 1.45, z: 0.0 },
        { type: "O", x: 0.0, y: 2.10, z: 0.0 },
        { type: "Si", x: 1.80, y: 1.45, z: 0.0 },
        { type: "O", x: 2.35, y: 0.0, z: 0.0 },
        { type: "Si", x: 1.80, y: -1.45, z: 0.0 },
        { type: "O", x: 0.0, y: -2.05, z: 0.85 },
        { type: "Al", x: -1.80, y: -1.45, z: 0.0 },
        { type: "O", x: -2.35, y: 0.0, z: 0.0 },
        { type: "O", x: -3.15, y: 2.30, z: 0.0 },
        { type: "O", x: 3.15, y: 2.30, z: 0.0 },
        { type: "O", x: 0.0, y: -2.05, z: -0.85 },
        { type: "O", x: 3.15, y: -2.25, z: 0.0 },
        { type: "K", x: 4.95, y: -1.35, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 0, order: 1 },
        { from: 0, to: 8, order: 2 },
        { from: 2, to: 9, order: 2 },
        { from: 4, to: 10, order: 1 },
        { from: 6, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 11, to: 12, order: 1 }
      ]
    }
  },
  {
    id: "NaAlSi3O8",
    formula: "NaAlSi3O8",
    name: "ブルームーンストーン母体 / 曹長石 (Albite)",
    geometry: "架橋8員環長石骨格 (Na-O-Si3Al-O7)",
    signature: "Al(O-1,O-1,O-1)|Na(O-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Na-1,Si-1)|O(Si-1,Si-1)|O(Si-1,Si-1)|O(Si-2)|O(Si-2)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-2)|Si(O-1,O-1,O-2)",
    desc: "正長石と交互に層を重ねることで神秘的な青い閃光を生み出す曹長石の基本分子だ。ムーンストーン（KAlSi3O8）のカリウムをナトリウムに置換した同型構造をとる。",
    model3D: {
      atoms: [
        { type: "Si", x: -1.80, y: 1.45, z: 0.0 },
        { type: "O", x: 0.0, y: 2.10, z: 0.0 },
        { type: "Si", x: 1.80, y: 1.45, z: 0.0 },
        { type: "O", x: 2.35, y: 0.0, z: 0.0 },
        { type: "Si", x: 1.80, y: -1.45, z: 0.0 },
        { type: "O", x: 0.0, y: -2.05, z: 0.85 },
        { type: "Al", x: -1.80, y: -1.45, z: 0.0 },
        { type: "O", x: -2.35, y: 0.0, z: 0.0 },
        { type: "O", x: -3.15, y: 2.30, z: 0.0 },
        { type: "O", x: 3.15, y: 2.30, z: 0.0 },
        { type: "O", x: 0.0, y: -2.05, z: -0.85 },
        { type: "O", x: 3.15, y: -2.25, z: 0.0 },
        { type: "Na", x: 4.75, y: -1.42, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 0, order: 1 },
        { from: 0, to: 8, order: 2 },
        { from: 2, to: 9, order: 2 },
        { from: 4, to: 10, order: 1 },
        { from: 6, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 11, to: 12, order: 1 }
      ]
    }
  },
  {
    id: "CaAl2Si2O8",
    formula: "CaAl2Si2O8",
    name: "ラブラドライト母体 / 灰長石 (Anorthite)",
    geometry: "アルミノケイ酸塩ケージ構造 (Ca + Al2O + Si2O)",
    signature: "Al(O-1,O-1,O-1)|Al(O-1,O-1,O-1)|Ca(O-1,O-1)|O(Al-1,Al-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Si-1,Si-1)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "蝶の羽のような虹色のラブラドレッセンスを放つラブラドライトの端成分（灰長石）だ。月の高地を構成する主要鉱物でもあり、ダンビュライトと同型の立体ケージを組む。",
    model3D: {
      atoms: [
        { type: "Si", x: -1.48, y: 0.0, z: 0.0 },
        { type: "Si", x: 1.48, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 0.48, z: 0.0 },
        { type: "O", x: -2.00, y: 1.18, z: 0.98 },
        { type: "O", x: -2.00, y: 1.18, z: -0.98 },
        { type: "O", x: 2.00, y: 1.18, z: 0.98 },
        { type: "O", x: 2.00, y: 1.18, z: -0.98 },
        { type: "Al", x: -1.42, y: 2.38, z: 0.0 },
        { type: "Al", x: 1.42, y: 2.38, z: 0.0 },
        { type: "O", x: 0.0, y: 3.05, z: 0.0 },
        { type: "O", x: -1.48, y: -1.58, z: 0.0 },
        { type: "O", x: 1.48, y: -1.58, z: 0.0 },
        { type: "Ca", x: 0.0, y: -2.82, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 7, to: 3, order: 1 },
        { from: 7, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 8, to: 5, order: 1 },
        { from: 8, to: 6, order: 1 },
        { from: 7, to: 9, order: 1 },
        { from: 8, to: 9, order: 1 },
        { from: 0, to: 10, order: 1 },
        { from: 1, to: 11, order: 1 },
        { from: 12, to: 10, order: 1 },
        { from: 12, to: 11, order: 1 }
      ]
    }
  },
  {
    id: "Mg3Al2Si3O12",
    formula: "Mg3Al2(SiO4)3",
    name: "パイロープ・ガーネット (Pyrope Garnet)",
    geometry: "3回対称ランタン結晶ケージ (20原子 / D3h型)",
    signature: "Al(O-1,O-1,O-1)|Al(O-1,O-1,O-1)|Mg(O-1,O-1)|Mg(O-1,O-1)|Mg(O-1,O-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "燃えるような深紅を宿す1月の誕生石、パイロープ・ガーネットだ。3つのSiO4四面体を上下のアルミニウムと外周のマグネシウムが束ねる20原子の壮麗な対称ケージ骨格を持つ。",
    model3D: {
      atoms: [
        { type: "Si", x: 2.80, y: 0.0, z: 0.0 },
        { type: "Si", x: -1.40, y: 2.42, z: 0.0 },
        { type: "Si", x: -1.40, y: -2.42, z: 0.0 },
        { type: "O", x: 1.55, y: 0.0, z: 1.15 },
        { type: "O", x: -0.78, y: 1.34, z: 1.15 },
        { type: "O", x: -0.78, y: -1.34, z: 1.15 },
        { type: "O", x: 1.55, y: 0.0, z: -1.15 },
        { type: "O", x: -0.78, y: 1.34, z: -1.15 },
        { type: "O", x: -0.78, y: -1.34, z: -1.15 },
        { type: "O", x: 3.15, y: -1.50, z: 0.0 },
        { type: "O", x: 3.15, y: 1.50, z: 0.0 },
        { type: "O", x: -0.28, y: 3.48, z: 0.0 },
        { type: "O", x: -2.88, y: 1.98, z: 0.0 },
        { type: "O", x: -2.88, y: -1.98, z: 0.0 },
        { type: "O", x: -0.28, y: -3.48, z: 0.0 },
        { type: "Al", x: 0.0, y: 0.0, z: 2.20 },
        { type: "Al", x: 0.0, y: 0.0, z: -2.20 },
        { type: "Mg", x: 1.85, y: 3.20, z: 0.0 },
        { type: "Mg", x: -3.70, y: 0.0, z: 0.0 },
        { type: "Mg", x: 1.85, y: -3.20, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 15, to: 3, order: 1 },
        { from: 15, to: 4, order: 1 },
        { from: 15, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 16, to: 6, order: 1 },
        { from: 16, to: 7, order: 1 },
        { from: 16, to: 8, order: 1 },
        { from: 0, to: 9, order: 1 },
        { from: 0, to: 10, order: 1 },
        { from: 1, to: 11, order: 1 },
        { from: 1, to: 12, order: 1 },
        { from: 2, to: 13, order: 1 },
        { from: 2, to: 14, order: 1 },
        { from: 17, to: 10, order: 1 },
        { from: 17, to: 11, order: 1 },
        { from: 18, to: 12, order: 1 },
        { from: 18, to: 13, order: 1 },
        { from: 19, to: 14, order: 1 },
        { from: 19, to: 9, order: 1 }
      ]
    }
  },
  {
    id: "Ca3Al2Si3O12",
    formula: "Ca3Al2(SiO4)3",
    name: "ツァボライト・ガーネット母体 (Grossular Garnet)",
    geometry: "3回対称ランタン結晶ケージ (20原子 / D3h型)",
    signature: "Al(O-1,O-1,O-1)|Al(O-1,O-1,O-1)|Ca(O-1,O-1)|Ca(O-1,O-1)|Ca(O-1,O-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Al-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "鮮やかなエメラルドグリーンを放つ希少宝石ツァボライトの母体（灰礬柘榴石）だ。400分子目のフィナーレを飾る、20原子の完全対称ガーネット結晶モデルである。",
    model3D: {
      atoms: [
        { type: "Si", x: 2.85, y: 0.0, z: 0.0 },
        { type: "Si", x: -1.43, y: 2.47, z: 0.0 },
        { type: "Si", x: -1.43, y: -2.47, z: 0.0 },
        { type: "O", x: 1.58, y: 0.0, z: 1.15 },
        { type: "O", x: -0.79, y: 1.37, z: 1.15 },
        { type: "O", x: -0.79, y: -1.37, z: 1.15 },
        { type: "O", x: 1.58, y: 0.0, z: -1.15 },
        { type: "O", x: -0.79, y: 1.37, z: -1.15 },
        { type: "O", x: -0.79, y: -1.37, z: -1.15 },
        { type: "O", x: 3.22, y: -1.52, z: 0.0 },
        { type: "O", x: 3.22, y: 1.52, z: 0.0 },
        { type: "O", x: -0.29, y: 3.55, z: 0.0 },
        { type: "O", x: -2.93, y: 2.02, z: 0.0 },
        { type: "O", x: -2.93, y: -2.02, z: 0.0 },
        { type: "O", x: -0.29, y: -3.55, z: 0.0 },
        { type: "Al", x: 0.0, y: 0.0, z: 2.22 },
        { type: "Al", x: 0.0, y: 0.0, z: -2.22 },
        { type: "Ca", x: 1.95, y: 3.38, z: 0.0 },
        { type: "Ca", x: -3.90, y: 0.0, z: 0.0 },
        { type: "Ca", x: 1.95, y: -3.38, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 15, to: 3, order: 1 },
        { from: 15, to: 4, order: 1 },
        { from: 15, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 16, to: 6, order: 1 },
        { from: 16, to: 7, order: 1 },
        { from: 16, to: 8, order: 1 },
        { from: 0, to: 9, order: 1 },
        { from: 0, to: 10, order: 1 },
        { from: 1, to: 11, order: 1 },
        { from: 1, to: 12, order: 1 },
        { from: 2, to: 13, order: 1 },
        { from: 2, to: 14, order: 1 },
        { from: 17, to: 10, order: 1 },
        { from: 17, to: 11, order: 1 },
        { from: 18, to: 12, order: 1 },
        { from: 18, to: 13, order: 1 },
        { from: 19, to: 14, order: 1 },
        { from: 19, to: 9, order: 1 }
      ]
    }
  },

  {
    id: "C2H5SH",
    formula: "C2H5SH",
    name: "エタンチオール (Ethanethiol)",
    geometry: "鎖状チオール構造 (sp3 / 屈曲型)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,S-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(S-1)|S(C-1,H-1)",
    desc: "エタノールの酸素を硫黄に同価置換したチオールだ。極めて強い臭気を持つため、都市ガスのガス漏れ検知用付臭剤として広く利用されている。",
    model3D: {
      atoms: [
        { type: "C", x: -1.45, y: -0.35, z: 0.0 },
        { type: "C", x: 0.0, y: 0.15, z: 0.0 },
        { type: "S", x: 1.38, y: -0.95, z: 0.0 },
        { type: "H", x: -2.12, y: 0.51, z: 0.0 },
        { type: "H", x: -1.65, y: -0.96, z: 0.89 },
        { type: "H", x: -1.65, y: -0.96, z: -0.89 },
        { type: "H", x: 0.18, y: 0.78, z: 0.88 },
        { type: "H", x: 0.18, y: 0.78, z: -0.88 },
        { type: "H", x: 2.42, y: -0.12, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "CH4N2S",
    formula: "CH4N2S",
    name: "チオ尿素 (Thiourea)",
    geometry: "平面三角形骨格 (C2v対称)",
    signature: "C(N-1,N-1,S-2)|H(N-1)|H(N-1)|H(N-1)|H(N-1)|N(C-1,H-1,H-1)|N(C-1,H-1,H-1)|S(C-2)",
    desc: "尿素のカルボニル酸素を硫黄に同価置換した化合物だ。金属イオンと強く錯体を作る性質があり、写真の定着処理や金属メッキ、銀の変色除去などに使われる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.15, z: 0.0 },
        { type: "S", x: 0.0, y: 1.82, z: 0.0 },
        { type: "N", x: -1.18, y: -0.58, z: 0.0 },
        { type: "N", x: 1.18, y: -0.58, z: 0.0 },
        { type: "H", x: -2.05, y: -0.05, z: 0.0 },
        { type: "H", x: -1.18, y: -1.59, z: 0.0 },
        { type: "H", x: 2.05, y: -0.05, z: 0.0 },
        { type: "H", x: 1.18, y: -1.59, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "C3H6S",
    formula: "C3H6S",
    name: "チオアセトン (Thioacetone)",
    geometry: "平面チオカルボニル骨格 (C2v対称)",
    signature: "C(C-1,C-1,S-2)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|S(C-2)",
    desc: "アセトンの酸素を硫黄に同価置換したチオケトンだ。わずかな量でも数百メートル先まで届く強烈な悪臭を放つことで知られ、化学史上屈指の臭気物質として有名である。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.12, z: 0.0 },
        { type: "S", x: 0.0, y: 1.76, z: 0.0 },
        { type: "C", x: -1.32, y: -0.65, z: 0.0 },
        { type: "C", x: 1.32, y: -0.65, z: 0.0 },
        { type: "H", x: -2.14, y: 0.06, z: 0.0 },
        { type: "H", x: -1.38, y: -1.28, z: 0.89 },
        { type: "H", x: -1.38, y: -1.28, z: -0.89 },
        { type: "H", x: 2.14, y: 0.06, z: 0.0 },
        { type: "H", x: 1.38, y: -1.28, z: 0.89 },
        { type: "H", x: 1.38, y: -1.28, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 }
      ]
    }
  },
  {
    id: "C2H4S",
    formula: "C2H4S",
    name: "チイラン / エチレンスルフィド (Thiirane)",
    geometry: "含硫黄3員環構造 (C2v対称)",
    signature: "C(C-1,H-1,H-1,S-1)|C(C-1,H-1,H-1,S-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|S(C-1,C-1)",
    desc: "エチレンオキシドの酸素を硫黄に同価置換した最小の含硫黄複素環化合物だ。3員環の強い環ひずみを持つため反応性が高く、高分子合成や有機合成の中間体として使われる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.75, y: -0.52, z: 0.0 },
        { type: "C", x: 0.75, y: -0.52, z: 0.0 },
        { type: "S", x: 0.0, y: 1.08, z: 0.0 },
        { type: "H", x: -1.28, y: -0.95, z: 0.86 },
        { type: "H", x: -1.28, y: -0.95, z: -0.86 },
        { type: "H", x: 1.28, y: -0.95, z: 0.86 },
        { type: "H", x: 1.28, y: -0.95, z: -0.86 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "CH2S",
    formula: "CH2S",
    name: "チオホルムアルデヒド (Thioformaldehyde)",
    geometry: "平面三角形構造 (C2v対称)",
    signature: "C(H-1,H-1,S-2)|H(C-1)|H(C-1)|S(C-2)",
    desc: "ホルムアルデヒドの酸素を硫黄に同価置換した最小のチオアルデヒドだ。地上では不安定で重合しやすいが、宇宙空間の分子雲では星間分子として安定に観測されている。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: -0.45, z: 0.0 },
        { type: "S", x: 0.0, y: 1.18, z: 0.0 },
        { type: "H", x: -0.94, y: -1.02, z: 0.0 },
        { type: "H", x: 0.94, y: -1.02, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "CH3COSH",
    formula: "CH3COSH",
    name: "チオ酢酸 (Thioacetic Acid)",
    geometry: "平面カルボニル-チオール構造",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,O-2,S-1)|H(C-1)|H(C-1)|H(C-1)|H(S-1)|O(C-2)|S(C-1,H-1)",
    desc: "酢酸のヒドロキシ基の酸素を硫黄に同価置換したチオカルボン酸だ。有機合成でチオール基を導入する際のアセチル化試薬として重要な役割を果たす。",
    model3D: {
      atoms: [
        { type: "C", x: -1.48, y: -0.15, z: 0.0 },
        { type: "C", x: 0.0, y: 0.12, z: 0.0 },
        { type: "O", x: 0.55, y: 1.22, z: 0.0 },
        { type: "S", x: 1.02, y: -1.32, z: 0.0 },
        { type: "H", x: -2.02, y: 0.8, z: 0.0 },
        { type: "H", x: -1.78, y: -0.72, z: 0.88 },
        { type: "H", x: -1.78, y: -0.72, z: -0.88 },
        { type: "H", x: 2.24, y: -0.78, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 1, to: 3, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "C3H8S",
    formula: "C3H8S",
    name: "1-プロパンチオール (1-Propanethiol)",
    geometry: "直鎖アルカンチオール構造",
    signature: "C(C-1,C-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,S-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(S-1)|S(C-1,H-1)",
    desc: "1-プロパノールの酸素を硫黄に同価置換したチオールだ。生の玉ねぎを切ったときに生じる特有のツンとした臭気成分のひとつとして知られている。",
    model3D: {
      atoms: [
        { type: "C", x: -2.18, y: 0.25, z: 0.0 },
        { type: "C", x: -0.78, y: -0.35, z: 0.0 },
        { type: "C", x: 0.28, y: 0.72, z: 0.0 },
        { type: "S", x: 1.92, y: -0.05, z: 0.0 },
        { type: "H", x: -2.92, y: -0.55, z: 0.0 },
        { type: "H", x: -2.35, y: 0.87, z: 0.89 },
        { type: "H", x: -2.35, y: 0.87, z: -0.89 },
        { type: "H", x: -0.64, y: -0.98, z: 0.88 },
        { type: "H", x: -0.64, y: -0.98, z: -0.88 },
        { type: "H", x: 0.18, y: 1.35, z: 0.88 },
        { type: "H", x: 0.18, y: 1.35, z: -0.88 },
        { type: "H", x: 2.75, y: 1.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 2, to: 10, order: 1 }
      ]
    }
  },
  {
    id: "C2H6S2",
    formula: "C2H6S2",
    name: "ジメチルジスルフィド (Dimethyl Disulfide)",
    geometry: "ねじれジスルフィド結合構造 (C2対称)",
    signature: "C(H-1,H-1,H-1,S-1)|C(H-1,H-1,H-1,S-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|S(C-1,S-1)|S(C-1,S-1)",
    desc: "メタンチオール2分子が酸化されてS-S結合で繋がったジスルフィドだ。ニンニクや玉ねぎなどの香り成分であり、石油精製の硫化剤としても利用される。",
    model3D: {
      atoms: [
        { type: "S", x: -1.02, y: 0.0, z: 0.0 },
        { type: "S", x: 1.02, y: 0.0, z: 0.0 },
        { type: "C", x: -1.48, y: 1.48, z: 0.85 },
        { type: "C", x: 1.48, y: -1.48, z: 0.85 },
        { type: "H", x: -2.56, y: 1.56, z: 0.85 },
        { type: "H", x: -1.1, y: 1.42, z: 1.87 },
        { type: "H", x: -1.08, y: 2.36, z: 0.35 },
        { type: "H", x: 2.56, y: -1.56, z: 0.85 },
        { type: "H", x: 1.1, y: -1.42, z: 1.87 },
        { type: "H", x: 1.08, y: -2.36, z: 0.35 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 3, to: 9, order: 1 }
      ]
    }
  },
{
    id: "SiS2",
    formula: "SiS2",
    name: "二硫化ケイ素 (Silicon Disulfide)",
    geometry: "直線構造 (D∞h対称)",
    signature: "S(Si-2)|S(Si-2)|Si(S-2,S-2)",
    desc: "二酸化ケイ素（水晶）の酸素を硫黄に同価置換した無機化合物だ。固体では四面体共有結合鎖を形成し、全固体電池の硫化物系固体電解質の原料としても注目されている。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.0, z: 0.0 },
        { type: "S", x: -1.95, y: 0.0, z: 0.0 },
        { type: "S", x: 1.95, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 2 }
      ]
    }
  },
  {
    id: "B2S3",
    formula: "B2S3",
    name: "三硫化二ホウ素 (Boron Sulfide)",
    geometry: "折れ線型ホウ素硫化物骨格 (C2v対称)",
    signature: "B(S-1,S-2)|B(S-1,S-2)|S(B-1,B-1)|S(B-2)|S(B-2)",
    desc: "ホウ素と硫黄からなる代表的な硫化物だ。水と激しく反応して硫化水素を発生する一方、リチウムイオン伝導性ガラスや固体電解質の材料として研究されている。",
    model3D: {
      atoms: [
        { type: "S", x: -2.55, y: 0.72, z: 0.0 },
        { type: "B", x: -1.12, y: -0.15, z: 0.0 },
        { type: "S", x: 0.0, y: 0.85, z: 0.0 },
        { type: "B", x: 1.12, y: -0.15, z: 0.0 },
        { type: "S", x: 2.55, y: 0.72, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 }
      ]
    }
  },
  {
    id: "S2",
    formula: "S2",
    name: "二原子硫黄 (Disulfur)",
    geometry: "直線構造 (二原子分子)",
    signature: "S(S-2)|S(S-2)",
    desc: "酸素分子（O2）の酸素を硫黄に同価置換した二原子分子だ。常温では環状のS8が安定だが、高温の硫黄蒸気や木星の衛星イオの大気中ではこのS2分子が実在する。",
    model3D: {
      atoms: [
        { type: "S", x: -0.95, y: 0.0, z: 0.0 },
        { type: "S", x: 0.95, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 }
      ]
    }
  },
  {
    id: "AgSCN",
    formula: "AgSCN",
    name: "チオシアン酸銀 (Silver Thiocyanate)",
    geometry: "屈曲チオシアナト鎖状構造",
    signature: "Ag(S-1)|C(N-3,S-1)|N(C-3)|S(Ag-1,C-1)",
    desc: "シアン酸銀（AgOCN）の酸素を硫黄に同価置換した難溶性の白色塩だ。銀イオンとチオシアン酸イオンの滴定（フォルハルト法）で重要な役割を果たす。",
    model3D: {
      atoms: [
        { type: "Ag", x: -2.45, y: -0.65, z: 0.0 },
        { type: "S", x: -0.95, y: 0.55, z: 0.0 },
        { type: "C", x: 0.75, y: 0.15, z: 0.0 },
        { type: "N", x: 1.92, y: -0.12, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 3 }
      ]
    }
  },
  {
    id: "KSCN",
    formula: "KSCN",
    name: "チオシアン酸カリウム (Potassium Thiocyanate)",
    geometry: "屈曲チオシアナト塩構造",
    signature: "C(N-3,S-1)|K(S-1)|N(C-3)|S(C-1,K-1)",
    desc: "鉄(III)イオンと反応して鮮やかな血赤色の錯体を作ることで有名な定番試薬だ。水に溶ける際に周囲の熱を奪う吸熱反応が強く、冷却パックの実験でも知られる。",
    model3D: {
      atoms: [
        { type: "K", x: -2.55, y: -0.65, z: 0.0 },
        { type: "S", x: -0.95, y: 0.55, z: 0.0 },
        { type: "C", x: 0.75, y: 0.15, z: 0.0 },
        { type: "N", x: 1.92, y: -0.12, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 3 }
      ]
    }
  },
  {
    id: "Na2CS3",
    formula: "Na2CS3",
    name: "トリチオ炭酸ナトリウム (Sodium Trithiocarbonate)",
    geometry: "平面三角形チオ炭酸塩構造 (C2v対称)",
    signature: "C(S-1,S-1,S-2)|Na(S-1)|Na(S-1)|S(C-1,Na-1)|S(C-1,Na-1)|S(C-2)",
    desc: "炭酸ナトリウム（Na2CO3）の3つの酸素すべてを硫黄に同価置換した塩だ。排水中の重金属イオンを不溶性の硫化物として沈殿除去する重金属捕集剤などに使われる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.15, z: 0.0 },
        { type: "S", x: 0.0, y: 1.82, z: 0.0 },
        { type: "S", x: -1.45, y: -0.72, z: 0.0 },
        { type: "S", x: 1.45, y: -0.72, z: 0.0 },
        { type: "Na", x: -2.85, y: 0.35, z: 0.0 },
        { type: "Na", x: 2.85, y: 0.35, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "KHS",
    formula: "KHS",
    name: "硫化水素カリウム (Potassium Hydrosulfide)",
    geometry: "折れ線構造",
    signature: "H(S-1)|K(S-1)|S(H-1,K-1)",
    desc: "水酸化カリウム（KOH）の酸素を硫黄に同価置換した硫化水素塩だ。有機合成でチオール類を合成する際の硫黄導入試薬として利用される。",
    model3D: {
      atoms: [
        { type: "K", x: -1.65, y: -0.25, z: 0.0 },
        { type: "S", x: 0.25, y: 0.45, z: 0.0 },
        { type: "H", x: 1.38, y: -0.35, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 }
      ]
    }
  },
{
    id: "MgAl2S4",
    formula: "MgAl2S4",
    name: "マグネシウムチオスピネル (Magnesium Thiospinel)",
    geometry: "チオスピネル型縮合二環骨格 (C2v対称)",
    signature: "Al(S-1,S-1,S-1)|Al(S-1,S-1,S-1)|Mg(S-1,S-1)|S(Al-1,Al-1)|S(Al-1,Al-1)|S(Al-1,Mg-1)|S(Al-1,Mg-1)",
    desc: "レッドスピネル（MgAl2O4）の酸素をすべて硫黄に同価置換したチオスピネルだ。層状およびスピネル型の結晶構造をとり、マグネシウムイオン電池の固体電解質候補として研究されている。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 2.15, z: 0.0 },
        { type: "Al", x: -1.45, y: -0.55, z: 0.0 },
        { type: "Al", x: 1.45, y: -0.55, z: 0.0 },
        { type: "S", x: -1.55, y: 1.35, z: 0.0 },
        { type: "S", x: 1.55, y: 1.35, z: 0.0 },
        { type: "S", x: 0.0, y: -1.25, z: 1.25 },
        { type: "S", x: 0.0, y: -1.25, z: -1.25 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "ZnAl2S4",
    formula: "ZnAl2S4",
    name: "亜鉛チオスピネル (Zinc Thiospinel)",
    geometry: "チオスピネル型縮合二環骨格 (C2v対称)",
    signature: "Al(S-1,S-1,S-1)|Al(S-1,S-1,S-1)|S(Al-1,Al-1)|S(Al-1,Al-1)|S(Al-1,Zn-1)|S(Al-1,Zn-1)|Zn(S-1,S-1)",
    desc: "ブルースピネル（ZnAl2O4）の酸素を硫黄に同価置換した半導体・蛍光体材料だ。広いバンドギャップを持ち、青色〜紫外領域の発光材料や光電子デバイスへの応用が研究されている。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 2.15, z: 0.0 },
        { type: "Al", x: -1.45, y: -0.55, z: 0.0 },
        { type: "Al", x: 1.45, y: -0.55, z: 0.0 },
        { type: "S", x: -1.55, y: 1.35, z: 0.0 },
        { type: "S", x: 1.55, y: 1.35, z: 0.0 },
        { type: "S", x: 0.0, y: -1.25, z: 1.25 },
        { type: "S", x: 0.0, y: -1.25, z: -1.25 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "MgFe2S4",
    formula: "MgFe2S4",
    name: "鉄マグネシウムチオスピネル (Magnesium Iron Thiospinel)",
    geometry: "チオスピネル型縮合二環骨格 (C2v対称)",
    signature: "Fe(S-1,S-1,S-1)|Fe(S-1,S-1,S-1)|Mg(S-1,S-1)|S(Fe-1,Fe-1)|S(Fe-1,Fe-1)|S(Fe-1,Mg-1)|S(Fe-1,Mg-1)",
    desc: "スピネル骨格のAlをFe、OをSへ同価置換した鉄硫化物チオスピネルだ。Fe2MgS2のような低硫黄組成に硫黄を補って化学量論的に安定化した磁性半導体骨格である。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 2.15, z: 0.0 },
        { type: "Fe", x: -1.45, y: -0.55, z: 0.0 },
        { type: "Fe", x: 1.45, y: -0.55, z: 0.0 },
        { type: "S", x: -1.55, y: 1.35, z: 0.0 },
        { type: "S", x: 1.55, y: 1.35, z: 0.0 },
        { type: "S", x: 0.0, y: -1.25, z: 1.25 },
        { type: "S", x: 0.0, y: -1.25, z: -1.25 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "ZnFe2S4",
    formula: "ZnFe2S4",
    name: "亜鉛鉄チオスピネル (Zinc Iron Thiospinel)",
    geometry: "チオスピネル型縮合二環骨格 (C2v対称)",
    signature: "Fe(S-1,S-1,S-1)|Fe(S-1,S-1,S-1)|S(Fe-1,Fe-1)|S(Fe-1,Fe-1)|S(Fe-1,Zn-1)|S(Fe-1,Zn-1)|Zn(S-1,S-1)",
    desc: "亜鉛と鉄(III)からなるチオスピネル型硫化物だ。可視光応答性の光触媒や磁性ナノ材料、リチウムイオン電池の負極材料として幅広く研究されている。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 2.15, z: 0.0 },
        { type: "Fe", x: -1.45, y: -0.55, z: 0.0 },
        { type: "Fe", x: 1.45, y: -0.55, z: 0.0 },
        { type: "S", x: -1.55, y: 1.35, z: 0.0 },
        { type: "S", x: 1.55, y: 1.35, z: 0.0 },
        { type: "S", x: 0.0, y: -1.25, z: 1.25 },
        { type: "S", x: 0.0, y: -1.25, z: -1.25 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
{
    id: "MgFe2O4",
    formula: "MgFe2O4",
    name: "マグネシオフェライト (Magnesioferrite)",
    geometry: "スピネル型縮合二環骨格 (C2v対称)",
    signature: "Fe(O-1,O-1,O-1)|Fe(O-1,O-1,O-1)|Mg(O-1,O-1)|O(Fe-1,Fe-1)|O(Fe-1,Fe-1)|O(Fe-1,Mg-1)|O(Fe-1,Mg-1)",
    desc: "レッドスピネル（MgAl2O4）のAlをFeに同価置換した天然の磁性鉱物だ。ソフトフェライト材料として高周波トランスや磁気センサー、触媒などに広く利用されている。",
    model3D: {
      atoms: [
        { type: "Mg", x: 0.0, y: 1.95, z: 0.0 },
        { type: "Fe", x: -1.30, y: -0.50, z: 0.0 },
        { type: "Fe", x: 1.30, y: -0.50, z: 0.0 },
        { type: "O", x: -1.40, y: 1.20, z: 0.0 },
        { type: "O", x: 1.40, y: 1.20, z: 0.0 },
        { type: "O", x: 0.0, y: -1.10, z: 1.10 },
        { type: "O", x: 0.0, y: -1.10, z: -1.10 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "ZnFe2O4",
    formula: "ZnFe2O4",
    name: "フランクリン鉄鉱 / 亜鉛フェライト (Franklinite)",
    geometry: "スピネル型縮合二環骨格 (C2v対称)",
    signature: "Fe(O-1,O-1,O-1)|Fe(O-1,O-1,O-1)|O(Fe-1,Fe-1)|O(Fe-1,Fe-1)|O(Fe-1,Zn-1)|O(Fe-1,Zn-1)|Zn(O-1,O-1)",
    desc: "ブルースピネル（ZnAl2O4）のAlをFeに同価置換した天然鉱物（フランクリン鉄鉱）だ。正スピネル構造をとり、防錆顔料や可視光応答型の光触媒材料として知られる。",
    model3D: {
      atoms: [
        { type: "Zn", x: 0.0, y: 1.95, z: 0.0 },
        { type: "Fe", x: -1.30, y: -0.50, z: 0.0 },
        { type: "Fe", x: 1.30, y: -0.50, z: 0.0 },
        { type: "O", x: -1.40, y: 1.20, z: 0.0 },
        { type: "O", x: 1.40, y: 1.20, z: 0.0 },
        { type: "O", x: 0.0, y: -1.10, z: 1.10 },
        { type: "O", x: 0.0, y: -1.10, z: -1.10 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "NiAl2O4",
    formula: "NiAl2O4",
    name: "ニッケルスピネル / アルミン酸ニッケル (Nickel Aluminate)",
    geometry: "スピネル型縮合二環骨格 (C2v対称)",
    signature: "Al(O-1,O-1,O-1)|Al(O-1,O-1,O-1)|Ni(O-1,O-1)|O(Al-1,Al-1)|O(Al-1,Al-1)|O(Al-1,Ni-1)|O(Al-1,Ni-1)",
    desc: "スピネルのMgを同じ2価のNiに同価置換した青色のセラミック酸化物だ。高温安定性に優れ、メタン改質反応の触媒担体や耐熱性青色顔料として用いられる。",
    model3D: {
      atoms: [
        { type: "Ni", x: 0.0, y: 1.95, z: 0.0 },
        { type: "Al", x: -1.30, y: -0.50, z: 0.0 },
        { type: "Al", x: 1.30, y: -0.50, z: 0.0 },
        { type: "O", x: -1.40, y: 1.20, z: 0.0 },
        { type: "O", x: 1.40, y: 1.20, z: 0.0 },
        { type: "O", x: 0.0, y: -1.10, z: 1.10 },
        { type: "O", x: 0.0, y: -1.10, z: -1.10 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "CuAl2O4",
    formula: "CuAl2O4",
    name: "銅スピネル / アルミン酸銅 (Copper Aluminate)",
    geometry: "スピネル型縮合二環骨格 (C2v対称)",
    signature: "Al(O-1,O-1,O-1)|Al(O-1,O-1,O-1)|Cu(O-1,O-1)|O(Al-1,Al-1)|O(Al-1,Al-1)|O(Al-1,Cu-1)|O(Al-1,Cu-1)",
    desc: "スピネルのMgを同じ2価のCuに同価置換した酸化物だ。優れた化学的安定性を持ち、水素製造用の改質触媒やセラミック顔料として研究されている。",
    model3D: {
      atoms: [
        { type: "Cu", x: 0.0, y: 1.95, z: 0.0 },
        { type: "Al", x: -1.30, y: -0.50, z: 0.0 },
        { type: "Al", x: 1.30, y: -0.50, z: 0.0 },
        { type: "O", x: -1.40, y: 1.20, z: 0.0 },
        { type: "O", x: 1.40, y: 1.20, z: 0.0 },
        { type: "O", x: 0.0, y: -1.10, z: 1.10 },
        { type: "O", x: 0.0, y: -1.10, z: -1.10 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "NiFe2O4",
    formula: "NiFe2O4",
    name: "トレボライト / ニッケルフェライト (Trevorite)",
    geometry: "スピネル型縮合二環骨格 (C2v対称)",
    signature: "Fe(O-1,O-1,O-1)|Fe(O-1,O-1,O-1)|Ni(O-1,O-1)|O(Fe-1,Fe-1)|O(Fe-1,Fe-1)|O(Fe-1,Ni-1)|O(Fe-1,Ni-1)",
    desc: "天然の希少な磁性鉱物トレボライトの組成を持つ逆スピネル型フェライトだ。高い電気抵抗と優れた磁気特性から、高周波電子部品のフェライトコア材料として定番である。",
    model3D: {
      atoms: [
        { type: "Ni", x: 0.0, y: 1.95, z: 0.0 },
        { type: "Fe", x: -1.30, y: -0.50, z: 0.0 },
        { type: "Fe", x: 1.30, y: -0.50, z: 0.0 },
        { type: "O", x: -1.40, y: 1.20, z: 0.0 },
        { type: "O", x: 1.40, y: 1.20, z: 0.0 },
        { type: "O", x: 0.0, y: -1.10, z: 1.10 },
        { type: "O", x: 0.0, y: -1.10, z: -1.10 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "CuFe2O4",
    formula: "CuFe2O4",
    name: "銅フェライト / キュプロスピネル (Cuprospinel)",
    geometry: "スピネル型縮合二環骨格 (C2v対称)",
    signature: "Cu(O-1,O-1)|Fe(O-1,O-1,O-1)|Fe(O-1,O-1,O-1)|O(Cu-1,Fe-1)|O(Cu-1,Fe-1)|O(Fe-1,Fe-1)|O(Fe-1,Fe-1)",
    desc: "銅と鉄(III)からなるスピネル型磁性酸化物（キュプロスピネル）だ。磁性材料としてだけでなく、水分解や有機反応の回収可能な磁性ナノ触媒としても注目されている。",
    model3D: {
      atoms: [
        { type: "Cu", x: 0.0, y: 1.95, z: 0.0 },
        { type: "Fe", x: -1.30, y: -0.50, z: 0.0 },
        { type: "Fe", x: 1.30, y: -0.50, z: 0.0 },
        { type: "O", x: -1.40, y: 1.20, z: 0.0 },
        { type: "O", x: 1.40, y: 1.20, z: 0.0 },
        { type: "O", x: 0.0, y: -1.10, z: 1.10 },
        { type: "O", x: 0.0, y: -1.10, z: -1.10 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
{
    id: "Ni2SiO4",
    formula: "Ni2SiO4",
    name: "リーベンベルグ石 / ケイ酸ニッケル (Liebenbergite)",
    geometry: "カンラン石型オルトケイ酸塩骨格",
    signature: "Ni(O-1,O-1)|Ni(O-1,O-1)|O(Ni-1,Si-1)|O(Ni-1,Si-1)|O(Ni-1,Si-1)|O(Ni-1,Si-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "ペリドット（Mg2SiO4）のMgを同じ2価のNiに同価置換したカンラン石族鉱物だ。緑色〜黄緑色の結晶をなし、ニッケル鉱床や超苦鉄質岩の脈絡で産出する。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.25, z: 0.0 },
        { type: "O", x: 1.25, y: 0.95, z: 0.85 },
        { type: "O", x: -1.25, y: 0.95, z: 0.85 },
        { type: "O", x: 0.0, y: -0.95, z: 1.15 },
        { type: "O", x: 0.0, y: 0.35, z: -1.45 },
        { type: "Ni", x: 2.35, y: -0.25, z: 0.25 },
        { type: "Ni", x: -2.35, y: -0.25, z: 0.25 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 5, to: 1, order: 1 },
        { from: 5, to: 3, order: 1 },
        { from: 6, to: 2, order: 1 },
        { from: 6, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "Ca2SiO4",
    formula: "Ca2SiO4",
    name: "ラーナイト / ケイ酸二カルシウム (Larnite)",
    geometry: "オルトケイ酸塩骨格",
    signature: "Ca(O-1,O-1)|Ca(O-1,O-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "カルシウムとケイ素からなるオルトケイ酸塩鉱物（ラーナイト）だ。ポルトランドセメントの主要構成成分（ビーライト相）のひとつであり、水和反応を通じてコンクリート強度を支える。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.25, z: 0.0 },
        { type: "O", x: 1.25, y: 0.95, z: 0.85 },
        { type: "O", x: -1.25, y: 0.95, z: 0.85 },
        { type: "O", x: 0.0, y: -0.95, z: 1.15 },
        { type: "O", x: 0.0, y: 0.35, z: -1.45 },
        { type: "Ca", x: 2.45, y: -0.25, z: 0.25 },
        { type: "Ca", x: -2.45, y: -0.25, z: 0.25 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 5, to: 1, order: 1 },
        { from: 5, to: 3, order: 1 },
        { from: 6, to: 2, order: 1 },
        { from: 6, to: 4, order: 1 }
      ]
    }
  },
{
    id: "ZnSiO3",
    formula: "ZnSiO3",
    name: "メタケイ酸亜鉛 (Zinc Metasilicate)",
    geometry: "環状メタケイ酸塩骨格 (C2v対称)",
    signature: "O(Si-1,Zn-1)|O(Si-1,Zn-1)|O(Si-2)|Si(O-1,O-1,O-2)|Zn(O-1,O-1)",
    desc: "エンスタタイト（MgSiO3）やウォラストナイト（CaSiO3）と同じメタケイ酸塩組成のZn版だ。ケイ酸亜鉛系蛍光体やガラスセラミックスの母体組成として研究されている。",
    model3D: {
      atoms: [
        { type: "Zn", x: -1.85, y: 0.0, z: 0.0 },
        { type: "O", x: -0.65, y: 1.15, z: 0.0 },
        { type: "O", x: -0.65, y: -1.15, z: 0.0 },
        { type: "Si", x: 0.65, y: 0.0, z: 0.0 },
        { type: "O", x: 2.15, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 3, to: 1, order: 1 },
        { from: 3, to: 2, order: 1 },
        { from: 3, to: 4, order: 2 }
      ]
    }
  },
  {
    id: "MgTiO3",
    formula: "MgTiO3",
    name: "ゲイキ石 / チタン酸マグネシウム (Geikielite)",
    geometry: "イルメナイト型酸化物骨格 (C2v対称)",
    signature: "Mg(O-1,O-1)|O(Mg-1,Ti-1)|O(Mg-1,Ti-1)|O(Ti-2)|Ti(O-1,O-1,O-2)",
    desc: "ペロブスカイト（CaTiO3）のCaをMgに同価置換したチタン酸塩鉱物（ゲイキ石）だ。マイクロ波誘電体セラミックスやコンデンサ材料として電子部品分野で広く使われる。",
    model3D: {
      atoms: [
        { type: "Mg", x: -1.85, y: 0.0, z: 0.0 },
        { type: "O", x: -0.65, y: 1.15, z: 0.0 },
        { type: "O", x: -0.65, y: -1.15, z: 0.0 },
        { type: "Ti", x: 0.65, y: 0.0, z: 0.0 },
        { type: "O", x: 2.15, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 3, to: 1, order: 1 },
        { from: 3, to: 2, order: 1 },
        { from: 3, to: 4, order: 2 }
      ]
    }
  },
  {
    id: "NiTiO3",
    formula: "NiTiO3",
    name: "チタン酸ニッケル (Nickel Titanate)",
    geometry: "イルメナイト型酸化物骨格 (C2v対称)",
    signature: "Ni(O-1,O-1)|O(Ni-1,Ti-1)|O(Ni-1,Ti-1)|O(Ti-2)|Ti(O-1,O-1,O-2)",
    desc: "ニッケルとチタンからなるイルメナイト型酸化物だ。黄色〜緑色の耐熱性無機顔料（イエロー顔料）として知られるほか、ガスセンサーや光触媒材料としても研究されている。",
    model3D: {
      atoms: [
        { type: "Ni", x: -1.85, y: 0.0, z: 0.0 },
        { type: "O", x: -0.65, y: 1.15, z: 0.0 },
        { type: "O", x: -0.65, y: -1.15, z: 0.0 },
        { type: "Ti", x: 0.65, y: 0.0, z: 0.0 },
        { type: "O", x: 2.15, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 3, to: 1, order: 1 },
        { from: 3, to: 2, order: 1 },
        { from: 3, to: 4, order: 2 }
      ]
    }
  },
  {
    id: "ZnTiO3",
    formula: "ZnTiO3",
    name: "チタン酸亜鉛 (Zinc Titanate)",
    geometry: "イルメナイト型酸化物骨格 (C2v対称)",
    signature: "O(Ti-1,Zn-1)|O(Ti-1,Zn-1)|O(Ti-2)|Ti(O-1,O-1,O-2)|Zn(O-1,O-1)",
    desc: "亜鉛とチタンからなる複合酸化物だ。誘電特性や可視光応答・光触媒特性、さらには脱硫剤や環境浄化材料など幅広い応用が検討されている。",
    model3D: {
      atoms: [
        { type: "Zn", x: -1.85, y: 0.0, z: 0.0 },
        { type: "O", x: -0.65, y: 1.15, z: 0.0 },
        { type: "O", x: -0.65, y: -1.15, z: 0.0 },
        { type: "Ti", x: 0.65, y: 0.0, z: 0.0 },
        { type: "O", x: 2.15, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 3, to: 1, order: 1 },
        { from: 3, to: 2, order: 1 },
        { from: 3, to: 4, order: 2 }
      ]
    }
  },
  {
    id: "NiCO3",
    formula: "NiCO3",
    name: "炭酸ニッケル(II) (Nickel(II) Carbonate)",
    geometry: "炭酸塩骨格",
    signature: "C(O-1,O-1,O-2)|Ni(O-1,O-1)|O(C-1,Ni-1)|O(C-1,Ni-1)|O(C-2)",
    desc: "炭酸マグネシウム（MgCO3）や炭酸カルシウム（CaCO3）の2価金属をNiに同価置換した炭酸塩だ。ニッケル触媒や電極材料の前駆体・原料として用いられる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.65, y: 0.25, z: 0.0 },
        { type: "O", x: 0.65, y: 1.85, z: 0.0 },
        { type: "O", x: -0.75, y: -0.55, z: 0.0 },
        { type: "O", x: 1.95, y: -0.55, z: 0.0 },
        { type: "Ni", x: -2.15, y: 0.35, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 4, to: 2, order: 1 },
        { from: 4, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "CuCO3",
    formula: "CuCO3",
    name: "炭酸銅(II) (Copper(II) Carbonate)",
    geometry: "炭酸塩骨格",
    signature: "C(O-1,O-1,O-2)|Cu(O-1,O-1)|O(C-1,Cu-1)|O(C-1,Cu-1)|O(C-2)",
    desc: "マラカイト（Cu2(OH)2CO3）やアズライト（Cu3(CO3)2(OH)2）と同じ銅炭酸塩系の基本組成だ。銅系触媒や顔料・防汚関連素材の原料文脈で語られる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.65, y: 0.25, z: 0.0 },
        { type: "O", x: 0.65, y: 1.85, z: 0.0 },
        { type: "O", x: -0.75, y: -0.55, z: 0.0 },
        { type: "O", x: 1.95, y: -0.55, z: 0.0 },
        { type: "Cu", x: -2.15, y: 0.35, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 4, to: 2, order: 1 },
        { from: 4, to: 3, order: 1 }
      ]
    }
  },

{
    id: "BBr3",
    formula: "BBr3",
    name: "三臭化ホウ素 (Boron Tribromide)",
    geometry: "平面正三角形構造 (D3h対称)",
    signature: "B(Br-1,Br-1,Br-1)|Br(B-1)|Br(B-1)|Br(B-1)",
    desc: "BF3やBCl3のハロゲンを臭素に同価置換した強力なルイス酸だ。有機合成におけるエーテル結合の開裂試薬や、半導体製造でのホウ素ドーピング源として広く使われる。",
    model3D: {
      atoms: [
        { type: "B", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Br", x: 0.0, y: 1.89, z: 0.0 },
        { type: "Br", x: 1.64, y: -0.95, z: 0.0 },
        { type: "Br", x: -1.64, y: -0.95, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "BI3",
    formula: "BI3",
    name: "三ヨウ化ホウ素 (Boron Triiodide)",
    geometry: "平面正三角形構造 (D3h対称)",
    signature: "B(I-1,I-1,I-1)|I(B-1)|I(B-1)|I(B-1)",
    desc: "ホウ素のハロゲン化物シリーズ（BX3）を締めくくるヨウ化物だ。大きなヨウ素原子3つが中心のホウ素を取り囲む平面三角形分子であり、強いルイス酸性を示す。",
    model3D: {
      atoms: [
        { type: "B", x: 0.0, y: 0.0, z: 0.0 },
        { type: "I", x: 0.0, y: 2.10, z: 0.0 },
        { type: "I", x: 1.82, y: -1.05, z: 0.0 },
        { type: "I", x: -1.82, y: -1.05, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "PI3",
    formula: "PI3",
    name: "三ヨウ化リン (Phosphorus Triiodide)",
    geometry: "三角錐形構造 (C3v対称)",
    signature: "I(P-1)|I(P-1)|I(P-1)|P(I-1,I-1,I-1)",
    desc: "PF3・PCl3・PBr3に続く三ハロゲン化リン（PX3）のヨウ素版だ。赤色の結晶性固体で、アルコールを対応するヨウ化アルキルへ変換する反応などに用いられる。",
    model3D: {
      atoms: [
        { type: "P", x: 0.0, y: 0.0, z: 0.45 },
        { type: "I", x: 0.0, y: 2.05, z: -0.35 },
        { type: "I", x: 1.78, y: -1.03, z: -0.35 },
        { type: "I", x: -1.78, y: -1.03, z: -0.35 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "SiI4",
    formula: "SiI4",
    name: "四ヨウ化ケイ素 (Silicon Tetraiodide)",
    geometry: "正四面体構造 (Td対称)",
    signature: "I(Si-1)|I(Si-1)|I(Si-1)|I(Si-1)|Si(I-1,I-1,I-1,I-1)",
    desc: "SiF4・SiCl4・SiBr4と並ぶ四ハロゲン化ケイ素（SiX4）のヨウ素版だ。熱分解によって超高純度シリコンを析出させる高純度精製プロセスの中間体として知られる。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.0, z: 0.0 },
        { type: "I", x: 1.41, y: 1.41, z: 1.41 },
        { type: "I", x: -1.41, y: -1.41, z: 1.41 },
        { type: "I", x: -1.41, y: 1.41, z: -1.41 },
        { type: "I", x: 1.41, y: -1.41, z: -1.41 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "TiBr4",
    formula: "TiBr4",
    name: "四臭化チタン(IV) (Titanium(IV) Tetrabromide)",
    geometry: "正四面体構造 (Td対称)",
    signature: "Br(Ti-1)|Br(Ti-1)|Br(Ti-1)|Br(Ti-1)|Ti(Br-1,Br-1,Br-1,Br-1)",
    desc: "四塩化チタン（TiCl4）の塩素を臭素に同価置換した橙黄色の結晶性化合物だ。有機合成におけるルイス酸触媒やチタン薄膜形成の原料として利用される。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Br", x: 1.34, y: 1.34, z: 1.34 },
        { type: "Br", x: -1.34, y: -1.34, z: 1.34 },
        { type: "Br", x: -1.34, y: 1.34, z: -1.34 },
        { type: "Br", x: 1.34, y: -1.34, z: -1.34 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "TiI4",
    formula: "TiI4",
    name: "四ヨウ化チタン(IV) (Titanium(IV) Tetraiodide)",
    geometry: "正四面体構造 (Td対称)",
    signature: "I(Ti-1)|I(Ti-1)|I(Ti-1)|I(Ti-1)|Ti(I-1,I-1,I-1,I-1)",
    desc: "四ハロゲン化チタン（TiX4）を完結させる暗褐色の分子性固体だ。気化させたTiI4を熱フィラメント上で分解して超高純度チタンを得るヨウ化物法（ファン・アルケル法）で有名である。",
    model3D: {
      atoms: [
        { type: "Ti", x: 0.0, y: 0.0, z: 0.0 },
        { type: "I", x: 1.48, y: 1.48, z: 1.48 },
        { type: "I", x: -1.48, y: -1.48, z: 1.48 },
        { type: "I", x: -1.48, y: 1.48, z: -1.48 },
        { type: "I", x: 1.48, y: -1.48, z: -1.48 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "FeBr3",
    formula: "FeBr3",
    name: "臭化鉄(III) (Iron(III) Bromide)",
    geometry: "平面正三角形構造 (単量体モデル)",
    signature: "Br(Fe-1)|Br(Fe-1)|Br(Fe-1)|Fe(Br-1,Br-1,Br-1)",
    desc: "塩化鉄(III)（FeCl3）の塩素を臭素に同価置換したルイス酸触媒だ。ベンゼン環に臭素を導入する芳香族求電子置換反応の定番触媒として高校・大学化学でおなじみの化合物である。",
    model3D: {
      atoms: [
        { type: "Fe", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Br", x: 0.0, y: 2.12, z: 0.0 },
        { type: "Br", x: 1.84, y: -1.06, z: 0.0 },
        { type: "Br", x: -1.84, y: -1.06, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "NiBr2",
    formula: "NiBr2",
    name: "臭化ニッケル(II) (Nickel(II) Bromide)",
    geometry: "直線構造 (単量体モデル)",
    signature: "Br(Ni-1)|Br(Ni-1)|Ni(Br-1,Br-1)",
    desc: "塩化ニッケル(II)（NiCl2）の塩素を臭素に同価置換した黄褐色の無機塩だ。クロスカップリング反応などに用いられる有機ニッケル錯体触媒の重要な出発原料である。",
    model3D: {
      atoms: [
        { type: "Ni", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Br", x: -2.05, y: 0.0, z: 0.0 },
        { type: "Br", x: 2.05, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "CuBr2",
    formula: "CuBr2",
    name: "臭化銅(II) (Copper(II) Bromide)",
    geometry: "直線構造 (単量体モデル)",
    signature: "Br(Cu-1)|Br(Cu-1)|Cu(Br-1,Br-1)",
    desc: "塩化銅(II)（CuCl2）の塩素を臭素に同価置換した黒灰色の結晶性固体だ。有機化合物の選択的臭素化試薬や銅蒸気レーザーの発振媒質として利用される。",
    model3D: {
      atoms: [
        { type: "Cu", x: 0.0, y: 0.0, z: 0.0 },
        { type: "Br", x: -2.08, y: 0.0, z: 0.0 },
        { type: "Br", x: 2.08, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
{
    id: "NiI2",
    formula: "NiI2",
    name: "ヨウ化ニッケル(II) (Nickel(II) Iodide)",
    geometry: "直線構造 (単量体モデル)",
    signature: "I(Ni-1)|I(Ni-1)|Ni(I-1,I-1)",
    desc: "フッ化・塩化・臭化ニッケルに続くハロゲン化ニッケル(II)シリーズのヨウ素版だ。黒色の潮解性結晶で、一酸化炭素から酢酸を合成するカルボニル化触媒系などで活躍する。",
    model3D: {
      atoms: [
        { type: "Ni", x: 0.0, y: 0.0, z: 0.0 },
        { type: "I", x: -2.22, y: 0.0, z: 0.0 },
        { type: "I", x: 2.22, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 }
      ]
    }
  },
  {
    id: "C2H5Cl",
    formula: "C2H5Cl",
    name: "クロロエタン / 塩化エチル (Chloroethane)",
    geometry: "四面体連結アルカン骨格 (Cs対称)",
    signature: "C(C-1,Cl-1,H-1,H-1)|C(C-1,H-1,H-1,H-1)|Cl(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "フルオロエタンやブロモエタンのハロゲンを塩素に同価置換した定番のハロゲン化アルキルだ。気化熱が大きいためスポーツ医療用の冷却スプレー（局所麻酔）やエチル化剤として使われる。",
    model3D: {
      atoms: [
        { type: "C", x: -1.35, y: -0.25, z: 0.0 },
        { type: "C", x: 0.08, y: 0.25, z: 0.0 },
        { type: "Cl", x: 1.32, y: -1.02, z: 0.0 },
        { type: "H", x: -2.02, y: 0.61, z: 0.0 },
        { type: "H", x: -1.55, y: -0.86, z: 0.89 },
        { type: "H", x: -1.55, y: -0.86, z: -0.89 },
        { type: "H", x: 0.26, y: 0.88, z: 0.88 },
        { type: "H", x: 0.26, y: 0.88, z: -0.88 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "C2H5I",
    formula: "C2H5I",
    name: "ヨードエタン / ヨウ化エチル (Iodoethane)",
    geometry: "四面体連結アルカン骨格 (Cs対称)",
    signature: "C(C-1,H-1,H-1,H-1)|C(C-1,H-1,H-1,I-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|I(C-1)",
    desc: "ハロエタン（C2H5X）シリーズを完結させるヨウ素置換体だ。C-I結合が切れやすく脱離能が高いため、有機合成でエチル基を導入する強力なアルキル化試薬として重宝される。",
    model3D: {
      atoms: [
        { type: "C", x: -1.45, y: -0.25, z: 0.0 },
        { type: "C", x: -0.02, y: 0.25, z: 0.0 },
        { type: "I", x: 1.48, y: -1.25, z: 0.0 },
        { type: "H", x: -2.12, y: 0.61, z: 0.0 },
        { type: "H", x: -1.65, y: -0.86, z: 0.89 },
        { type: "H", x: -1.65, y: -0.86, z: -0.89 },
        { type: "H", x: 0.16, y: 0.88, z: 0.88 },
        { type: "H", x: 0.16, y: 0.88, z: -0.88 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "AuBr",
    formula: "AuBr",
    name: "臭化金(I) (Gold(I) Bromide)",
    geometry: "直線構造 (二原子分子モデル)",
    signature: "Au(Br-1)|Br(Au-1)",
    desc: "フッ化金(I)・塩化金(I)のハロゲンを臭素に同価置換した黄灰色の無機金化合物だ。固体ではジグザグ鎖状ポリマーを形成し、有機金触媒の前駆体としても知られる。",
    model3D: {
      atoms: [
        { type: "Au", x: -1.18, y: 0.0, z: 0.0 },
        { type: "Br", x: 1.18, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "AuI",
    formula: "AuI",
    name: "ヨウ化金(I) (Gold(I) Iodide)",
    geometry: "直線構造 (二原子分子モデル)",
    signature: "Au(I-1)|I(Au-1)",
    desc: "ハロゲン化金(I)シリーズ（AuX）を完結させるレモンイエローの固体化合物だ。金(III)イオンにヨウ化物イオンを加えると還元を伴いながらこのAuIが生成する。",
    model3D: {
      atoms: [
        { type: "Au", x: -1.28, y: 0.0, z: 0.0 },
        { type: "I", x: 1.28, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 }
      ]
    }
  },
  {
    id: "AuCN",
    formula: "AuCN",
    name: "シアン化金(I) (Gold(I) Cyanide)",
    geometry: "直線構造 (C∞v対称)",
    signature: "Au(C-1)|C(Au-1,N-3)|N(C-3)",
    desc: "シアン化銀（AgCN）やシアン化ナトリウム（NaCN）の1価金属を金に同価置換した鮮やかな黄色の無機化合物だ。電子基板や装飾品の金メッキ液における中核的な化学種である。",
    model3D: {
      atoms: [
        { type: "Au", x: -1.55, y: 0.0, z: 0.0 },
        { type: "C", x: 0.42, y: 0.0, z: 0.0 },
        { type: "N", x: 1.58, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 3 }
      ]
    }
  },
  {
    id: "NaSCN",
    formula: "NaSCN",
    name: "チオシアン酸ナトリウム (Sodium Thiocyanate)",
    geometry: "屈曲チオシアナト塩構造",
    signature: "C(N-3,S-1)|N(C-3)|Na(S-1)|S(C-1,Na-1)",
    desc: "チオシアン酸カリウム（KSCN）やチオシアン酸銀（AgSCN）の1価金属をNaに同価置換した潮解性の塩だ。アクリル繊維の紡糸溶媒や医薬・農薬の中間体原料として工業的に多用される。",
    model3D: {
      atoms: [
        { type: "Na", x: -2.35, y: -0.60, z: 0.0 },
        { type: "S", x: -0.92, y: 0.52, z: 0.0 },
        { type: "C", x: 0.75, y: 0.15, z: 0.0 },
        { type: "N", x: 1.92, y: -0.12, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 3 }
      ]
    }
  },
  {
    id: "KClO",
    formula: "KClO",
    name: "次亜塩素酸カリウム (Potassium Hypochlorite)",
    geometry: "折れ線構造",
    signature: "Cl(O-1)|K(O-1)|O(Cl-1,K-1)",
    desc: "次亜塩素酸ナトリウム（NaClO）のNaをKに同価置換した酸化剤・殺菌漂白成分だ。18世紀末にフランスで世界初の化学漂白液（ジャベル水）として発明された歴史的名化合物であり、450分子目を飾る。",
    model3D: {
      atoms: [
        { type: "K", x: -1.85, y: -0.25, z: 0.0 },
        { type: "O", x: 0.15, y: 0.48, z: 0.0 },
        { type: "Cl", x: 1.65, y: -0.32, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 }
      ]
    }
  },
{
    id: "Ca3Fe2Si3O12",
    formula: "Ca3Fe2(SiO4)3",
    name: "デマントイド・ガーネット母体 / 灰鉄柘榴石 (Andradite)",
    geometry: "3回対称ランタン結晶ケージ (20原子 / D3h型)",
    signature: "Ca(O-1,O-1)|Ca(O-1,O-1)|Ca(O-1,O-1)|Fe(O-1,O-1,O-1)|Fe(O-1,O-1,O-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Ca-1,Si-1)|O(Fe-1,Si-1)|O(Fe-1,Si-1)|O(Fe-1,Si-1)|O(Fe-1,Si-1)|O(Fe-1,Si-1)|O(Fe-1,Si-1)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "ツァボライト母体（Ca3Al2(SiO4)3）のAlをすべてFeに同価置換した灰鉄柘榴石（アンドラダイト）だ。ダイヤモンドを凌ぐ強い分散光（ファイア）を放つ希少宝石デマントイドの骨格である。",
    model3D: {
      atoms: [
        { type: "Si", x: 2.85, y: 0.0, z: 0.0 },
        { type: "Si", x: -1.43, y: 2.47, z: 0.0 },
        { type: "Si", x: -1.43, y: -2.47, z: 0.0 },
        { type: "O", x: 1.58, y: 0.0, z: 1.15 },
        { type: "O", x: -0.79, y: 1.37, z: 1.15 },
        { type: "O", x: -0.79, y: -1.37, z: 1.15 },
        { type: "O", x: 1.58, y: 0.0, z: -1.15 },
        { type: "O", x: -0.79, y: 1.37, z: -1.15 },
        { type: "O", x: -0.79, y: -1.37, z: -1.15 },
        { type: "O", x: 3.22, y: -1.52, z: 0.0 },
        { type: "O", x: 3.22, y: 1.52, z: 0.0 },
        { type: "O", x: -0.29, y: 3.55, z: 0.0 },
        { type: "O", x: -2.93, y: 2.02, z: 0.0 },
        { type: "O", x: -2.93, y: -2.02, z: 0.0 },
        { type: "O", x: -0.29, y: -3.55, z: 0.0 },
        { type: "Fe", x: 0.0, y: 0.0, z: 2.28 },
        { type: "Fe", x: 0.0, y: 0.0, z: -2.28 },
        { type: "Ca", x: 1.95, y: 3.38, z: 0.0 },
        { type: "Ca", x: -3.90, y: 0.0, z: 0.0 },
        { type: "Ca", x: 1.95, y: -3.38, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 15, to: 3, order: 1 },
        { from: 15, to: 4, order: 1 },
        { from: 15, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 16, to: 6, order: 1 },
        { from: 16, to: 7, order: 1 },
        { from: 16, to: 8, order: 1 },
        { from: 0, to: 9, order: 1 },
        { from: 0, to: 10, order: 1 },
        { from: 1, to: 11, order: 1 },
        { from: 1, to: 12, order: 1 },
        { from: 2, to: 13, order: 1 },
        { from: 2, to: 14, order: 1 },
        { from: 17, to: 10, order: 1 },
        { from: 17, to: 11, order: 1 },
        { from: 18, to: 12, order: 1 },
        { from: 18, to: 13, order: 1 },
        { from: 19, to: 14, order: 1 },
        { from: 19, to: 9, order: 1 }
      ]
    }
  },
  {
    id: "Mg3Fe2Si3O12",
    formula: "Mg3Fe2(SiO4)3",
    name: "コハラ石 / 苦土鉄柘榴石 (Khoharite)",
    geometry: "3回対称ランタン結晶ケージ (20原子 / D3h型)",
    signature: "Fe(O-1,O-1,O-1)|Fe(O-1,O-1,O-1)|Mg(O-1,O-1)|Mg(O-1,O-1)|Mg(O-1,O-1)|O(Fe-1,Si-1)|O(Fe-1,Si-1)|O(Fe-1,Si-1)|O(Fe-1,Si-1)|O(Fe-1,Si-1)|O(Fe-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|O(Mg-1,Si-1)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-1,O-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "パイロープ・ガーネット（Mg3Al2(SiO4)3）のAlをFeに同価置換したガーネット族端成分だ。地球深部の高圧マントル鉱物や衝撃変成を受けた隕石中に見いだされる。",
    model3D: {
      atoms: [
        { type: "Si", x: 2.80, y: 0.0, z: 0.0 },
        { type: "Si", x: -1.40, y: 2.42, z: 0.0 },
        { type: "Si", x: -1.40, y: -2.42, z: 0.0 },
        { type: "O", x: 1.55, y: 0.0, z: 1.12 },
        { type: "O", x: -0.78, y: 1.34, z: 1.12 },
        { type: "O", x: -0.78, y: -1.34, z: 1.12 },
        { type: "O", x: 1.55, y: 0.0, z: -1.12 },
        { type: "O", x: -0.78, y: 1.34, z: -1.12 },
        { type: "O", x: -0.78, y: -1.34, z: -1.12 },
        { type: "O", x: 3.16, y: -1.48, z: 0.0 },
        { type: "O", x: 3.16, y: 1.48, z: 0.0 },
        { type: "O", x: -0.28, y: 3.48, z: 0.0 },
        { type: "O", x: -2.88, y: 1.98, z: 0.0 },
        { type: "O", x: -2.88, y: -1.98, z: 0.0 },
        { type: "O", x: -0.28, y: -3.48, z: 0.0 },
        { type: "Fe", x: 0.0, y: 0.0, z: 2.24 },
        { type: "Fe", x: 0.0, y: 0.0, z: -2.24 },
        { type: "Mg", x: 1.88, y: 3.26, z: 0.0 },
        { type: "Mg", x: -3.76, y: 0.0, z: 0.0 },
        { type: "Mg", x: 1.88, y: -3.26, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 15, to: 3, order: 1 },
        { from: 15, to: 4, order: 1 },
        { from: 15, to: 5, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 16, to: 6, order: 1 },
        { from: 16, to: 7, order: 1 },
        { from: 16, to: 8, order: 1 },
        { from: 0, to: 9, order: 1 },
        { from: 0, to: 10, order: 1 },
        { from: 1, to: 11, order: 1 },
        { from: 1, to: 12, order: 1 },
        { from: 2, to: 13, order: 1 },
        { from: 2, to: 14, order: 1 },
        { from: 17, to: 10, order: 1 },
        { from: 17, to: 11, order: 1 },
        { from: 18, to: 12, order: 1 },
        { from: 18, to: 13, order: 1 },
        { from: 19, to: 14, order: 1 },
        { from: 19, to: 9, order: 1 }
      ]
    }
  },
  {
    id: "CaAl2O4",
    formula: "CaAl2O4",
    name: "クロット石 / アルミン酸カルシウム (Krotite)",
    geometry: "縮合二環アルミネート骨格 (C2v対称)",
    signature: "Al(O-1,O-1,O-1)|Al(O-1,O-1,O-1)|Ca(O-1,O-1)|O(Al-1,Al-1)|O(Al-1,Al-1)|O(Al-1,Ca-1)|O(Al-1,Ca-1)",
    desc: "スピネル（MgAl2O4）のMgをCaに同価置換したアルミン酸カルシウムだ。耐火物やアルミナセメントの主要水硬性成分であるとともに、太陽系初期の炭素質隕石から発見された希少鉱物クロット石でもある。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 2.05, z: 0.0 },
        { type: "Al", x: -1.32, y: -0.50, z: 0.0 },
        { type: "Al", x: 1.32, y: -0.50, z: 0.0 },
        { type: "O", x: -1.42, y: 1.25, z: 0.0 },
        { type: "O", x: 1.42, y: 1.25, z: 0.0 },
        { type: "O", x: 0.0, y: -1.12, z: 1.12 },
        { type: "O", x: 0.0, y: -1.12, z: -1.12 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "CaFe2O4",
    formula: "CaFe2O4",
    name: "ハーミサイト / カルシウムフェライト (Harmunite)",
    geometry: "縮合二環フェライト骨格 (C2v対称)",
    signature: "Ca(O-1,O-1)|Fe(O-1,O-1,O-1)|Fe(O-1,O-1,O-1)|O(Ca-1,Fe-1)|O(Ca-1,Fe-1)|O(Fe-1,Fe-1)|O(Fe-1,Fe-1)",
    desc: "マグネシオフェライト（MgFe2O4）のMgをCaに同価置換した複酸化物だ。製鉄プロセスの焼結鉱を支える重要結晶相であり、可視光で駆動する光電極材料としても研究されている。",
    model3D: {
      atoms: [
        { type: "Ca", x: 0.0, y: 2.05, z: 0.0 },
        { type: "Fe", x: -1.32, y: -0.50, z: 0.0 },
        { type: "Fe", x: 1.32, y: -0.50, z: 0.0 },
        { type: "O", x: -1.42, y: 1.25, z: 0.0 },
        { type: "O", x: 1.42, y: 1.25, z: 0.0 },
        { type: "O", x: 0.0, y: -1.12, z: 1.12 },
        { type: "O", x: 0.0, y: -1.12, z: -1.12 }
      ],
      bonds: [
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "Cu2SiO4",
    formula: "Cu2SiO4",
    name: "オルトケイ酸銅(II) (Copper(II) Orthosilicate)",
    geometry: "オルトケイ酸塩骨格",
    signature: "Cu(O-1,O-1)|Cu(O-1,O-1)|O(Cu-1,Si-1)|O(Cu-1,Si-1)|O(Cu-1,Si-1)|O(Cu-1,Si-1)|Si(O-1,O-1,O-1,O-1)",
    desc: "ペリドット（Mg2SiO4）やウィレマイト（Zn2SiO4）の2価金属をCuに同価置換したケイ酸銅骨格だ。銅系シリケート触媒や古代青色顔料群の関連化学種として位置づけられる。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.25, z: 0.0 },
        { type: "O", x: 1.25, y: 0.95, z: 0.85 },
        { type: "O", x: -1.25, y: 0.95, z: 0.85 },
        { type: "O", x: 0.0, y: -0.95, z: 1.15 },
        { type: "O", x: 0.0, y: 0.35, z: -1.45 },
        { type: "Cu", x: 2.38, y: -0.25, z: 0.25 },
        { type: "Cu", x: -2.38, y: -0.25, z: 0.25 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 5, to: 1, order: 1 },
        { from: 5, to: 3, order: 1 },
        { from: 6, to: 2, order: 1 },
        { from: 6, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CuTiO3",
    formula: "CuTiO3",
    name: "チタン酸銅(II) (Copper(II) Titanate)",
    geometry: "環状チタン酸塩骨格 (C2v対称)",
    signature: "Cu(O-1,O-1)|O(Cu-1,Ti-1)|O(Cu-1,Ti-1)|O(Ti-2)|Ti(O-1,O-1,O-2)",
    desc: "ペロブスカイト（CaTiO3）やゲイキ石（MgTiO3）の2価金属をCuに同価置換した複合酸化物だ。誘電体セラミックスやNOx分解・光触媒材料として研究されている。",
    model3D: {
      atoms: [
        { type: "Cu", x: -1.85, y: 0.0, z: 0.0 },
        { type: "O", x: -0.65, y: 1.15, z: 0.0 },
        { type: "O", x: -0.65, y: -1.15, z: 0.0 },
        { type: "Ti", x: 0.65, y: 0.0, z: 0.0 },
        { type: "O", x: 2.15, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 3, to: 1, order: 1 },
        { from: 3, to: 2, order: 1 },
        { from: 3, to: 4, order: 2 }
      ]
    }
  },
  {
    id: "B2O3",
    formula: "B2O3",
    name: "三酸化二ホウ素 / 無水ホウ酸 (Boron Trioxide)",
    geometry: "V字型架橋酸化物構造 (C2v対称)",
    signature: "B(O-1,O-2)|B(O-1,O-2)|O(B-1,B-1)|O(B-2)|O(B-2)",
    desc: "三硫化二ホウ素（B2S3）の硫黄を酸素に、また酸化アルミニウム（Al2O3）のAlをBに同価置換したホウ素酸化物だ。耐熱ガラス（パイレックス等のホウケイ酸ガラス）に不可欠な主成分である。",
    model3D: {
      atoms: [
        { type: "O", x: -2.25, y: 0.65, z: 0.0 },
        { type: "B", x: -1.02, y: -0.12, z: 0.0 },
        { type: "O", x: 0.0, y: 0.72, z: 0.0 },
        { type: "B", x: 1.02, y: -0.12, z: 0.0 },
        { type: "O", x: 2.25, y: 0.65, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 }
      ]
    }
  },
  {
    id: "FeOOH",
    formula: "FeO(OH)",
    name: "ゲーサイト / 針鉄鉱 (Goethite)",
    geometry: "屈曲オキシ水酸化物骨格",
    signature: "Fe(O-1,O-2)|H(O-1)|O(Fe-1,H-1)|O(Fe-2)",
    desc: "ズルタナイト（AlO(OH)）のAlをFeに同価置換した代表的な天然鉄鉱物（針鉄鉱）だ。旧石器時代のラスコー洞窟壁画から現代に至るまで、黄土（イエローオーカー）顔料の主成分として人類に親しまれてきた。",
    model3D: {
      atoms: [
        { type: "O", x: -1.68, y: 0.42, z: 0.0 },
        { type: "Fe", x: -0.05, y: -0.18, z: 0.0 },
        { type: "O", x: 1.48, y: 0.55, z: 0.0 },
        { type: "H", x: 2.28, y: -0.02, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 1 }
      ]
    }
  },
{
    id: "Si2H6",
    formula: "Si2H6",
    name: "ジシラン (Disilane)",
    geometry: "ねじれ形四面体連結構造 (D3d対称)",
    signature: "H(Si-1)|H(Si-1)|H(Si-1)|H(Si-1)|H(Si-1)|H(Si-1)|Si(H-1,H-1,H-1,Si-1)|Si(H-1,H-1,H-1,Si-1)",
    desc: "エタン（C2H6）の炭素2個をすべてケイ素に同価置換した水素化ケイ素だ。モノシランよりも低温で熱分解するため、最先端半導体や太陽電池のシリコン薄膜形成ガスとして重宝される。",
    model3D: {
      atoms: [
        { type: "Si", x: -1.16, y: 0.0, z: 0.0 },
        { type: "Si", x: 1.16, y: 0.0, z: 0.0 },
        { type: "H", x: -1.68, y: 1.38, z: 0.0 },
        { type: "H", x: -1.68, y: -0.69, z: 1.20 },
        { type: "H", x: -1.68, y: -0.69, z: -1.20 },
        { type: "H", x: 1.68, y: -1.38, z: 0.0 },
        { type: "H", x: 1.68, y: 0.69, z: -1.20 },
        { type: "H", x: 1.68, y: 0.69, z: 1.20 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "SiH3OH",
    formula: "SiH3OH",
    name: "シラノール (Silanol)",
    geometry: "四面体-折れ線連結構造 (Cs対称)",
    signature: "H(O-1)|H(Si-1)|H(Si-1)|H(Si-1)|O(H-1,Si-1)|Si(H-1,H-1,H-1,O-1)",
    desc: "メタノール（CH3OH）の炭素をケイ素に同価置換した最小のシラノール分子だ。単体では脱水縮合してシロキサン結合（Si-O-Si）を作りやすく、シリコーン樹脂やガラス表面化学の基本単位となる。",
    model3D: {
      atoms: [
        { type: "Si", x: -0.58, y: 0.0, z: 0.0 },
        { type: "O", x: 1.06, y: 0.12, z: 0.0 },
        { type: "H", x: 1.54, y: -0.72, z: 0.0 },
        { type: "H", x: -1.12, y: 1.36, z: 0.0 },
        { type: "H", x: -1.08, y: -0.72, z: 1.19 },
        { type: "H", x: -1.08, y: -0.72, z: -1.19 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "Si2Cl6",
    formula: "Si2Cl6",
    name: "ヘキサクロロジシラン (Hexachlorodisilane)",
    geometry: "ねじれ形四面体二量体構造 (D3d対称)",
    signature: "Cl(Si-1)|Cl(Si-1)|Cl(Si-1)|Cl(Si-1)|Cl(Si-1)|Cl(Si-1)|Si(Cl-1,Cl-1,Cl-1,Si-1)|Si(Cl-1,Cl-1,Cl-1,Si-1)",
    desc: "ジシランの水素6個をすべて塩素に同価置換した無色液体だ。分子内に直接のSi-Si結合を持つため、半導体製造における高品質シリコン酸化膜・窒化膜の低温ALD/CVD原料として多用される。",
    model3D: {
      atoms: [
        { type: "Si", x: -1.18, y: 0.0, z: 0.0 },
        { type: "Si", x: 1.18, y: 0.0, z: 0.0 },
        { type: "Cl", x: -1.88, y: 1.90, z: 0.0 },
        { type: "Cl", x: -1.88, y: -0.95, z: 1.65 },
        { type: "Cl", x: -1.88, y: -0.95, z: -1.65 },
        { type: "Cl", x: 1.88, y: -1.90, z: 0.0 },
        { type: "Cl", x: 1.88, y: 0.95, z: -1.65 },
        { type: "Cl", x: 1.88, y: 0.95, z: 1.65 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "SiH3F",
    formula: "SiH3F",
    name: "モノフルオロシラン (Fluorosilane)",
    geometry: "歪んだ四面体構造 (C3v対称)",
    signature: "F(Si-1)|H(Si-1)|H(Si-1)|H(Si-1)|Si(F-1,H-1,H-1,H-1)",
    desc: "フルオロメタン（CH3F）の炭素をケイ素に、またモノクロロシランの塩素をフッ素に同価置換したガス状化合物だ。極めて強いSi-F結合を持ち、フッ素ドープ酸化シリコン膜の成膜研究などで扱われる。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.0, z: -0.25 },
        { type: "F", x: 0.0, y: 0.0, z: 1.35 },
        { type: "H", x: 0.0, y: 1.38, z: -0.75 },
        { type: "H", x: 1.20, y: -0.69, z: -0.75 },
        { type: "H", x: -1.20, y: -0.69, z: -0.75 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "SiH2F2",
    formula: "SiH2F2",
    name: "ジフルオロシラン (Difluorosilane)",
    geometry: "歪んだ四面体構造 (C2v対称)",
    signature: "F(Si-1)|F(Si-1)|H(Si-1)|H(Si-1)|Si(F-1,F-1,H-1,H-1)",
    desc: "ジフルオロメタン（CH2F2）の炭素をケイ素に、ジクロロシランの塩素をフッ素に同価置換したハロシランだ。半導体絶縁膜や微細加工プロセスにおけるケイ素・フッ素供給源となる。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.0, z: 0.0 },
        { type: "F", x: 0.0, y: 1.30, z: 0.92 },
        { type: "F", x: 0.0, y: -1.30, z: 0.92 },
        { type: "H", x: 1.22, y: 0.0, z: -0.85 },
        { type: "H", x: -1.22, y: 0.0, z: -0.85 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "SiHF3",
    formula: "SiHF3",
    name: "トリフルオロシラン (Trifluorosilane)",
    geometry: "歪んだ四面体構造 (C3v対称)",
    signature: "F(Si-1)|F(Si-1)|F(Si-1)|H(Si-1)|Si(F-1,F-1,F-1,H-1)",
    desc: "フルオロホルム（CHF3）の炭素をケイ素に、トリクロロシランの塩素をフッ素に同価置換した分子だ。SiH4からSiF4へ至るフルオロシラン系列の最後を埋めるピースである。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.0, z: 0.20 },
        { type: "H", x: 0.0, y: 0.0, z: 1.66 },
        { type: "F", x: 0.0, y: 1.48, z: -0.35 },
        { type: "F", x: 1.28, y: -0.74, z: -0.35 },
        { type: "F", x: -1.28, y: -0.74, z: -0.35 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 }
      ]
    }
  },
  {
    id: "CH3SiH3",
    formula: "CH6Si",
    name: "メチルシラン (Methylsilane)",
    geometry: "ねじれ形C-Si連結構造 (C3v対称)",
    signature: "C(H-1,H-1,H-1,Si-1)|H(C-1)|H(C-1)|H(C-1)|H(Si-1)|H(Si-1)|H(Si-1)|Si(C-1,H-1,H-1,H-1)",
    desc: "エタン（C2H6）の片方の炭素だけをケイ素に同価置換した最も単純な有機ケイ素化合物だ。パワー半導体として重要な炭化ケイ素（SiC）エピタキシャル薄膜の安全な単一原料ガスとして使われる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.98, y: 0.0, z: 0.0 },
        { type: "Si", x: 0.89, y: 0.0, z: 0.0 },
        { type: "H", x: -1.36, y: 1.02, z: 0.0 },
        { type: "H", x: -1.36, y: -0.51, z: 0.89 },
        { type: "H", x: -1.36, y: -0.51, z: -0.89 },
        { type: "H", x: 1.40, y: -1.38, z: 0.0 },
        { type: "H", x: 1.40, y: 0.69, z: -1.20 },
        { type: "H", x: 1.40, y: 0.69, z: 1.20 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 1, to: 7, order: 1 }
      ]
    }
  },
  {
    id: "Si2H6O",
    formula: "H6OSi2",
    name: "ジシロキサン (Disiloxane)",
    geometry: "広角折れ線シロキサン骨格",
    signature: "H(Si-1)|H(Si-1)|H(Si-1)|H(Si-1)|H(Si-1)|H(Si-1)|O(Si-1,Si-1)|Si(H-1,H-1,H-1,O-1)|Si(H-1,H-1,H-1,O-1)",
    desc: "ジメチルエーテル（CH3OCH3）の2つの炭素をケイ素に同価置換した、シロキサン（Si-O-Si）結合を持つ最小の分子だ。ケイ素と酸素の軌道相互作用により、Si-O-Si結合角が約144度と大きく開く特徴がある。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.38, z: 0.0 },
        { type: "Si", x: -1.55, y: -0.12, z: 0.0 },
        { type: "Si", x: 1.55, y: -0.12, z: 0.0 },
        { type: "H", x: -2.42, y: 1.06, z: 0.0 },
        { type: "H", x: -1.85, y: -0.92, z: 1.19 },
        { type: "H", x: -1.85, y: -0.92, z: -1.19 },
        { type: "H", x: 2.42, y: 1.06, z: 0.0 },
        { type: "H", x: 1.85, y: -0.92, z: 1.19 },
        { type: "H", x: 1.85, y: -0.92, z: -1.19 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 2, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 }
      ]
    }
  },
  {
    id: "C3H10OSi",
    formula: "C3H10OSi",
    name: "トリメチルシラノール (Trimethylsilanol)",
    geometry: "四面体有機シラノール構造",
    signature: "C(H-1,H-1,H-1,Si-1)|C(H-1,H-1,H-1,Si-1)|C(H-1,H-1,H-1,Si-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(O-1)|O(H-1,Si-1)|Si(C-1,C-1,C-1,O-1)",
    desc: "tert-ブタノール（(CH3)3COH）の中心炭素をケイ素に同価置換した有機ケイ素化合物だ。シリケート表面の疎水化処理剤として知られるほか、国際宇宙ステーションの空気浄化管理でも注目される揮発性シラノールである。",
    model3D: {
      atoms: [
        { type: "Si", x: 0.0, y: 0.0, z: -0.10 },
        { type: "O", x: 0.0, y: 0.0, z: 1.56 },
        { type: "H", x: 0.85, y: 0.0, z: 2.02 },
        { type: "C", x: 0.0, y: 1.76, z: -0.72 },
        { type: "C", x: 1.52, y: -0.88, z: -0.72 },
        { type: "C", x: -1.52, y: -0.88, z: -0.72 },
        { type: "H", x: 0.0, y: 1.80, z: -1.81 },
        { type: "H", x: 0.89, y: 2.28, z: -0.35 },
        { type: "H", x: -0.89, y: 2.28, z: -0.35 },
        { type: "H", x: 1.56, y: -0.90, z: -1.81 },
        { type: "H", x: 1.53, y: -1.91, z: -0.35 },
        { type: "H", x: 2.42, y: -0.37, z: -0.35 },
        { type: "H", x: -1.56, y: -0.90, z: -1.81 },
        { type: "H", x: -2.42, y: -0.37, z: -0.35 },
        { type: "H", x: -1.53, y: -1.91, z: -0.35 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 3, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 4, to: 10, order: 1 },
        { from: 4, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 },
        { from: 5, to: 13, order: 1 },
        { from: 5, to: 14, order: 1 }
      ]
    }
  },
  {
    id: "BN",
    formula: "BN",
    name: "窒化ホウ素 (Boron Nitride)",
    geometry: "直線構造 (二原子基本単位)",
    signature: "B(N-3)|N(B-3)",
    desc: "窒化アルミニウム（AlN）のAlをBに同価置換したファインセラミックスの基本単位だ。炭素のC2と同電子構造を持ち、黒鉛型の六方晶（ホワイトグラファイト）やダイヤモンドに次ぐ硬さの立方晶（c-BN）を形成する。",
    model3D: {
      atoms: [
        { type: "B", x: -0.66, y: 0.0, z: 0.0 },
        { type: "N", x: 0.66, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 3 }
      ]
    }
  },
  {
    id: "BP",
    formula: "BP",
    name: "リン化ホウ素 (Boron Phosphide)",
    geometry: "直線構造 (二原子基本単位)",
    signature: "B(P-3)|P(B-3)",
    desc: "リン化アルミニウム（AlP）のAlをBに、窒化ホウ素（BN）のNをPに同価置換したIII-V族化合物半導体だ。極めて高い硬度と熱伝導率、化学的安定性を兼ね備えた耐環境材料として知られる。",
    model3D: {
      atoms: [
        { type: "B", x: -0.85, y: 0.0, z: 0.0 },
        { type: "P", x: 0.85, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 3 }
      ]
    }
  },
  {
    id: "B(CH3)3",
    formula: "B(CH3)3",
    name: "トリメチルボラン (Trimethylborane)",
    geometry: "平面三角形中心骨格 (C3h型)",
    signature: "B(C-1,C-1,C-1)|C(B-1,H-1,H-1,H-1)|C(B-1,H-1,H-1,H-1)|C(B-1,H-1,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "トリメチルアルミニウム（Al(CH3)3）のAlをBに、トリメチルホスフィンのPをBに同価置換した有機ホウ素化合物だ。空気中で緑色の炎を上げて自然発火する気体であり、半導体成膜原料などにも使われる。",
    model3D: {
      atoms: [
        { type: "B", x: 0.0, y: 0.0, z: 0.0 },
        { type: "C", x: 0.0, y: 1.56, z: 0.0 },
        { type: "C", x: 1.35, y: -0.78, z: 0.0 },
        { type: "C", x: -1.35, y: -0.78, z: 0.0 },
        { type: "H", x: 0.0, y: 2.18, z: 0.90 },
        { type: "H", x: 0.89, y: 1.88, z: -0.54 },
        { type: "H", x: -0.89, y: 1.88, z: -0.54 },
        { type: "H", x: 1.89, y: -1.09, z: 0.90 },
        { type: "H", x: 1.18, y: -1.71, z: -0.54 },
        { type: "H", x: 2.07, y: -0.17, z: -0.54 },
        { type: "H", x: -1.89, y: -1.09, z: 0.90 },
        { type: "H", x: -2.07, y: -0.17, z: -0.54 },
        { type: "H", x: -1.18, y: -1.71, z: -0.54 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 },
        { from: 2, to: 7, order: 1 },
        { from: 2, to: 8, order: 1 },
        { from: 2, to: 9, order: 1 },
        { from: 3, to: 10, order: 1 },
        { from: 3, to: 11, order: 1 },
        { from: 3, to: 12, order: 1 }
      ]
    }
  },
  {
    id: "B(OCH3)3",
    formula: "B(OCH3)3",
    name: "ホウ酸トリメチル (Trimethyl Borate)",
    geometry: "平面プロペラ型ボレート骨格",
    signature: "B(O-1,O-1,O-1)|C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|C(H-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(B-1,C-1)|O(B-1,C-1)|O(B-1,C-1)",
    desc: "アルミニウムメトキシド（Al(OCH3)3）のAlをBに同価置換したホウ酸エステルだ。燃焼させると鮮やかな緑色の炎色反応を示すことで有名であり、有機ホウ素試薬（ボロン酸）合成の重要原料でもある。",
    model3D: {
      atoms: [
        { type: "B", x: 0.0, y: 0.0, z: 0.0 },
        { type: "O", x: 0.0, y: 1.37, z: 0.0 },
        { type: "O", x: 1.19, y: -0.69, z: 0.0 },
        { type: "O", x: -1.19, y: -0.69, z: 0.0 },
        { type: "C", x: 1.18, y: 2.16, z: 0.0 },
        { type: "C", x: 1.28, y: -2.10, z: 0.0 },
        { type: "C", x: -2.46, y: -0.06, z: 0.0 },
        { type: "H", x: 0.92, y: 3.22, z: 0.0 },
        { type: "H", x: 1.78, y: 1.94, z: 0.89 },
        { type: "H", x: 1.78, y: 1.94, z: -0.89 },
        { type: "H", x: 2.33, y: -2.41, z: 0.0 },
        { type: "H", x: 0.79, y: -2.51, z: 0.89 },
        { type: "H", x: 0.79, y: -2.51, z: -0.89 },
        { type: "H", x: -3.25, y: -0.81, z: 0.0 },
        { type: "H", x: -2.57, y: 0.57, z: 0.89 },
        { type: "H", x: -2.57, y: 0.57, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 4, to: 7, order: 1 },
        { from: 4, to: 8, order: 1 },
        { from: 4, to: 9, order: 1 },
        { from: 5, to: 10, order: 1 },
        { from: 5, to: 11, order: 1 },
        { from: 5, to: 12, order: 1 },
        { from: 6, to: 13, order: 1 },
        { from: 6, to: 14, order: 1 },
        { from: 6, to: 15, order: 1 }
      ]
    }
  },
  {
    id: "CH3PH2",
    formula: "CH5P",
    name: "メチルホスフィン (Methylphosphine)",
    geometry: "四面体-三角錐連結構造 (Cs対称)",
    signature: "C(H-1,H-1,H-1,P-1)|H(C-1)|H(C-1)|H(C-1)|H(P-1)|H(P-1)|P(C-1,H-1,H-1)",
    desc: "メチルアミン（CH3NH2）の窒素をリンに同価置換した最も単純な第一級有機ホスフィンだ。遷移金属錯体の配位子化学における基本モデル分子として重要である。",
    model3D: {
      atoms: [
        { type: "C", x: -0.95, y: 0.05, z: 0.0 },
        { type: "P", x: 0.90, y: -0.08, z: 0.0 },
        { type: "H", x: -1.32, y: 1.08, z: 0.0 },
        { type: "H", x: -1.36, y: -0.46, z: 0.89 },
        { type: "H", x: -1.36, y: -0.46, z: -0.89 },
        { type: "H", x: 1.28, y: 0.72, z: 1.10 },
        { type: "H", x: 1.28, y: 0.72, z: -1.10 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 },
        { from: 1, to: 6, order: 1 }
      ]
    }
  },
  {
    id: "P2H4",
    formula: "P2H4",
    name: "ジホスファン (Diphosphane)",
    geometry: "ねじれ三角錐二量体構造 (C2対称)",
    signature: "H(P-1)|H(P-1)|H(P-1)|H(P-1)|P(H-1,H-1,P-1)|P(H-1,H-1,P-1)",
    desc: "ヒドラジン（N2H4）の窒素2個をすべてリンに同価置換した水素化リンだ。純粋なホスフィン（PH3）自体は室温で自然発火しないが、不純物としてこのP2H4が混ざると空気中で自然発火を引き起こす原因物質として知られる。",
    model3D: {
      atoms: [
        { type: "P", x: -1.11, y: 0.0, z: 0.0 },
        { type: "P", x: 1.11, y: 0.0, z: 0.0 },
        { type: "H", x: -1.52, y: 1.18, z: 0.68 },
        { type: "H", x: -1.52, y: -0.35, z: 1.32 },
        { type: "H", x: 1.52, y: -1.18, z: 0.68 },
        { type: "H", x: 1.52, y: 0.35, z: -1.32 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "NCl3",
    formula: "NCl3",
    name: "三塩化窒素 (Nitrogen Trichloride)",
    geometry: "三角錐形構造 (C3v対称)",
    signature: "Cl(N-1)|Cl(N-1)|Cl(N-1)|N(Cl-1,Cl-1,Cl-1)",
    desc: "三フッ化窒素（NF3）のFをClに、また三塩化リン（PCl3）のPをNに同価置換した黄色の油状液体だ。プールの水中で塩素消毒剤とアンモニア化合物が反応した際に生じる刺激臭（結合塩素）の成分としても知られる。",
    model3D: {
      atoms: [
        { type: "N", x: 0.0, y: 0.0, z: 0.42 },
        { type: "Cl", x: 0.0, y: 1.66, z: -0.22 },
        { type: "Cl", x: 1.44, y: -0.83, z: -0.22 },
        { type: "Cl", x: -1.44, y: -0.83, z: -0.22 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "P2Cl4",
    formula: "P2Cl4",
    name: "四塩化二リン (Diphosphorus Tetrachloride)",
    geometry: "トランス三角錐二量体構造 (C2h対称)",
    signature: "Cl(P-1)|Cl(P-1)|Cl(P-1)|Cl(P-1)|P(Cl-1,Cl-1,P-1)|P(Cl-1,Cl-1,P-1)",
    desc: "ジホスファン（P2H4）の水素4個をすべて塩素に同価置換した無色液体だ。中心に直接のP-P単結合を持ち、低原子価リン化学における重要な合成中間体である。",
    model3D: {
      atoms: [
        { type: "P", x: -1.12, y: 0.0, z: 0.0 },
        { type: "P", x: 1.12, y: 0.0, z: 0.0 },
        { type: "Cl", x: -1.85, y: 1.52, z: 1.18 },
        { type: "Cl", x: -1.85, y: -1.52, z: 1.18 },
        { type: "Cl", x: 1.85, y: -1.52, z: -1.18 },
        { type: "Cl", x: 1.85, y: 1.52, z: -1.18 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 1, to: 5, order: 1 }
      ]
    }
  },
{
    id: "C2H3F",
    formula: "C2H3F",
   name: "フッ化ビニル (Vinyl Fluoride)",
    geometry: "平面ビニル骨格 (Cs対称)",
    signature: "C(C-2,F-1,H-1)|C(C-2,H-1,H-1)|F(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "塩化ビニル（C2H3Cl）の塩素をフッ素に同価置換したモノマーだ。重合して得られるポリフッ化ビニル（PVF）は耐候性・耐薬品性に優れ、太陽光パネルのバックシートや建築外装フィルムに使われる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.66, y: 0.0, z: 0.0 },
        { type: "C", x: 0.66, y: 0.0, z: 0.0 },
        { type: "F", x: 1.32, y: 1.18, z: 0.0 },
        { type: "H", x: 1.24, y: -0.92, z: 0.0 },
        { type: "H", x: -1.22, y: 0.93, z: 0.0 },
        { type: "H", x: -1.22, y: -0.93, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "C2H3Br",
    formula: "C2H3Br",
  name: "臭化ビニル / ブロモエチレン (Vinyl Bromide)",
    geometry: "平面ビニル骨格 (Cs対称)",
    signature: "Br(C-1)|C(Br-1,C-2,H-1)|C(C-2,H-1,H-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "塩化ビニルやフッ化ビニルのハロゲンを臭素に同価置換した化合物だ。難燃性ポリマーの共重合モノマーや有機合成におけるビニル基導入ビルディングブロックとして利用される。",
    model3D: {
      atoms: [
        { type: "C", x: -0.66, y: 0.0, z: 0.0 },
        { type: "C", x: 0.66, y: 0.0, z: 0.0 },
        { type: "Br", x: 1.45, y: 1.48, z: 0.0 },
        { type: "H", x: 1.26, y: -0.92, z: 0.0 },
        { type: "H", x: -1.22, y: 0.93, z: 0.0 },
        { type: "H", x: -1.22, y: -0.93, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 1, to: 3, order: 1 },
        { from: 0, to: 4, order: 1 },
        { from: 0, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "LiCN",
    formula: "LiCN",
    name: "シアン化リチウム (Lithium Cyanide)",
    geometry: "直線構造 (C∞v対称)",
    signature: "C(Li-1,N-3)|Li(C-1)|N(C-3)",
    desc: "シアン化ナトリウム（NaCN）やシアン化カリウム（KCN）の1価金属をリチウムに同価置換したシアン化物だ。非水溶媒中でのシアノ化反応や有機合成試薬として用いられる。",
    model3D: {
      atoms: [
        { type: "Li", x: -1.68, y: 0.0, z: 0.0 },
        { type: "C", x: 0.25, y: 0.0, z: 0.0 },
        { type: "N", x: 1.41, y: 0.0, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 3 }
      ]
    }
  },
  {
    id: "LiHCO3",
    formula: "LiHCO3",
    name: "炭酸水素リチウム (Lithium Bicarbonate)",
    geometry: "平面炭酸水素骨格",
    signature: "C(O-1,O-1,O-2)|H(O-1)|Li(O-1)|O(C-1,H-1)|O(C-1,Li-1)|O(C-2)",
    desc: "炭酸水素ナトリウム（重曹、NaHCO3）のNaをLiに同価置換した炭酸水素塩だ。水溶液中で存在し、リチウム化合物の精製や炭酸塩合成の文脈で扱われる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.15, z: 0.0 },
        { type: "O", x: 0.0, y: 1.38, z: 0.0 },
        { type: "O", x: -1.18, y: -0.55, z: 0.0 },
        { type: "O", x: 1.18, y: -0.55, z: 0.0 },
        { type: "Li", x: -2.48, y: 0.05, z: 0.0 },
        { type: "H", x: 1.96, y: -0.02, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 1 },
        { from: 3, to: 5, order: 1 }
      ]
    }
  },
  {
    id: "LiSCN",
    formula: "LiSCN",
    name: "チオシアン酸リチウム (Lithium Thiocyanate)",
    geometry: "屈曲チオシアナト塩構造",
    signature: "C(N-3,S-1)|Li(S-1)|N(C-3)|S(C-1,Li-1)",
    desc: "チオシアン酸ナトリウムやカリウムの1価金属をLiに同価置換した塩だ。高いイオン伝導性や溶解性を示すため、リチウムイオン電池の電解液添加剤や色素増感太陽電池の電解質成分として利用される。",
    model3D: {
      atoms: [
        { type: "Li", x: -2.18, y: -0.58, z: 0.0 },
        { type: "S", x: -0.88, y: 0.50, z: 0.0 },
        { type: "C", x: 0.75, y: 0.15, z: 0.0 },
        { type: "N", x: 1.92, y: -0.12, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 3 }
      ]
    }
  },
  {
    id: "COCl2",
    formula: "COCl2",
    name: "ホスゲン / 塩化カルボニル (Phosgene)",
    geometry: "平面三角形カルボニル構造 (C2v対称)",
    signature: "C(Cl-1,Cl-1,O-2)|Cl(C-1)|Cl(C-1)|O(C-2)",
    desc: "フッ化カルボニル（COF2）のフッ素を塩素に同価置換した重要な工業化学原料だ。ポリカーボネート樹脂やポリウレタン原料のイソシアネートを製造する際の基幹中間体である。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.12, z: 0.0 },
        { type: "O", x: 0.0, y: 1.32, z: 0.0 },
        { type: "Cl", x: -1.42, y: -0.68, z: 0.0 },
        { type: "Cl", x: 1.42, y: -0.68, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "CSCl2",
    formula: "CSCl2",
    name: "チオホスゲン (Thiophosgene)",
    geometry: "平面三角形チオカルボニル構造 (C2v対称)",
    signature: "C(Cl-1,Cl-1,S-2)|Cl(C-1)|Cl(C-1)|S(C-2)",
    desc: "ホスゲン（COCl2）の酸素を硫黄に同価置換した赤色の液体だ。有機合成でチオカルボニル基やイソチオシアナト基を導入する際の反応性の高い試薬として使われる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.12, z: 0.0 },
        { type: "S", x: 0.0, y: 1.72, z: 0.0 },
        { type: "Cl", x: -1.42, y: -0.68, z: 0.0 },
        { type: "Cl", x: 1.42, y: -0.68, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 }
      ]
    }
  },
  {
    id: "NaOCN",
    formula: "NaOCN",
    name: "シアン酸ナトリウム (Sodium Cyanate)",
    geometry: "屈曲シアナト塩構造",
    signature: "C(N-3,O-1)|N(C-3)|Na(O-1)|O(C-1,Na-1)",
    desc: "シアン酸銀（AgOCN）のAgをNaに同価置換した白色結晶だ。有機合成におけるイソシアネート類や尿素誘導体の合成原料、あるいは金属熱処理塩の成分として利用される。",
    model3D: {
      atoms: [
        { type: "Na", x: -2.15, y: -0.52, z: 0.0 },
        { type: "O", x: -0.82, y: 0.45, z: 0.0 },
        { type: "C", x: 0.52, y: 0.12, z: 0.0 },
        { type: "N", x: 1.68, y: -0.14, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 3 }
      ]
    }
  },
  {
    id: "KOCN",
    formula: "KOCN",
    name: "シアン酸カリウム (Potassium Cyanate)",
    geometry: "屈曲シアナト塩構造",
    signature: "C(N-3,O-1)|K(O-1)|N(C-3)|O(C-1,K-1)",
    desc: "シアン酸ナトリウムやシアン酸銀の1価金属をKに同価置換した化合物だ。1828年にフリードリヒ・ウェーラーがこれを用いて無機物から尿素を合成し、近代有機化学の幕を開いた歴史的物質でもある。",
    model3D: {
      atoms: [
        { type: "K", x: -2.35, y: -0.52, z: 0.0 },
        { type: "O", x: -0.85, y: 0.45, z: 0.0 },
        { type: "C", x: 0.52, y: 0.12, z: 0.0 },
        { type: "N", x: 1.68, y: -0.14, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 3 }
      ]
    }
  },
{
    id: "C12H9N_CARBAZOLE",
    formula: "C12H9N",
    name: "カルバゾール (Carbazole)",
    geometry: "平面三環式含窒素芳香族骨格 (C2v対称)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,N-1)|C(C-1,C-2,N-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|N(C-1,C-1,H-1)",
    desc: "2つのベンゼン環が中央のピロール環を挟んで縮合した三環式複素環化合物だ。高い正孔輸送性と発光効率を持ち、有機ELディスプレイ（OLED）のホスト材料や機能性色素の基幹骨格として活躍する。",
    model3D: {
      atoms: [
        { type: "C", x: -1.96, y: -1.22, z: 0.0 },
        { type: "C", x: -3.18, y: -0.54, z: 0.0 },
        { type: "C", x: -3.22, y: 0.86, z: 0.0 },
        { type: "C", x: -2.04, y: 1.58, z: 0.0 },
        { type: "C", x: -0.82, y: 0.88, z: 0.0 },
        { type: "C", x: -0.74, y: -0.52, z: 0.0 },
        { type: "C", x: 0.74, y: -0.52, z: 0.0 },
        { type: "C", x: 1.96, y: -1.22, z: 0.0 },
        { type: "C", x: 3.18, y: -0.54, z: 0.0 },
        { type: "C", x: 3.22, y: 0.86, z: 0.0 },
        { type: "C", x: 2.04, y: 1.58, z: 0.0 },
        { type: "C", x: 0.82, y: 0.88, z: 0.0 },
        { type: "N", x: 0.0, y: 1.72, z: 0.0 },
        { type: "H", x: -1.94, y: -2.30, z: 0.0 },
        { type: "H", x: -4.11, y: -1.09, z: 0.0 },
        { type: "H", x: -4.18, y: 1.37, z: 0.0 },
        { type: "H", x: -2.06, y: 2.66, z: 0.0 },
        { type: "H", x: 1.94, y: -2.30, z: 0.0 },
        { type: "H", x: 4.11, y: -1.09, z: 0.0 },
        { type: "H", x: 4.18, y: 1.37, z: 0.0 },
        { type: "H", x: 2.06, y: 2.66, z: 0.0 },
        { type: "H", x: 0.0, y: 2.74, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 2 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 2 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 2 },
        { from: 10, to: 11, order: 1 },
        { from: 11, to: 6, order: 2 },
        { from: 4, to: 12, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 0, to: 13, order: 1 },
        { from: 1, to: 14, order: 1 },
        { from: 2, to: 15, order: 1 },
        { from: 3, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 8, to: 18, order: 1 },
        { from: 9, to: 19, order: 1 },
        { from: 10, to: 20, order: 1 },
        { from: 12, to: 21, order: 1 }
      ]
    }
  },
  {
    id: "C12H8O_DIBENZOFURAN",
    formula: "C12H8O",
    name: "ジベンゾフラン (Dibenzofuran)",
    geometry: "平面三環式含酸素芳香族骨格 (C2v対称)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,C-1)",
    desc: "フラン環の両側にベンゼン環が縮合した剛直な平面分子だ。熱安定性が高く、有機半導体や熱媒体、医薬品合成の中間体骨格として知られる。",
    model3D: {
      atoms: [
        { type: "C", x: -1.96, y: -1.22, z: 0.0 },
        { type: "C", x: -3.18, y: -0.54, z: 0.0 },
        { type: "C", x: -3.22, y: 0.86, z: 0.0 },
        { type: "C", x: -2.04, y: 1.58, z: 0.0 },
        { type: "C", x: -0.82, y: 0.88, z: 0.0 },
        { type: "C", x: -0.74, y: -0.52, z: 0.0 },
        { type: "C", x: 0.74, y: -0.52, z: 0.0 },
        { type: "C", x: 1.96, y: -1.22, z: 0.0 },
        { type: "C", x: 3.18, y: -0.54, z: 0.0 },
        { type: "C", x: 3.22, y: 0.86, z: 0.0 },
        { type: "C", x: 2.04, y: 1.58, z: 0.0 },
        { type: "C", x: 0.82, y: 0.88, z: 0.0 },
        { type: "O", x: 0.0, y: 1.70, z: 0.0 },
        { type: "H", x: -1.94, y: -2.30, z: 0.0 },
        { type: "H", x: -4.11, y: -1.09, z: 0.0 },
        { type: "H", x: -4.18, y: 1.37, z: 0.0 },
        { type: "H", x: -2.06, y: 2.66, z: 0.0 },
        { type: "H", x: 1.94, y: -2.30, z: 0.0 },
        { type: "H", x: 4.11, y: -1.09, z: 0.0 },
        { type: "H", x: 4.18, y: 1.37, z: 0.0 },
        { type: "H", x: 2.06, y: 2.66, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 2 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 2 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 2 },
        { from: 10, to: 11, order: 1 },
        { from: 11, to: 6, order: 2 },
        { from: 4, to: 12, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 0, to: 13, order: 1 },
        { from: 1, to: 14, order: 1 },
        { from: 2, to: 15, order: 1 },
        { from: 3, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 8, to: 18, order: 1 },
        { from: 9, to: 19, order: 1 },
        { from: 10, to: 20, order: 1 }
      ]
    }
  },
  {
    id: "C12H8S_DIBENZOTHIOPHENE",
    formula: "C12H8S",
    name: "ジベンゾチオフェン (Dibenzothiophene)",
    geometry: "平面三環式含硫黄芳香族骨格 (C2v対称)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,S-1)|C(C-1,C-2,S-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|S(C-1,C-1)",
    desc: "ジベンゾフランの酸素を硫黄に同価置換した三環式含硫黄芳香族だ。原油の重質留分に含まれる代表的な難脱硫性硫黄化合物であり、石油精製触媒研究のモデル分子として極めて重要である。",
    model3D: {
      atoms: [
        { type: "C", x: -1.96, y: -1.24, z: 0.0 },
        { type: "C", x: -3.20, y: -0.56, z: 0.0 },
        { type: "C", x: -3.24, y: 0.84, z: 0.0 },
        { type: "C", x: -2.06, y: 1.56, z: 0.0 },
        { type: "C", x: -0.84, y: 0.86, z: 0.0 },
        { type: "C", x: -0.74, y: -0.54, z: 0.0 },
        { type: "C", x: 0.74, y: -0.54, z: 0.0 },
        { type: "C", x: 1.96, y: -1.24, z: 0.0 },
        { type: "C", x: 3.20, y: -0.56, z: 0.0 },
        { type: "C", x: 3.24, y: 0.84, z: 0.0 },
        { type: "C", x: 2.06, y: 1.56, z: 0.0 },
        { type: "C", x: 0.84, y: 0.86, z: 0.0 },
        { type: "S", x: 0.0, y: 1.96, z: 0.0 },
        { type: "H", x: -1.94, y: -2.32, z: 0.0 },
        { type: "H", x: -4.13, y: -1.11, z: 0.0 },
        { type: "H", x: -4.20, y: 1.35, z: 0.0 },
        { type: "H", x: -2.08, y: 2.64, z: 0.0 },
        { type: "H", x: 1.94, y: -2.32, z: 0.0 },
        { type: "H", x: 4.13, y: -1.11, z: 0.0 },
        { type: "H", x: 4.20, y: 1.35, z: 0.0 },
        { type: "H", x: 2.08, y: 2.64, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 2 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 2 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 2 },
        { from: 10, to: 11, order: 1 },
        { from: 11, to: 6, order: 2 },
        { from: 4, to: 12, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 0, to: 13, order: 1 },
        { from: 1, to: 14, order: 1 },
        { from: 2, to: 15, order: 1 },
        { from: 3, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 8, to: 18, order: 1 },
        { from: 9, to: 19, order: 1 },
        { from: 10, to: 20, order: 1 }
      ]
    }
  },
  {
    id: "C13H10_FLUORENE",
    formula: "C13H10",
    name: "フルオレン (Fluorene)",
    geometry: "平面三環式炭化水素骨格 (C2v対称)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,H-1,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "紫外線を当てると鮮やかな紫色の蛍光（Fluorescence）を放つことから名付けられた三環式炭化水素だ。ポリフルオレン系青色発光ポリマーやペプチド合成の保護基（Fmoc基）の母体として広く使われる。",
    model3D: {
      atoms: [
        { type: "C", x: -1.96, y: -1.22, z: 0.0 },
        { type: "C", x: -3.18, y: -0.54, z: 0.0 },
        { type: "C", x: -3.22, y: 0.86, z: 0.0 },
        { type: "C", x: -2.04, y: 1.58, z: 0.0 },
        { type: "C", x: -0.82, y: 0.88, z: 0.0 },
        { type: "C", x: -0.74, y: -0.52, z: 0.0 },
        { type: "C", x: 0.74, y: -0.52, z: 0.0 },
        { type: "C", x: 1.96, y: -1.22, z: 0.0 },
        { type: "C", x: 3.18, y: -0.54, z: 0.0 },
        { type: "C", x: 3.22, y: 0.86, z: 0.0 },
        { type: "C", x: 2.04, y: 1.58, z: 0.0 },
        { type: "C", x: 0.82, y: 0.88, z: 0.0 },
        { type: "C", x: 0.0, y: 1.82, z: 0.0 },
        { type: "H", x: -1.94, y: -2.30, z: 0.0 },
        { type: "H", x: -4.11, y: -1.09, z: 0.0 },
        { type: "H", x: -4.18, y: 1.37, z: 0.0 },
        { type: "H", x: -2.06, y: 2.66, z: 0.0 },
        { type: "H", x: 1.94, y: -2.30, z: 0.0 },
        { type: "H", x: 4.11, y: -1.09, z: 0.0 },
        { type: "H", x: 4.18, y: 1.37, z: 0.0 },
        { type: "H", x: 2.06, y: 2.66, z: 0.0 },
        { type: "H", x: 0.0, y: 2.45, z: 0.89 },
        { type: "H", x: 0.0, y: 2.45, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 2 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 2 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 2 },
        { from: 10, to: 11, order: 1 },
        { from: 11, to: 6, order: 2 },
        { from: 4, to: 12, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 0, to: 13, order: 1 },
        { from: 1, to: 14, order: 1 },
        { from: 2, to: 15, order: 1 },
        { from: 3, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 8, to: 18, order: 1 },
        { from: 9, to: 19, order: 1 },
        { from: 10, to: 20, order: 1 },
        { from: 12, to: 21, order: 1 },
        { from: 12, to: 22, order: 1 }
      ]
    }
  },
  {
    id: "C13H8O_FLUORENONE",
    formula: "C13H8O",
    name: "フルオレノン (9-Fluorenone)",
    geometry: "平面三環式ケトン骨格 (C2v対称)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,O-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-2)",
    desc: "フルオレンの9位メチレン基が酸化されてケトンになった鮮やかな黄色の結晶性芳香族だ。抗マラリア薬などの医薬中間体や高屈折率光学樹脂の原料モノマーとして工業的に重要である。",
    model3D: {
      atoms: [
        { type: "C", x: -1.96, y: -1.22, z: 0.0 },
        { type: "C", x: -3.18, y: -0.54, z: 0.0 },
        { type: "C", x: -3.22, y: 0.86, z: 0.0 },
        { type: "C", x: -2.04, y: 1.58, z: 0.0 },
        { type: "C", x: -0.82, y: 0.88, z: 0.0 },
        { type: "C", x: -0.74, y: -0.52, z: 0.0 },
        { type: "C", x: 0.74, y: -0.52, z: 0.0 },
        { type: "C", x: 1.96, y: -1.22, z: 0.0 },
        { type: "C", x: 3.18, y: -0.54, z: 0.0 },
        { type: "C", x: 3.22, y: 0.86, z: 0.0 },
        { type: "C", x: 2.04, y: 1.58, z: 0.0 },
        { type: "C", x: 0.82, y: 0.88, z: 0.0 },
        { type: "C", x: 0.0, y: 1.78, z: 0.0 },
        { type: "H", x: -1.94, y: -2.30, z: 0.0 },
        { type: "H", x: -4.11, y: -1.09, z: 0.0 },
        { type: "H", x: -4.18, y: 1.37, z: 0.0 },
        { type: "H", x: -2.06, y: 2.66, z: 0.0 },
        { type: "H", x: 1.94, y: -2.30, z: 0.0 },
        { type: "H", x: 4.11, y: -1.09, z: 0.0 },
        { type: "H", x: 4.18, y: 1.37, z: 0.0 },
        { type: "H", x: 2.06, y: 2.66, z: 0.0 },
        { type: "O", x: 0.0, y: 3.00, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 0, order: 2 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 2 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 2 },
        { from: 10, to: 11, order: 1 },
        { from: 11, to: 6, order: 2 },
        { from: 4, to: 12, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 0, to: 13, order: 1 },
        { from: 1, to: 14, order: 1 },
        { from: 2, to: 15, order: 1 },
        { from: 3, to: 16, order: 1 },
        { from: 7, to: 17, order: 1 },
        { from: 8, to: 18, order: 1 },
        { from: 9, to: 19, order: 1 },
        { from: 10, to: 20, order: 1 },
        { from: 12, to: 21, order: 2 }
      ]
    }
  },
  {
    id: "C13H9N_ACRIDINE",
    formula: "C13H9N",
    name: "アクリジン (Acridine)",
    geometry: "平面三環式アザ芳香族骨格 (C2v対称)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,N-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,N-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|N(C-1,C-2)",
    desc: "アントラセンの中央環のCH基を窒素原子に置き換えた三環式複素環化合物だ。DNAの塩基対の間に潜り込むインターカレーター（アクリジンオレンジ等）や蛍光標識色素の親骨格として分子生物学で多用される。",
    model3D: {
      atoms: [
        { type: "C", x: -2.42, y: -1.40, z: 0.0 },
        { type: "C", x: -3.63, y: -0.70, z: 0.0 },
        { type: "C", x: -3.63, y: 0.70, z: 0.0 },
        { type: "C", x: -2.42, y: 1.40, z: 0.0 },
        { type: "C", x: -1.21, y: 0.70, z: 0.0 },
        { type: "C", x: -1.21, y: -0.70, z: 0.0 },
        { type: "C", x: 1.21, y: -0.70, z: 0.0 },
        { type: "C", x: 2.42, y: -1.40, z: 0.0 },
        { type: "C", x: 3.63, y: -0.70, z: 0.0 },
        { type: "C", x: 3.63, y: 0.70, z: 0.0 },
        { type: "C", x: 2.42, y: 1.40, z: 0.0 },
        { type: "C", x: 1.21, y: 0.70, z: 0.0 },
        { type: "N", x: 0.0, y: 1.38, z: 0.0 },
        { type: "C", x: 0.0, y: -1.40, z: 0.0 },
        { type: "H", x: -2.42, y: -2.48, z: 0.0 },
        { type: "H", x: -4.57, y: -1.24, z: 0.0 },
        { type: "H", x: -4.57, y: 1.24, z: 0.0 },
        { type: "H", x: -2.42, y: 2.48, z: 0.0 },
        { type: "H", x: 2.42, y: -2.48, z: 0.0 },
        { type: "H", x: 4.57, y: -1.24, z: 0.0 },
        { type: "H", x: 4.57, y: 1.24, z: 0.0 },
        { type: "H", x: 2.42, y: 2.48, z: 0.0 },
        { type: "H", x: 0.0, y: -2.48, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 12, to: 11, order: 2 },
        { from: 11, to: 6, order: 1 },
        { from: 6, to: 13, order: 2 },
        { from: 13, to: 5, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 2 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 2 },
        { from: 10, to: 11, order: 1 },
        { from: 0, to: 14, order: 1 },
        { from: 1, to: 15, order: 1 },
        { from: 2, to: 16, order: 1 },
        { from: 3, to: 17, order: 1 },
        { from: 7, to: 18, order: 1 },
        { from: 8, to: 19, order: 1 },
        { from: 9, to: 20, order: 1 },
        { from: 10, to: 21, order: 1 },
        { from: 13, to: 22, order: 1 }
      ]
    }
  },
  {
    id: "C12H8N2_PHENAZINE",
    formula: "C12H8N2",
    name: "フェナジン (Phenazine)",
    geometry: "平面三環式ジアザ芳香族骨格 (D2h対称)",
    signature: "C(C-1,C-1,N-2)|C(C-1,C-1,N-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,N-1)|C(C-1,C-2,N-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|N(C-1,C-2)|N(C-1,C-2)",
    desc: "アントラセンの中央環の2つのCH基をともに窒素原子へ置き換えた完全対称の三環式分子だ。緑膿菌が産生する青緑色色素ピオシアニンの母体であり、レドックスフロー電池の有機活物質としても注目されている。",
    model3D: {
      atoms: [
        { type: "C", x: -2.42, y: -1.40, z: 0.0 },
        { type: "C", x: -3.63, y: -0.70, z: 0.0 },
        { type: "C", x: -3.63, y: 0.70, z: 0.0 },
        { type: "C", x: -2.42, y: 1.40, z: 0.0 },
        { type: "C", x: -1.21, y: 0.70, z: 0.0 },
        { type: "C", x: -1.21, y: -0.70, z: 0.0 },
        { type: "C", x: 1.21, y: -0.70, z: 0.0 },
        { type: "C", x: 2.42, y: -1.40, z: 0.0 },
        { type: "C", x: 3.63, y: -0.70, z: 0.0 },
        { type: "C", x: 3.63, y: 0.70, z: 0.0 },
        { type: "C", x: 2.42, y: 1.40, z: 0.0 },
        { type: "C", x: 1.21, y: 0.70, z: 0.0 },
        { type: "N", x: 0.0, y: 1.38, z: 0.0 },
        { type: "N", x: 0.0, y: -1.38, z: 0.0 },
        { type: "H", x: -2.42, y: -2.48, z: 0.0 },
        { type: "H", x: -4.57, y: -1.24, z: 0.0 },
        { type: "H", x: -4.57, y: 1.24, z: 0.0 },
        { type: "H", x: -2.42, y: 2.48, z: 0.0 },
        { type: "H", x: 2.42, y: -2.48, z: 0.0 },
        { type: "H", x: 4.57, y: -1.24, z: 0.0 },
        { type: "H", x: 4.57, y: 1.24, z: 0.0 },
        { type: "H", x: 2.42, y: 2.48, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 12, to: 11, order: 2 },
        { from: 11, to: 6, order: 1 },
        { from: 6, to: 13, order: 2 },
        { from: 13, to: 5, order: 1 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 2 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 2 },
        { from: 10, to: 11, order: 1 },
        { from: 0, to: 14, order: 1 },
        { from: 1, to: 15, order: 1 },
        { from: 2, to: 16, order: 1 },
        { from: 3, to: 17, order: 1 },
        { from: 7, to: 18, order: 1 },
        { from: 8, to: 19, order: 1 },
        { from: 9, to: 20, order: 1 },
        { from: 10, to: 21, order: 1 }
      ]
    }
  },
  {
    id: "C14H8O2_ANTHRAQUINONE",
    formula: "C14H8O2",
    name: "アントラキノン (Anthraquinone)",
    geometry: "平面三環式キノン骨格 (D2h対称)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,O-2)|C(C-1,C-1,O-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-2)|O(C-2)",
    desc: "アリザリンなど数多くの高級染料の親骨格をなす三環式キノン化合物だ。工業的には世界中で消費される過酸化水素（H2O2）を大量生産するアントラキノン法の循環触媒として不可欠な存在である。",
    model3D: {
      atoms: [
        { type: "C", x: -2.44, y: -1.40, z: 0.0 },
        { type: "C", x: -3.65, y: -0.70, z: 0.0 },
        { type: "C", x: -3.65, y: 0.70, z: 0.0 },
        { type: "C", x: -2.44, y: 1.40, z: 0.0 },
        { type: "C", x: -1.23, y: 0.70, z: 0.0 },
        { type: "C", x: -1.23, y: -0.70, z: 0.0 },
        { type: "C", x: 1.23, y: -0.70, z: 0.0 },
        { type: "C", x: 2.44, y: -1.40, z: 0.0 },
        { type: "C", x: 3.65, y: -0.70, z: 0.0 },
        { type: "C", x: 3.65, y: 0.70, z: 0.0 },
        { type: "C", x: 2.44, y: 1.40, z: 0.0 },
        { type: "C", x: 1.23, y: 0.70, z: 0.0 },
        { type: "C", x: 0.0, y: 1.44, z: 0.0 },
        { type: "C", x: 0.0, y: -1.44, z: 0.0 },
        { type: "O", x: 0.0, y: 2.66, z: 0.0 },
        { type: "O", x: 0.0, y: -2.66, z: 0.0 },
        { type: "H", x: -2.44, y: -2.48, z: 0.0 },
        { type: "H", x: -4.59, y: -1.24, z: 0.0 },
        { type: "H", x: -4.59, y: 1.24, z: 0.0 },
        { type: "H", x: -2.44, y: 2.48, z: 0.0 },
        { type: "H", x: 2.44, y: -2.48, z: 0.0 },
        { type: "H", x: 4.59, y: -1.24, z: 0.0 },
        { type: "H", x: 4.59, y: 1.24, z: 0.0 },
        { type: "H", x: 2.44, y: 2.48, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 7, to: 8, order: 1 },
        { from: 8, to: 9, order: 2 },
        { from: 9, to: 10, order: 1 },
        { from: 10, to: 11, order: 2 },
        { from: 11, to: 6, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 12, to: 11, order: 1 },
        { from: 12, to: 14, order: 2 },
        { from: 5, to: 13, order: 1 },
        { from: 13, to: 6, order: 1 },
        { from: 13, to: 15, order: 2 },
        { from: 0, to: 16, order: 1 },
        { from: 1, to: 17, order: 1 },
        { from: 2, to: 18, order: 1 },
        { from: 3, to: 19, order: 1 },
        { from: 7, to: 20, order: 1 },
        { from: 8, to: 21, order: 1 },
        { from: 9, to: 22, order: 1 },
        { from: 10, to: 23, order: 1 }
      ]
    }
  },

{
    id: "C13H10O_BENZOPHENONE",
    formula: "C13H10O",
    name: "ベンゾフェノン (Benzophenone)",
    geometry: "ねじれ二環式芳香族ケトン骨格 (C2対称)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,O-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-2)",
    desc: "カルボニル基の両側に2つのフェニル基がプロペラ状にねじれて結合した芳香族ケトンだ。紫外線を効率よく吸収するため、日焼け止めやプラスチックの耐候性向上剤、光重合開始剤として広く使われる。",
    model3D: {
      atoms: [
        { type: "C", x: 0.0, y: 0.35, z: 0.0 },
        { type: "O", x: 0.0, y: 1.58, z: 0.0 },
        { type: "C", x: -1.32, y: -0.35, z: 0.0 },
        { type: "C", x: -1.52, y: -1.65, z: 0.48 },
        { type: "C", x: -2.78, y: -2.24, z: 0.48 },
        { type: "C", x: -3.86, y: -1.54, z: 0.0 },
        { type: "C", x: -3.66, y: -0.24, z: -0.48 },
        { type: "C", x: -2.40, y: 0.35, z: -0.48 },
        { type: "C", x: 1.32, y: -0.35, z: 0.0 },
        { type: "C", x: 1.52, y: -1.65, z: -0.48 },
        { type: "C", x: 2.78, y: -2.24, z: -0.48 },
        { type: "C", x: 3.86, y: -1.54, z: 0.0 },
        { type: "C", x: 3.66, y: -0.24, z: 0.48 },
        { type: "C", x: 2.40, y: 0.35, z: 0.48 },
        { type: "H", x: -0.68, y: -2.20, z: 0.85 },
        { type: "H", x: -2.92, y: -3.25, z: 0.85 },
        { type: "H", x: -4.84, y: -2.00, z: 0.0 },
        { type: "H", x: -4.49, y: 0.31, z: -0.85 },
        { type: "H", x: -2.25, y: 1.36, z: -0.85 },
        { type: "H", x: 0.68, y: -2.20, z: -0.85 },
        { type: "H", x: 2.92, y: -3.25, z: -0.85 },
        { type: "H", x: 4.84, y: -2.00, z: 0.0 },
        { type: "H", x: 4.49, y: 0.31, z: 0.85 },
        { type: "H", x: 2.25, y: 1.36, z: 0.85 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 8, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 7, to: 2, order: 1 },
        { from: 8, to: 9, order: 2 },
        { from: 9, to: 10, order: 1 },
        { from: 10, to: 11, order: 2 },
        { from: 11, to: 12, order: 1 },
        { from: 12, to: 13, order: 2 },
        { from: 13, to: 8, order: 1 },
        { from: 3, to: 14, order: 1 },
        { from: 4, to: 15, order: 1 },
        { from: 5, to: 16, order: 1 },
        { from: 6, to: 17, order: 1 },
        { from: 7, to: 18, order: 1 },
        { from: 9, to: 19, order: 1 },
        { from: 10, to: 20, order: 1 },
        { from: 11, to: 21, order: 1 },
        { from: 12, to: 22, order: 1 },
        { from: 13, to: 23, order: 1 }
      ]
    }
  },
  {
    id: "C14H12_STILBENE",
    formula: "C14H12",
    name: "トランス-スチルベン (trans-Stilbene)",
    geometry: "平面共役ジアリールエテン骨格 (C2h対称)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "2つのベンゼン環がエチレン二重結合でトランス型に連結された共役炭化水素だ。光照射によってシス体とトランス体の間で構造が切り替わる光異性化現象の代表モデルであり、蛍光増白剤や色素レーザーの母体となる。",
    model3D: {
      atoms: [
        { type: "C", x: -0.66, y: -0.18, z: 0.0 },
        { type: "C", x: 0.66, y: 0.18, z: 0.0 },
        { type: "C", x: -1.82, y: 0.72, z: 0.0 },
        { type: "C", x: -1.66, y: 2.11, z: 0.0 },
        { type: "C", x: -2.78, y: 2.94, z: 0.0 },
        { type: "C", x: -4.06, y: 2.38, z: 0.0 },
        { type: "C", x: -4.22, y: 0.99, z: 0.0 },
        { type: "C", x: -3.10, y: 0.16, z: 0.0 },
        { type: "C", x: 1.82, y: -0.72, z: 0.0 },
        { type: "C", x: 1.66, y: -2.11, z: 0.0 },
        { type: "C", x: 2.78, y: -2.94, z: 0.0 },
        { type: "C", x: 4.06, y: -2.38, z: 0.0 },
        { type: "C", x: 4.22, y: -0.99, z: 0.0 },
        { type: "C", x: 3.10, y: -0.16, z: 0.0 },
        { type: "H", x: -0.84, y: -1.25, z: 0.0 },
        { type: "H", x: 0.84, y: 1.25, z: 0.0 },
        { type: "H", x: -0.66, y: 2.54, z: 0.0 },
        { type: "H", x: -2.65, y: 4.01, z: 0.0 },
        { type: "H", x: -4.93, y: 3.02, z: 0.0 },
        { type: "H", x: -5.21, y: 0.56, z: 0.0 },
        { type: "H", x: -3.23, y: -0.91, z: 0.0 },
        { type: "H", x: 0.66, y: -2.54, z: 0.0 },
        { type: "H", x: 2.65, y: -4.01, z: 0.0 },
        { type: "H", x: 4.93, y: -3.02, z: 0.0 },
        { type: "H", x: 5.21, y: -0.56, z: 0.0 },
        { type: "H", x: 3.23, y: 0.91, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 1, to: 8, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 6, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 7, to: 2, order: 1 },
        { from: 8, to: 9, order: 2 },
        { from: 9, to: 10, order: 1 },
        { from: 10, to: 11, order: 2 },
        { from: 11, to: 12, order: 1 },
        { from: 12, to: 13, order: 2 },
        { from: 13, to: 8, order: 1 },
        { from: 0, to: 14, order: 1 },
        { from: 1, to: 15, order: 1 },
        { from: 3, to: 16, order: 1 },
        { from: 4, to: 17, order: 1 },
        { from: 5, to: 18, order: 1 },
        { from: 6, to: 19, order: 1 },
        { from: 7, to: 20, order: 1 },
        { from: 9, to: 21, order: 1 },
        { from: 10, to: 22, order: 1 },
        { from: 11, to: 23, order: 1 },
        { from: 12, to: 24, order: 1 },
        { from: 13, to: 25, order: 1 }
      ]
    }
  },
  {
    id: "C12H10O_DIPHENYLETHER",
    formula: "C12H10O",
    name: "ジフェニルエーテル (Diphenyl Ether)",
    geometry: "屈曲ねじれ芳香族エーテル骨格 (C2対称)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,O-1)|C(C-1,C-2,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|O(C-1,C-1)",
    desc: "酸素原子の両側にフェニル基が結合した芳香族エーテルだ。ゼラニウムやバラに似た香気を持つため石鹸香料に用いられるほか、ビフェニルとの共融混合物は工業用高温熱媒体として有名である。",
    model3D: {
      atoms: [
        { type: "O", x: 0.0, y: 0.65, z: 0.0 },
        { type: "C", x: -1.22, y: -0.05, z: 0.0 },
        { type: "C", x: -1.46, y: -1.34, z: 0.48 },
        { type: "C", x: -2.72, y: -1.94, z: 0.48 },
        { type: "C", x: -3.76, y: -1.25, z: 0.0 },
        { type: "C", x: -3.52, y: 0.04, z: -0.48 },
        { type: "C", x: -2.26, y: 0.64, z: -0.48 },
        { type: "C", x: 1.22, y: -0.05, z: 0.0 },
        { type: "C", x: 1.46, y: -1.34, z: -0.48 },
        { type: "C", x: 2.72, y: -1.94, z: -0.48 },
        { type: "C", x: 3.76, y: -1.25, z: 0.0 },
        { type: "C", x: 3.52, y: 0.04, z: 0.48 },
        { type: "C", x: 2.26, y: 0.64, z: 0.48 },
        { type: "H", x: -0.65, y: -1.88, z: 0.85 },
        { type: "H", x: -2.90, y: -2.94, z: 0.85 },
        { type: "H", x: -4.74, y: -1.72, z: 0.0 },
        { type: "H", x: -4.33, y: 0.58, z: -0.85 },
        { type: "H", x: -2.08, y: 1.64, z: -0.85 },
        { type: "H", x: 0.65, y: -1.88, z: -0.85 },
        { type: "H", x: 2.90, y: -2.94, z: -0.85 },
        { type: "H", x: 4.74, y: -1.72, z: 0.0 },
        { type: "H", x: 4.33, y: 0.58, z: 0.85 },
        { type: "H", x: 2.08, y: 1.64, z: 0.85 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 0, to: 7, order: 1 },
        { from: 1, to: 2, order: 2 },
        { from: 2, to: 3, order: 1 },
        { from: 3, to: 4, order: 2 },
        { from: 4, to: 5, order: 1 },
        { from: 5, to: 6, order: 2 },
        { from: 6, to: 1, order: 1 },
        { from: 7, to: 8, order: 2 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 2 },
        { from: 10, to: 11, order: 1 },
        { from: 11, to: 12, order: 2 },
        { from: 12, to: 7, order: 1 },
        { from: 2, to: 13, order: 1 },
        { from: 3, to: 14, order: 1 },
        { from: 4, to: 15, order: 1 },
        { from: 5, to: 16, order: 1 },
        { from: 6, to: 17, order: 1 },
        { from: 8, to: 18, order: 1 },
        { from: 9, to: 19, order: 1 },
        { from: 10, to: 20, order: 1 },
        { from: 11, to: 21, order: 1 },
        { from: 12, to: 22, order: 1 }
      ]
    }
  },
  {
    id: "C16H10N2O2_INDIGO",
    formula: "C16H10N2O2",
    name: "インジゴ / 藍色素 (Indigo)",
    geometry: "点対称平面四環式共役色素骨格 (C2h対称)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,O-2)|C(C-1,C-1,O-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,N-1)|C(C-1,C-2,N-1)|C(C-1,C-2,N-1)|C(C-1,C-2,N-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|H(N-1)|N(C-1,C-1,H-1)|N(C-1,C-1,H-1)|O(C-2)|O(C-2)",
    desc: "ジーンズや日本の伝統的な藍染めを彩る深い青色の有機色素だ。中央の二重結合を挟んで2つのインドキシル骨格が点対称に繋がり、分子内水素結合が鮮やかな青色と高い堅牢度を生み出している。",
    model3D: {
      atoms: [
        { type: "C", x: -0.68, y: 0.0, z: 0.0 },
        { type: "C", x: 0.68, y: 0.0, z: 0.0 },
        { type: "C", x: -1.52, y: 1.22, z: 0.0 },
        { type: "N", x: -1.56, y: -1.08, z: 0.0 },
        { type: "O", x: -1.16, y: 2.38, z: 0.0 },
        { type: "C", x: -2.90, y: 0.70, z: 0.0 },
        { type: "C", x: -2.90, y: -0.70, z: 0.0 },
        { type: "H", x: -1.25, y: -2.05, z: 0.0 },
        { type: "C", x: -4.11, y: -1.40, z: 0.0 },
        { type: "C", x: -5.32, y: -0.70, z: 0.0 },
        { type: "C", x: -5.32, y: 0.70, z: 0.0 },
        { type: "C", x: -4.11, y: 1.40, z: 0.0 },
        { type: "H", x: -4.11, y: -2.48, z: 0.0 },
        { type: "H", x: -6.26, y: -1.24, z: 0.0 },
        { type: "H", x: -6.26, y: 1.24, z: 0.0 },
        { type: "H", x: -4.11, y: 2.48, z: 0.0 },
        { type: "C", x: 1.52, y: -1.22, z: 0.0 },
        { type: "N", x: 1.56, y: 1.08, z: 0.0 },
        { type: "O", x: 1.16, y: -2.38, z: 0.0 },
        { type: "C", x: 2.90, y: -0.70, z: 0.0 },
        { type: "C", x: 2.90, y: 0.70, z: 0.0 },
        { type: "H", x: 1.25, y: 2.05, z: 0.0 },
        { type: "C", x: 4.11, y: 1.40, z: 0.0 },
        { type: "C", x: 5.32, y: 0.70, z: 0.0 },
        { type: "C", x: 5.32, y: -0.70, z: 0.0 },
        { type: "C", x: 4.11, y: -1.40, z: 0.0 },
        { type: "H", x: 4.11, y: 2.48, z: 0.0 },
        { type: "H", x: 6.26, y: 1.24, z: 0.0 },
        { type: "H", x: 6.26, y: -1.24, z: 0.0 },
        { type: "H", x: 4.11, y: -2.48, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 0, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 2, to: 4, order: 2 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 3, to: 7, order: 1 },
        { from: 5, to: 6, order: 2 },
        { from: 6, to: 8, order: 1 },
        { from: 8, to: 9, order: 2 },
        { from: 9, to: 10, order: 1 },
        { from: 10, to: 11, order: 2 },
        { from: 11, to: 5, order: 1 },
        { from: 8, to: 12, order: 1 },
        { from: 9, to: 13, order: 1 },
        { from: 10, to: 14, order: 1 },
        { from: 11, to: 15, order: 1 },
        { from: 1, to: 16, order: 1 },
        { from: 1, to: 17, order: 1 },
        { from: 16, to: 18, order: 2 },
        { from: 16, to: 19, order: 1 },
        { from: 17, to: 20, order: 1 },
        { from: 17, to: 21, order: 1 },
        { from: 19, to: 20, order: 2 },
        { from: 20, to: 22, order: 1 },
        { from: 22, to: 23, order: 2 },
        { from: 23, to: 24, order: 1 },
        { from: 24, to: 25, order: 2 },
        { from: 25, to: 19, order: 1 },
        { from: 22, to: 26, order: 1 },
        { from: 23, to: 27, order: 1 },
        { from: 24, to: 28, order: 1 },
        { from: 25, to: 29, order: 1 }
      ]
    }
  },
  {
    id: "C24H12_CORONENE",
    formula: "C24H12",
    name: "コロネン / スーパーベンゼン (Coronene)",
    geometry: "6回対称平面7環ナノグラフェン骨格 (D6h対称)",
    signature: "C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-1,C-2)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)",
    desc: "中心のベンゼン環を6つのベンゼン環が王冠（コロナ）のように取り囲む36原子の完全対称多環芳香族だ。グラフェンの最小円盤モデルであり、天然では希少な有機鉱物カルパティア石として産出する。",
    model3D: {
      atoms: [
        { type: "C", x: 1.42, y: 0.0, z: 0.0 },
        { type: "C", x: 0.71, y: 1.23, z: 0.0 },
        { type: "C", x: -0.71, y: 1.23, z: 0.0 },
        { type: "C", x: -1.42, y: 0.0, z: 0.0 },
        { type: "C", x: -0.71, y: -1.23, z: 0.0 },
        { type: "C", x: 0.71, y: -1.23, z: 0.0 },
        { type: "C", x: 2.84, y: 0.0, z: 0.0 },
        { type: "C", x: 3.55, y: 1.23, z: 0.0 },
        { type: "C", x: 2.84, y: 2.46, z: 0.0 },
        { type: "C", x: 1.42, y: 2.46, z: 0.0 },
        { type: "C", x: 0.71, y: 3.69, z: 0.0 },
        { type: "C", x: -0.71, y: 3.69, z: 0.0 },
        { type: "C", x: -1.42, y: 2.46, z: 0.0 },
        { type: "C", x: -2.84, y: 2.46, z: 0.0 },
        { type: "C", x: -3.55, y: 1.23, z: 0.0 },
        { type: "C", x: -2.84, y: 0.0, z: 0.0 },
        { type: "C", x: -3.55, y: -1.23, z: 0.0 },
        { type: "C", x: -2.84, y: -2.46, z: 0.0 },
        { type: "C", x: -1.42, y: -2.46, z: 0.0 },
        { type: "C", x: -0.71, y: -3.69, z: 0.0 },
        { type: "C", x: 0.71, y: -3.69, z: 0.0 },
        { type: "C", x: 1.42, y: -2.46, z: 0.0 },
        { type: "C", x: 2.84, y: -2.46, z: 0.0 },
        { type: "C", x: 3.55, y: -1.23, z: 0.0 },
        { type: "H", x: 4.63, y: 1.23, z: 0.0 },
        { type: "H", x: 3.38, y: 3.40, z: 0.0 },
        { type: "H", x: 1.25, y: 4.63, z: 0.0 },
        { type: "H", x: -1.25, y: 4.63, z: 0.0 },
        { type: "H", x: -3.38, y: 3.40, z: 0.0 },
        { type: "H", x: -4.63, y: 1.23, z: 0.0 },
        { type: "H", x: -4.63, y: -1.23, z: 0.0 },
        { type: "H", x: -3.38, y: -3.40, z: 0.0 },
        { type: "H", x: -1.25, y: -4.63, z: 0.0 },
        { type: "H", x: 1.25, y: -4.63, z: 0.0 },
        { type: "H", x: 3.38, y: -3.40, z: 0.0 },
        { type: "H", x: 4.63, y: -1.23, z: 0.0 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 0, to: 6, order: 1 },
        { from: 1, to: 9, order: 1 },
        { from: 2, to: 12, order: 1 },
        { from: 3, to: 15, order: 1 },
        { from: 4, to: 18, order: 1 },
        { from: 5, to: 21, order: 1 },
        { from: 6, to: 7, order: 2 },
        { from: 7, to: 8, order: 1 },
        { from: 8, to: 9, order: 2 },
        { from: 9, to: 10, order: 1 },
        { from: 10, to: 11, order: 2 },
        { from: 11, to: 12, order: 1 },
        { from: 12, to: 13, order: 2 },
        { from: 13, to: 14, order: 1 },
        { from: 14, to: 15, order: 2 },
        { from: 15, to: 16, order: 1 },
        { from: 16, to: 17, order: 2 },
        { from: 17, to: 18, order: 1 },
        { from: 18, to: 19, order: 2 },
        { from: 19, to: 20, order: 1 },
        { from: 20, to: 21, order: 2 },
        { from: 21, to: 22, order: 1 },
        { from: 22, to: 23, order: 2 },
        { from: 23, to: 6, order: 1 },
        { from: 7, to: 24, order: 1 },
        { from: 8, to: 25, order: 1 },
        { from: 10, to: 26, order: 1 },
        { from: 11, to: 27, order: 1 },
        { from: 13, to: 28, order: 1 },
        { from: 14, to: 29, order: 1 },
        { from: 16, to: 30, order: 1 },
        { from: 17, to: 31, order: 1 },
        { from: 19, to: 32, order: 1 },
        { from: 20, to: 33, order: 1 },
        { from: 22, to: 34, order: 1 },
        { from: 23, to: 35, order: 1 }
      ]
    }
  },
  {
    id: "C12H9NS_PHENOTHIAZINE",
    formula: "C12H9NS",
    name: "フェノチアジン (Phenothiazine)",
    geometry: "蝶型折れ曲がり三環式複素環骨格 (Cs対称)",
    signature: "C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,H-1)|C(C-1,C-2,N-1)|C(C-1,C-2,N-1)|C(C-1,C-2,S-1)|C(C-1,C-2,S-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(N-1)|N(C-1,C-1,H-1)|S(C-1,C-1)",
    desc: "中央の環に窒素と硫黄を向かい合わせに持つ三環式複素環化合物だ。メチレンブルーなどの色素や、現代の神経精神薬理学を切り開いた抗精神病薬クロルプロマジンの親骨格として歴史的価値が高い。",
    model3D: {
      atoms: [
        { type: "C", x: -2.42, y: -1.40, z: 0.35 },
        { type: "C", x: -3.60, y: -0.70, z: 0.62 },
        { type: "C", x: -3.60, y: 0.70, z: 0.62 },
        { type: "C", x: -2.42, y: 1.40, z: 0.35 },
        { type: "C", x: -1.24, y: 0.70, z: 0.08 },
        { type: "C", x: -1.24, y: -0.70, z: 0.08 },
        { type: "C", x: 1.24, y: -0.70, z: 0.08 },
        { type: "C", x: 2.42, y: -1.40, z: 0.35 },
        { type: "C", x: 3.60, y: -0.70, z: 0.62 },
        { type: "C", x: 3.60, y: 0.70, z: 0.62 },
        { type: "C", x: 2.42, y: 1.40, z: 0.35 },
        { type: "C", x: 1.24, y: 0.70, z: 0.08 },
        { type: "N", x: 0.0, y: 1.42, z: -0.22 },
        { type: "S", x: 0.0, y: -1.62, z: -0.28 },
        { type: "H", x: -2.42, y: -2.48, z: 0.35 },
        { type: "H", x: -4.52, y: -1.24, z: 0.84 },
        { type: "H", x: -4.52, y: 1.24, z: 0.84 },
        { type: "H", x: -2.42, y: 2.48, z: 0.35 },
        { type: "H", x: 2.42, y: -2.48, z: 0.35 },
        { type: "H", x: 4.52, y: -1.24, z: 0.84 },
        { type: "H", x: 4.52, y: 1.24, z: 0.84 },
        { type: "H", x: 2.42, y: 2.48, z: 0.35 },
        { type: "H", x: 0.0, y: 2.42, z: -0.35 }
      ],
      bonds: [
        { from: 0, to: 1, order: 2 },
        { from: 1, to: 2, order: 1 },
        { from: 2, to: 3, order: 2 },
        { from: 3, to: 4, order: 1 },
        { from: 4, to: 5, order: 2 },
        { from: 5, to: 0, order: 1 },
        { from: 6, to: 11, order: 2 },
        { from: 6, to: 7, order: 1 },
        { from: 7, to: 8, order: 2 },
        { from: 8, to: 9, order: 1 },
        { from: 9, to: 10, order: 2 },
        { from: 10, to: 11, order: 1 },
        { from: 4, to: 12, order: 1 },
        { from: 11, to: 12, order: 1 },
        { from: 12, to: 22, order: 1 },
        { from: 5, to: 13, order: 1 },
        { from: 6, to: 13, order: 1 },
        { from: 0, to: 14, order: 1 },
        { from: 1, to: 15, order: 1 },
        { from: 2, to: 16, order: 1 },
        { from: 3, to: 17, order: 1 },
        { from: 7, to: 18, order: 1 },
        { from: 8, to: 19, order: 1 },
        { from: 9, to: 20, order: 1 },
        { from: 10, to: 21, order: 1 }
      ]
    }
  },
  {
    id: "C3H5N3O6_GLYCEROL_TRINITRITE",
    formula: "C3H5(ONO)3",
    name: "グリセロール三亜硝酸エステル (Glycerol Trinitrite)",
    geometry: "三枝分岐亜硝酸エステル骨格 (17原子)",
    signature: "C(C-1,C-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|C(C-1,H-1,H-1,O-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|H(C-1)|N(O-1,O-2)|N(O-1,O-2)|N(O-1,O-2)|O(C-1,N-1)|O(C-1,N-1)|O(C-1,N-1)|O(N-2)|O(N-2)|O(N-2)",
    desc: "グリセリン骨格の3つの水酸基すべてが3価の窒素を持つ亜硝酸エステル基（-O-N=O）へ置換された化合物だ。500分子コンプリートのフィナーレを飾る、CHEMSIMの固定価数ルールに完全適合した血管拡張系エステル類縁体である。",
    model3D: {
      atoms: [
        { type: "C", x: -1.32, y: -0.25, z: 0.0 },
        { type: "C", x: 0.0, y: 0.48, z: 0.0 },
        { type: "C", x: 1.32, y: -0.25, z: 0.0 },
        { type: "O", x: -2.42, y: 0.65, z: 0.0 },
        { type: "O", x: 0.0, y: 1.88, z: 0.25 },
        { type: "O", x: 2.42, y: 0.65, z: 0.0 },
        { type: "N", x: -3.68, y: 0.05, z: 0.0 },
        { type: "N", x: 0.0, y: 2.75, z: -0.82 },
        { type: "N", x: 3.68, y: 0.05, z: 0.0 },
        { type: "O", x: -4.62, y: 0.82, z: 0.0 },
        { type: "O", x: 0.0, y: 3.92, z: -0.58 },
        { type: "O", x: 4.62, y: 0.82, z: 0.0 },
        { type: "H", x: -1.42, y: -0.88, z: 0.89 },
        { type: "H", x: -1.42, y: -0.88, z: -0.89 },
        { type: "H", x: 0.0, y: 0.25, z: -1.06 },
        { type: "H", x: 1.42, y: -0.88, z: 0.89 },
        { type: "H", x: 1.42, y: -0.88, z: -0.89 }
      ],
      bonds: [
        { from: 0, to: 1, order: 1 },
        { from: 1, to: 2, order: 1 },
        { from: 0, to: 3, order: 1 },
        { from: 1, to: 4, order: 1 },
        { from: 2, to: 5, order: 1 },
        { from: 3, to: 6, order: 1 },
        { from: 4, to: 7, order: 1 },
        { from: 5, to: 8, order: 1 },
        { from: 6, to: 9, order: 2 },
        { from: 7, to: 10, order: 2 },
        { from: 8, to: 11, order: 2 },
        { from: 0, to: 12, order: 1 },
        { from: 0, to: 13, order: 1 },
        { from: 1, to: 14, order: 1 },
        { from: 2, to: 15, order: 1 },
        { from: 2, to: 16, order: 1 }
      ]
    }
  },
];











