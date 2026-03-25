import { Surgery, MedicalHistoryId, MEDICAL_HISTORIES } from "@/data/surgeries";

interface PatientInfo {
  age: number;
  medicalHistories: MedicalHistoryId[];
}

function getAgeRiskNote(age: number): string | null {
  if (age >= 80) {
    return "80歳以上の高齢の方は、全身的な体力・回復力の低下により、合併症全般のリスクが高くなります。麻酔のリスクも上がるため、術前の全身評価が特に重要です。";
  }
  if (age >= 70) {
    return "70歳以上の方は、加齢に伴い合併症のリスクがやや高くなる傾向があります。術前の検査をしっかり行い、安全に手術を進めます。";
  }
  if (age < 18) {
    return "未成年の方の手術となります。成長への影響や麻酔の管理について、小児科とも連携して進めます。";
  }
  return null;
}

function getMedicalHistoryLabel(id: MedicalHistoryId): string {
  return MEDICAL_HISTORIES.find((h) => h.id === id)?.label ?? id;
}

export function generateReport(
  surgery: Surgery,
  patient: PatientInfo
): string {
  const lines: string[] = [];

  // タイトル
  lines.push(`# ${surgery.name} のリスク説明書`);
  lines.push("");
  lines.push(
    `この説明書は、${patient.age}歳の患者さま向けに作成されたものです。手術の内容とリスクについて、わかりやすくご説明いたします。`
  );
  lines.push("");

  // 手術の概要
  lines.push("## 手術の概要");
  lines.push("");
  lines.push(surgery.description);
  lines.push("");
  lines.push(`- **手術時間**: ${surgery.duration}`);
  lines.push(`- **入院期間**: ${surgery.hospitalStay}`);
  lines.push(`- **回復の目安**: ${surgery.recovery}`);
  lines.push("");

  // 年齢に関する注意
  const ageNote = getAgeRiskNote(patient.age);
  if (ageNote) {
    lines.push("## 年齢に関する注意事項");
    lines.push("");
    lines.push(ageNote);
    lines.push("");
  }

  // 既往歴サマリ
  if (patient.medicalHistories.length > 0) {
    lines.push("## お伝えいただいた既往歴・生活習慣");
    lines.push("");
    for (const id of patient.medicalHistories) {
      lines.push(`- ${getMedicalHistoryLabel(id)}`);
    }
    lines.push("");
    lines.push(
      "以下のリスク説明では、これらの既往歴に関連するリスクがある場合、個別にご説明しています。"
    );
    lines.push("");
  }

  // 合併症リスク
  lines.push("## 起こりうる合併症とそのリスク");
  lines.push("");

  for (const comp of surgery.complications) {
    const hasElevated =
      comp.riskFactors.length > 0 &&
      comp.riskFactors.some((rf) =>
        patient.medicalHistories.includes(rf as MedicalHistoryId)
      );

    const icon = hasElevated ? "⚠️" : "";
    lines.push(`### ${icon} ${comp.name}（発生率: ${comp.baseRate}）`);
    lines.push("");
    lines.push(comp.description);

    if (hasElevated && comp.elevatedDescription) {
      lines.push("");
      lines.push(`> **あなたへの注意点**: ${comp.elevatedDescription}`);
    }

    lines.push("");
  }

  // 一般的な注意事項
  lines.push("## その他の注意事項");
  lines.push("");
  for (const note of surgery.generalNotes) {
    lines.push(`- ${note}`);
  }
  lines.push("");

  // フッター
  lines.push("---");
  lines.push("");
  lines.push(
    "この説明書は一般的な情報に基づいて作成されています。個々の患者さまの状態により、リスクは異なります。ご不明な点は担当医にお尋ねください。"
  );
  lines.push("");
  lines.push(
    "**ご理解いただけましたら、同意書へのご署名をお願いいたします。**"
  );

  return lines.join("\n");
}
