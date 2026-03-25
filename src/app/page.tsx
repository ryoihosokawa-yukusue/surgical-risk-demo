"use client";

import { useState } from "react";
import { SURGERIES, MEDICAL_HISTORIES, MedicalHistoryId } from "@/data/surgeries";
import { generateReport } from "@/lib/generateReport";

export default function Home() {
  const [selectedSurgeryId, setSelectedSurgeryId] = useState("");
  const [age, setAge] = useState("");
  const [medicalHistories, setMedicalHistories] = useState<MedicalHistoryId[]>(
    []
  );
  const [report, setReport] = useState<string | null>(null);

  const toggleHistory = (id: MedicalHistoryId) => {
    setMedicalHistories((prev) =>
      prev.includes(id) ? prev.filter((h) => h !== id) : [...prev, id]
    );
  };

  const handleGenerate = () => {
    const surgery = SURGERIES.find((s) => s.id === selectedSurgeryId);
    if (!surgery || !age) return;

    const result = generateReport(surgery, {
      age: parseInt(age, 10),
      medicalHistories,
    });
    setReport(result);
  };

  const handleReset = () => {
    setSelectedSurgeryId("");
    setAge("");
    setMedicalHistories([]);
    setReport(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold text-gray-900">
            手術リスク説明書ジェネレーター
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            患者さま・ご家族向けのリスク説明書を作成します（デモ）
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {!report ? (
          <div className="space-y-8">
            {/* 術式選択 */}
            <section className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                1. 手術の種類を選択
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SURGERIES.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedSurgeryId(s.id)}
                    className={`text-left p-4 rounded-lg border-2 transition-colors ${
                      selectedSurgeryId === s.id
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="font-medium text-gray-900">{s.name}</div>
                    <div className="text-sm text-gray-500 mt-1">
                      {s.duration} / {s.hospitalStay}
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* 患者情報 */}
            <section className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                2. 患者さまの情報
              </h2>
              <div className="mb-6">
                <label
                  htmlFor="age"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  年齢
                </label>
                <input
                  id="age"
                  type="number"
                  min="0"
                  max="120"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="例: 65"
                  className="w-32 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">
                  既往歴・生活習慣（該当するものを選択）
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {MEDICAL_HISTORIES.map((h) => (
                    <label
                      key={h.id}
                      className="flex items-center gap-2 p-2 rounded hover:bg-gray-50 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={medicalHistories.includes(h.id)}
                        onChange={() => toggleHistory(h.id)}
                        className="h-4 w-4 text-blue-600 rounded border-gray-300"
                      />
                      <span className="text-gray-700">{h.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </section>

            {/* 生成ボタン */}
            <div className="flex justify-center">
              <button
                onClick={handleGenerate}
                disabled={!selectedSurgeryId || !age}
                className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                説明書を生成する
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex gap-3">
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                戻る
              </button>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                印刷する
              </button>
            </div>
            <div className="bg-white rounded-lg shadow p-8 print:shadow-none print:p-0">
              <MarkdownRenderer content={report} />
            </div>
          </div>
        )}
      </main>

      <footer className="max-w-4xl mx-auto px-4 py-6 text-center text-xs text-gray-400">
        これはデモアプリです。実際の医療判断には使用しないでください。
      </footer>
    </div>
  );
}

function MarkdownRenderer({ content }: { content: string }) {
  const lines = content.split("\n");

  return (
    <div className="prose prose-gray max-w-none">
      {lines.map((line, i) => {
        if (line.startsWith("# ")) {
          return (
            <h1 key={i} className="text-2xl font-bold text-gray-900 mb-4">
              {line.slice(2)}
            </h1>
          );
        }
        if (line.startsWith("## ")) {
          return (
            <h2
              key={i}
              className="text-xl font-semibold text-gray-800 mt-8 mb-3 border-b pb-2"
            >
              {line.slice(3)}
            </h2>
          );
        }
        if (line.startsWith("### ")) {
          return (
            <h3 key={i} className="text-lg font-medium text-gray-800 mt-5 mb-2">
              {line.slice(4)}
            </h3>
          );
        }
        if (line.startsWith("> ")) {
          return (
            <blockquote
              key={i}
              className="border-l-4 border-amber-400 bg-amber-50 pl-4 py-2 my-2 text-gray-800"
            >
              {renderInline(line.slice(2))}
            </blockquote>
          );
        }
        if (line.startsWith("- ")) {
          return (
            <li key={i} className="ml-4 list-disc text-gray-700 my-1">
              {renderInline(line.slice(2))}
            </li>
          );
        }
        if (line === "---") {
          return <hr key={i} className="my-6 border-gray-300" />;
        }
        if (line.trim() === "") {
          return <div key={i} className="h-2" />;
        }
        return (
          <p key={i} className="text-gray-700 leading-relaxed my-1">
            {renderInline(line)}
          </p>
        );
      })}
    </div>
  );
}

function renderInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-gray-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}
