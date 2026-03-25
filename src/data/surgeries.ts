export interface Complication {
  name: string;
  baseRate: string; // 例: "1-3%"
  description: string;
  riskFactors: string[]; // どの既往歴で悪化するか
  elevatedDescription?: string; // 既往歴がある場合の追加説明
}

export interface Surgery {
  id: string;
  name: string;
  description: string;
  duration: string;
  hospitalStay: string;
  recovery: string;
  complications: Complication[];
  generalNotes: string[];
}

export const MEDICAL_HISTORIES = [
  { id: "diabetes", label: "糖尿病" },
  { id: "hypertension", label: "高血圧" },
  { id: "heart_disease", label: "心疾患" },
  { id: "obesity", label: "肥満（BMI 30以上）" },
  { id: "smoking", label: "喫煙習慣" },
  { id: "blood_thinner", label: "抗凝固薬の服用" },
  { id: "respiratory", label: "呼吸器疾患（喘息・COPDなど）" },
] as const;

export type MedicalHistoryId = (typeof MEDICAL_HISTORIES)[number]["id"];

export const SURGERIES: Surgery[] = [
  {
    id: "laparoscopic_cholecystectomy",
    name: "腹腔鏡下胆嚢摘出術",
    description:
      "胆石症や胆嚢炎に対して行われる手術です。お腹に小さな穴を数か所あけ、カメラと器具を使って胆嚢を摘出します。",
    duration: "約1〜2時間",
    hospitalStay: "通常1〜3日",
    recovery: "日常生活への復帰は約1〜2週間、完全回復まで約4週間",
    complications: [
      {
        name: "胆管損傷",
        baseRate: "0.3〜0.5%",
        description:
          "手術中に胆管（胆汁の通り道）を傷つけてしまうことがあります。再手術が必要になる場合があります。",
        riskFactors: [],
      },
      {
        name: "出血",
        baseRate: "1〜2%",
        description:
          "手術中や手術後に出血が起こることがあります。まれに輸血や再手術が必要になります。",
        riskFactors: ["blood_thinner"],
        elevatedDescription:
          "抗凝固薬を服用中の方は、出血のリスクが高まります。手術前に主治医と薬の中止時期を相談してください。",
      },
      {
        name: "感染",
        baseRate: "1〜3%",
        description:
          "傷口や腹腔内に感染が起こることがあります。抗生剤で治療しますが、まれにドレナージ（膿を出す処置）が必要になります。",
        riskFactors: ["diabetes", "obesity"],
        elevatedDescription:
          "糖尿病や肥満のある方は、傷の治りが遅くなり感染リスクが高まる傾向があります。血糖コントロールが重要です。",
      },
      {
        name: "全身麻酔の合併症",
        baseRate: "0.1〜0.2%",
        description:
          "全身麻酔に伴い、アレルギー反応や呼吸器合併症が起こることがまれにあります。",
        riskFactors: ["heart_disease", "respiratory", "smoking"],
        elevatedDescription:
          "心疾患や呼吸器疾患がある方、喫煙習慣のある方は麻酔のリスクが上がります。禁煙は手術の4週間以上前から始めることが推奨されます。",
      },
    ],
    generalNotes: [
      "胆嚢を摘出しても消化機能に大きな影響はありません。",
      "術後しばらくは脂っこい食事で下痢が起きやすくなることがあります。",
      "腹腔鏡手術が困難な場合、開腹手術に切り替える可能性があります（約5%）。",
    ],
  },
  {
    id: "total_knee_replacement",
    name: "人工膝関節置換術",
    description:
      "変形性膝関節症などで傷んだ膝関節を、金属やプラスチックでできた人工関節に置き換える手術です。",
    duration: "約1.5〜3時間",
    hospitalStay: "通常7〜14日",
    recovery: "杖なし歩行まで約1〜3か月、完全回復まで約6か月〜1年",
    complications: [
      {
        name: "深部静脈血栓症（DVT）・肺塞栓症",
        baseRate: "2〜5%",
        description:
          "脚の静脈に血栓（血の塊）ができることがあります。血栓が肺に飛ぶと肺塞栓症となり、命に関わる場合があります。予防のため血栓予防薬や弾性ストッキングを使用します。",
        riskFactors: ["obesity", "heart_disease"],
        elevatedDescription:
          "肥満や心疾患がある方は血栓リスクが高まります。早期の離床とリハビリが特に重要です。",
      },
      {
        name: "感染",
        baseRate: "1〜2%",
        description:
          "人工関節の周囲に感染が起こることがあります。深い感染の場合、再手術で人工関節の入れ替えが必要になることがあります。",
        riskFactors: ["diabetes", "obesity", "smoking"],
        elevatedDescription:
          "糖尿病・肥満・喫煙は感染リスクを大きく上げます。術前の血糖管理と禁煙が非常に重要です。",
      },
      {
        name: "人工関節のゆるみ・摩耗",
        baseRate: "10〜15年で約5〜10%",
        description:
          "長期的に人工関節がゆるんだり、摩耗したりすることがあります。再置換手術が必要になる場合があります。",
        riskFactors: ["obesity"],
        elevatedDescription:
          "体重が重い方は人工関節への負担が大きく、ゆるみや摩耗が早まる傾向があります。",
      },
      {
        name: "全身麻酔・脊椎麻酔の合併症",
        baseRate: "0.5〜1%",
        description:
          "麻酔に伴う合併症（血圧低下、呼吸抑制など）が起こることがあります。",
        riskFactors: ["heart_disease", "respiratory", "hypertension"],
        elevatedDescription:
          "高血圧・心疾患・呼吸器疾患がある方は、麻酔中の血圧管理や呼吸管理に特別な注意が必要です。",
      },
    ],
    generalNotes: [
      "術後のリハビリテーションが回復の鍵です。積極的に取り組むことが大切です。",
      "正座や深くしゃがむ動作は、術後避けていただく場合があります。",
      "人工関節は金属を含むため、空港の金属探知機に反応することがあります。",
    ],
  },
  {
    id: "cataract_surgery",
    name: "白内障手術",
    description:
      "濁った水晶体を超音波で砕いて取り除き、代わりに人工の眼内レンズを挿入する手術です。局所麻酔（点眼麻酔）で行います。",
    duration: "約15〜30分",
    hospitalStay: "通常は日帰り",
    recovery: "翌日から日常生活可能、安定まで約1〜2か月",
    complications: [
      {
        name: "後嚢破損",
        baseRate: "1〜3%",
        description:
          "手術中に水晶体を包む袋（嚢）が破れることがあります。追加の処置が必要になる場合がありますが、多くの場合視力への影響は軽度です。",
        riskFactors: ["diabetes"],
        elevatedDescription:
          "糖尿病の方は眼の組織がもろくなっている場合があり、嚢破損のリスクがやや高まります。",
      },
      {
        name: "眼内炎（感染）",
        baseRate: "0.05〜0.1%",
        description:
          "眼の中に細菌が入り、重い感染を起こすことがまれにあります。早期発見・治療が非常に重要です。視力低下や痛みが出た場合はすぐに受診してください。",
        riskFactors: ["diabetes"],
        elevatedDescription:
          "糖尿病の方は免疫力低下により感染リスクがやや高まります。術後の点眼を確実に行ってください。",
      },
      {
        name: "後発白内障",
        baseRate: "約20〜30%（数年以内）",
        description:
          "手術後、数か月〜数年で残った嚢が濁ることがあります。レーザー治療（YAGレーザー）で簡単に治療でき、再手術は不要です。",
        riskFactors: [],
      },
      {
        name: "網膜剥離",
        baseRate: "0.5〜1%",
        description:
          "手術後に網膜が剥がれることがまれにあります。飛蚊症の急激な増加や視野の欠けが出たら、すぐに受診してください。",
        riskFactors: [],
      },
    ],
    generalNotes: [
      "手術は局所麻酔で行い、痛みはほとんどありません。",
      "術後は目をこすらないようにしてください。",
      "術後の点眼薬は指示通りに使用してください（通常1〜2か月）。",
      "術後翌日から見え方が改善することが多いですが、安定まで時間がかかることもあります。",
    ],
  },
  {
    id: "appendectomy",
    name: "虫垂切除術（盲腸の手術）",
    description:
      "急性虫垂炎（いわゆる盲腸）に対して、炎症を起こした虫垂を切除する手術です。腹腔鏡または開腹で行います。",
    duration: "約30分〜1時間",
    hospitalStay: "通常3〜5日（腹膜炎を伴う場合は延長）",
    recovery: "日常生活への復帰は約1〜2週間、完全回復まで約4週間",
    complications: [
      {
        name: "創部感染",
        baseRate: "3〜5%",
        description:
          "手術の傷口に感染が起こることがあります。傷口の赤み、腫れ、膿が出る場合は受診してください。",
        riskFactors: ["diabetes", "obesity", "smoking"],
        elevatedDescription:
          "糖尿病・肥満・喫煙がある方は、創部感染のリスクが高まります。",
      },
      {
        name: "腹腔内膿瘍",
        baseRate: "2〜3%",
        description:
          "お腹の中に膿が溜まることがあります。ドレナージ（管を入れて膿を出す処置）が必要になることがあります。",
        riskFactors: ["diabetes"],
        elevatedDescription:
          "糖尿病の方は膿瘍形成のリスクがやや高くなります。",
      },
      {
        name: "出血",
        baseRate: "1%未満",
        description: "手術中や手術後の出血です。重篤になることはまれです。",
        riskFactors: ["blood_thinner"],
        elevatedDescription:
          "抗凝固薬を使用中の方は、出血リスクに注意が必要です。",
      },
      {
        name: "腸閉塞",
        baseRate: "1〜2%",
        description:
          "手術後に腸の癒着（くっつき）が原因で腸の流れが悪くなることがあります。お腹の張り、嘔吐、排便停止がある場合は受診してください。",
        riskFactors: [],
      },
    ],
    generalNotes: [
      "虫垂を取っても体への影響はほとんどありません。",
      "緊急手術となることが多いため、十分な術前準備ができない場合があります。",
      "虫垂が破裂（穿孔）している場合は、手術時間や入院期間が長くなります。",
    ],
  },
];
