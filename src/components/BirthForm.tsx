"use client";

import { useState } from "react";
import {
  type BirthDetails, type BirthErrors, type ChartStyle, type Language,
  emptyBirth, validateBirth, cleanBirth,
} from "@/lib/birth";

const CHART_STYLES: { value: ChartStyle; label: string }[] = [
  { value: "north", label: "North Indian" },
  { value: "south", label: "South Indian" },
];

const LANGUAGES: { value: Language; label: string }[] = [
  { value: "en", label: "English" },
  { value: "hi", label: "हिन्दी" },
  { value: "pa", label: "ਪੰਜਾਬੀ" },
];

const label = "text-sm font-medium";
const field =
  "h-12 w-full min-w-0 rounded-[10px] border border-field bg-white px-3.5 text-base " +
  "aria-[invalid=true]:border-2 aria-[invalid=true]:border-danger";
const chipOn = "h-11 rounded-[10px] border-2 border-brand bg-brand-tint font-medium text-brand";
const chipOff = "h-11 rounded-[10px] border border-field bg-white";

function ErrorText({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return <p id={id} className="text-sm text-danger">{message}</p>;
}

export default function BirthForm() {
    const [form, setForm] = useState<BirthDetails>(emptyBirth);
    const [errors, setErrors] = useState<BirthErrors>({});
    const [submitted, setSubmitted] = useState<BirthDetails | null>(null);

     function update<K extends keyof BirthDetails>(key: K, value: BirthDetails[K]) {
        setForm((prev) => ({ ...prev, [key]: value }));
        if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const found = validateBirth(form);
        setErrors(found);
        if (Object.keys(found).length === 0) {
            setSubmitted(cleanBirth(form));
        }
    }

    function errorProps(key: keyof BirthDetails) {
        return {
            "aria-invalid": Boolean(errors[key]),
            "aria-describedby": errors[key] ? `${key}-error` : undefined,
        };
    }

    if (submitted) {
        const time = submitted.approximate
        ? `${submitted.timeFrom} to ${submitted.timeTo}`
        : submitted.timeFrom;
        return (
        <div className="m-6 rounded-2xl border border-line bg-white p-6">
            <h2 className="font-serif text-xl font-bold text-brand">Your details</h2>
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
            <dt className="text-muted">Name</dt><dd>{submitted.name}</dd>
            <dt className="text-muted">Born</dt><dd>{submitted.date}, {time}</dd>
            <dt className="text-muted">Place</dt><dd>{submitted.place}</dd>
            <dt className="text-muted">Chart</dt><dd>{submitted.chartStyle === "north" ? "North Indian" : "South Indian"}</dd>
            <dt className="text-muted">Language</dt><dd>{LANGUAGES.find((l) => l.value === submitted.language)?.label}</dd>
            <dt className="text-muted">Religion</dt><dd className="capitalize">{submitted.religion || "Prefer not to say"}</dd>
            </dl>
            <button type="button" onClick={() => setSubmitted(null)}
            className="mt-5 h-11 rounded-xl border border-brand px-5 font-medium text-brand">
            Edit details
            </button>
        </div>
        );
    }

     return (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-[18px] p-6">
            <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className={label}>Full name</label>
                <input id="name" type="text" placeholder="e.g. Dilpreet Singh" className={field} autoComplete="name"
                value={form.name} onChange={(e) => update("name", e.target.value)} {...errorProps("name")} />
                <ErrorText id="name-error" message={errors.name} />
            </div>

            <div className="flex flex-col gap-1.5">
                <label htmlFor="date" className={label}>Date of birth</label>
                <input id="date" type="date" className={field}
                value={form.date} onChange={(e) => update("date", e.target.value)} {...errorProps("date")} />
                <ErrorText id="date-error" message={errors.date} />
            </div>

            <div className="flex flex-col gap-1.5">
                <label htmlFor="time" className={label}>Time of birth</label>
                <div className="flex items-center gap-2.5">
                <input id="time" type="time" className={field}
                    value={form.timeFrom} onChange={(e) => update("timeFrom", e.target.value)} {...errorProps("timeFrom")} />
                {form.approximate && (
                    <>
                    <span className="text-sm text-muted">to</span>
                    <input type="time" aria-label="Latest possible time of birth" className={field}
                        value={form.timeTo} onChange={(e) => update("timeTo", e.target.value)} {...errorProps("timeTo")} />
                    </>
                )}
                </div>
                <ErrorText id="timeFrom-error" message={errors.timeFrom} />
                <ErrorText id="timeTo-error" message={errors.timeTo} />
                <label className="flex items-center gap-2 text-sm text-muted">
                <input type="checkbox" className="size-[18px] accent-brand"
                    checked={form.approximate} onChange={(e) => update("approximate", e.target.checked)} />
                I only know an approximate time
                </label>
            </div>

            <div className="flex flex-col gap-1.5">
                <label htmlFor="place" className={label}>Place of birth</label>
                <input id="place" type="text" placeholder="e.g. Ludhiana, Punjab, India" className={field}
                value={form.place} onChange={(e) => update("place", e.target.value)} {...errorProps("place")} />
                <ErrorText id="place-error" message={errors.place} />
            </div>

            <div className="flex flex-col gap-2">
                <p id="chart-style" className={label}>Chart style</p>
                <div role="group" aria-labelledby="chart-style" className="grid grid-cols-2 gap-2">
                {CHART_STYLES.map((c) => (
                    <button key={c.value} type="button"
                    aria-pressed={form.chartStyle === c.value}
                    className={form.chartStyle === c.value ? chipOn : chipOff}
                    onClick={() => update("chartStyle", c.value)}>
                    {c.label}
                    </button>
                ))}
                </div>
            </div>

            <div className="flex flex-col gap-2">
                <p id="reading-lang" className={label}>Reading language</p>
                <div role="group" aria-labelledby="reading-lang" className="grid grid-cols-3 gap-2">
                {LANGUAGES.map((l) => (
                    <button key={l.value} type="button"
                    aria-pressed={form.language === l.value}
                    className={form.language === l.value ? chipOn : chipOff}
                    onClick={() => update("language", l.value)}>
                    {l.label}
                    </button>
                ))}
                </div>
            </div>

            <div className="flex flex-col gap-1.5">
                <label htmlFor="religion" className={label}>
                Religion <span className="font-normal text-muted">(optional)</span>
                </label>
                <select id="religion" className={field}
                value={form.religion} onChange={(e) => update("religion", e.target.value)}>
                <option value="">Prefer not to say</option>
                <option value="hindu">Hindu</option>
                <option value="sikh">Sikh</option>
                <option value="muslim">Muslim</option>
                <option value="christian">Christian</option>
                <option value="jain">Jain</option>
                <option value="buddhist">Buddhist</option>
                <option value="other">Other</option>
                </select>
                <p className="text-[13px] leading-snug text-muted">
                Used only to suggest remedies from your tradition. You can change it anytime.
                </p>
            </div>

            <button type="submit" className="mt-1.5 h-13 rounded-xl bg-gold text-[17px] font-bold text-brand-ink">
                Generate my kundli
            </button>
            <p className="text-center text-[13px] leading-normal text-muted">
                If your birth time falls near a sign boundary, we will show you both possibilities.
            </p>
        </form>
    );
}