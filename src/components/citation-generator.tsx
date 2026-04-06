"use client";

import {
  useState,
  type ChangeEvent,
  type Dispatch,
  type SetStateAction,
} from "react";
import {
  blankCitationForm,
  buildCitation,
  citationFieldGroups,
  citationKinds,
  type CitationForm,
  type CitationKind,
  type FieldSpec,
} from "@/lib/iso690";

const inputClass =
  "w-full rounded-lg border border-zinc-200 bg-white/70 px-3 py-2.5 text-sm text-zinc-900 tracking-tight outline-none transition placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100";

const renderField = (
  form: CitationForm,
  setForm: Dispatch<SetStateAction<CitationForm>>,
  field: FieldSpec,
) => {
  const value = form[field.name];

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [field.name]: e.target.value }));
  };

  return (
    <label key={field.name} className="block space-y-1.5">
      <div className="flex items-baseline gap-2">
        <span className="text-xs font-medium tracking-tight text-zinc-700">
          {field.label}
        </span>
        {field.hint && (
          <span className="text-[11px] tracking-tight text-zinc-400">
            {field.hint}
          </span>
        )}
      </div>

      {field.kind === "textarea" ? (
        <textarea
          className={`${inputClass} min-h-20 resize-y`}
          placeholder={field.placeholder}
          rows={field.rows ?? 3}
          value={value}
          onChange={handleChange}
        />
      ) : field.kind === "date" ? (
        <input
          className={inputClass}
          type="date"
          value={value}
          onChange={handleChange}
        />
      ) : (
        <input
          className={inputClass}
          type="text"
          placeholder={field.placeholder}
          value={value}
          onChange={handleChange}
        />
      )}
    </label>
  );
};

export function CitationGenerator() {
  const [form, setForm] = useState<CitationForm>(blankCitationForm("book"));
  const [citation, setCitation] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const groupedFields = citationFieldGroups[form.kind];

  const setKind = (kind: CitationKind) => {
    setForm(blankCitationForm(kind));
    setCitation(null);
    setCopied(false);
  };

  const generate = () => {
    setCitation(buildCitation(form));
    setCopied(false);
  };

  const copy = async () => {
    if (!citation) return;
    await navigator.clipboard.writeText(citation);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <h1 className="mb-1 text-xl font-semibold tracking-tight text-zinc-900">
        Generátor citací
      </h1>
      <p className="mb-8 text-sm tracking-tight text-zinc-500">
        ISO 690 — vyplň pole a vygeneruj citaci.
      </p>

      {/* Type selector */}
      <div className="mb-8 flex flex-wrap gap-1.5">
        {citationKinds.map((kind) => {
          const active = kind.value === form.kind;
          return (
            <button
              key={kind.value}
              type="button"
              onClick={() => setKind(kind.value)}
              className={[
                "cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-medium tracking-tight transition",
                active
                  ? "bg-zinc-900 text-white"
                  : "bg-zinc-100 text-zinc-500 hover:bg-zinc-200 hover:text-zinc-800",
              ].join(" ")}
            >
              {kind.label}
            </button>
          );
        })}
      </div>

      {/* Fields */}
      <div className="space-y-4">
        {groupedFields.map((group, index) => (
          <div
            key={`${form.kind}-${index}`}
            className="grid gap-4 sm:grid-cols-2"
          >
            {group.map((field) => (
              <div
                key={field.name}
                className={field.kind === "textarea" ? "sm:col-span-2" : ""}
              >
                {renderField(form, setForm, field)}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Generate */}
      <button
        type="button"
        onClick={generate}
        className="mt-8 w-full cursor-pointer rounded-lg bg-zinc-900 px-6 py-3 text-sm font-semibold tracking-tight text-white transition hover:bg-zinc-700 active:scale-[0.99]"
      >
        Vygenerovat citaci
      </button>

      {/* Result */}
      {citation !== null && (
        <button
          type="button"
          onClick={copy}
          title="Klikni pro zkopírování"
          className="mt-3 w-full cursor-pointer rounded-lg border border-zinc-200 bg-white/80 p-4 text-left transition hover:border-zinc-400"
        >
          <span className="mb-2 block text-[11px] font-medium tracking-tight text-zinc-400">
            {copied ? "✓ Zkopírováno" : "Klikni pro zkopírování"}
          </span>
          <span className="block text-sm leading-relaxed tracking-tight text-zinc-800">
            {citation}
          </span>
        </button>
      )}
    </div>
  );
}