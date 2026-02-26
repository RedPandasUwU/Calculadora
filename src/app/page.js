"use client";

import { useMemo, useState } from "react";

export default function Home() {
  const [activeMenu, setActiveMenu] = useState("normal");
  const [hoursA, setHoursA] = useState("12");
  const [minutesA, setMinutesA] = useState("");
  const [periodA, setPeriodA] = useState("AM");
  const [hoursB, setHoursB] = useState("12");
  const [minutesB, setMinutesB] = useState("");
  const [periodB, setPeriodB] = useState("AM");
  const [sitpHours, setSitpHours] = useState("12");
  const [sitpMinutes, setSitpMinutes] = useState("");
  const [sitpPeriod, setSitpPeriod] = useState("AM");

  const result = useMemo(() => {
    const h1 = Number(hoursA) || 12;
    const m1 = Number(minutesA) || 0;
    const h2 = Number(hoursB) || 12;
    const m2 = Number(minutesB) || 0;

    const to24h = (h12, period) => {
      if (period === "AM") {
        return h12 === 12 ? 0 : h12;
      }
      return h12 === 12 ? 12 : h12 + 12;
    };

    const minutesFromMidnightA = to24h(h1, periodA) * 60 + m1;
    const minutesFromMidnightB = to24h(h2, periodB) * 60 + m2;
    const totalMinutes = minutesFromMidnightA + minutesFromMidnightB;

    const days = Math.floor(totalMinutes / (24 * 60));
    const minuteOfDay = totalMinutes % (24 * 60);
    const hour24 = Math.floor(minuteOfDay / 60);
    const remainingMinutes = minuteOfDay % 60;

    const period = hour24 >= 12 ? "PM" : "AM";
    const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;

    return { hour12, remainingMinutes, period, days };
  }, [hoursA, minutesA, periodA, hoursB, minutesB, periodB]);

  const sitpResult = useMemo(() => {
    const h = Number(sitpHours) || 12;
    const m = Number(sitpMinutes) || 0;

    const to24h = (h12, period) => {
      if (period === "AM") {
        return h12 === 12 ? 0 : h12;
      }
      return h12 === 12 ? 12 : h12 + 12;
    };

    const totalMinutes = to24h(h, sitpPeriod) * 60 + m + 125;
    const days = Math.floor(totalMinutes / (24 * 60));
    const minuteOfDay = totalMinutes % (24 * 60);
    const hour24 = Math.floor(minuteOfDay / 60);
    const remainingMinutes = minuteOfDay % 60;
    const period = hour24 >= 12 ? "PM" : "AM";
    const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;

    return { hour12, remainingMinutes, period, days };
  }, [sitpHours, sitpMinutes, sitpPeriod]);

  const panelClass =
    "rounded-3xl border border-rose-900/60 bg-zinc-950 p-6 shadow-lg shadow-black/40 sm:p-8";
  const cardClass = "rounded-2xl border border-rose-900/50 bg-black p-4";
  const labelClass = "flex flex-col gap-1 text-sm font-semibold text-rose-300";
  const fieldClass =
    "rounded-xl border border-rose-800 bg-zinc-950 px-3 py-2 text-base text-amber-300 placeholder:text-rose-400/70 outline-none focus:border-amber-400";

  return (
    <div className="flex min-h-screen items-center justify-center bg-black px-6 py-8">
      <main className="w-full max-w-5xl">
        <header className="rounded-3xl border border-rose-900/60 bg-zinc-950 p-8 shadow-lg shadow-black/40 sm:p-12">
          <h1 className="bg-gradient-to-r from-amber-300 to-rose-400 bg-clip-text text-center text-6xl font-extrabold tracking-tight text-transparent sm:text-7xl md:text-8xl">
            Calculadora
          </h1>
        </header>

        <nav className="mt-6 rounded-3xl border border-rose-900/60 bg-zinc-950 p-2 shadow-lg shadow-black/40">
          <ul className="grid grid-cols-2 gap-2">
            <li>
              <button
                type="button"
                onClick={() => setActiveMenu("normal")}
                className={`w-full rounded-2xl px-4 py-3 text-sm font-bold transition ${
                  activeMenu === "normal"
                    ? "bg-gradient-to-r from-amber-300 to-rose-400 text-black"
                    : "border border-rose-900/60 bg-black text-amber-200"
                }`}
              >
                Sumado normal
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setActiveMenu("sitp")}
                className={`w-full rounded-2xl px-4 py-3 text-sm font-bold transition ${
                  activeMenu === "sitp"
                    ? "bg-gradient-to-r from-amber-300 to-rose-400 text-black"
                    : "border border-rose-900/60 bg-black text-amber-200"
                }`}
              >
                Calculo de SITP
              </button>
            </li>
          </ul>
        </nav>

        {activeMenu === "normal" ? (
          <section className={`mt-6 ${panelClass}`}>
            <div className="grid gap-6 md:grid-cols-2">
              <div className={cardClass}>
                <h2 className="mb-4 text-xl font-bold text-amber-300">Tiempo 1</h2>
                <div className="grid grid-cols-2 gap-3">
                  <label className={labelClass}>
                    Horas
                    <input
                      type="number"
                      min="1"
                      max="12"
                      value={hoursA}
                      onChange={(e) => setHoursA(e.target.value)}
                      className={fieldClass}
                      placeholder="12"
                    />
                  </label>
                  <label className={labelClass}>
                    Minutos
                    <input
                      type="number"
                      min="0"
                      max="59"
                      value={minutesA}
                      onChange={(e) => setMinutesA(e.target.value)}
                      className={fieldClass}
                      placeholder="0"
                    />
                  </label>
                  <label className={`${labelClass} col-span-2`}>
                    Formato
                    <select
                      value={periodA}
                      onChange={(e) => setPeriodA(e.target.value)}
                      className={fieldClass}
                    >
                      <option value="AM">AM</option>
                      <option value="PM">PM</option>
                    </select>
                  </label>
                </div>
              </div>

              <div className={cardClass}>
                <h2 className="mb-4 text-xl font-bold text-amber-300">Tiempo 2</h2>
                <div className="grid grid-cols-2 gap-3">
                  <label className={labelClass}>
                    Horas
                    <input
                      type="number"
                      min="1"
                      max="12"
                      value={hoursB}
                      onChange={(e) => setHoursB(e.target.value)}
                      className={fieldClass}
                      placeholder="12"
                    />
                  </label>
                  <label className={labelClass}>
                    Minutos
                    <input
                      type="number"
                      min="0"
                      max="59"
                      value={minutesB}
                      onChange={(e) => setMinutesB(e.target.value)}
                      className={fieldClass}
                      placeholder="0"
                    />
                  </label>
                  <label className={`${labelClass} col-span-2`}>
                    Formato
                    <select
                      value={periodB}
                      onChange={(e) => setPeriodB(e.target.value)}
                      className={fieldClass}
                    >
                      <option value="AM">AM</option>
                      <option value="PM">PM</option>
                    </select>
                  </label>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-red-500/45 bg-black p-5 shadow-[0_0_10px_rgba(239,68,68,0.2)]">
              <p className="text-sm font-semibold uppercase tracking-wide text-rose-300">
                Resultado
              </p>
              <p className="mt-2 text-3xl font-extrabold text-red-300 drop-shadow-[0_0_5px_rgba(248,113,113,0.45)] sm:text-4xl">
                {result.hour12}:{String(result.remainingMinutes).padStart(2, "0")}{" "}
                {result.period}
              </p>
              {result.days > 0 && (
                <p className="mt-2 text-sm text-rose-300">+{result.days} dia(s)</p>
              )}
            </div>
          </section>
        ) : (
          <section className={`mt-6 ${panelClass}`}>
            <h2 className="text-2xl font-extrabold text-amber-300">Calculo de SITP</h2>
            <p className="mt-3 text-rose-200">
              En este modo siempre se suman 125 minutos.
            </p>

            <div className={`mt-5 ${cardClass}`}>
              <h3 className="mb-4 text-xl font-bold text-amber-300">Hora inicial</h3>
              <div className="grid grid-cols-2 gap-3">
                <label className={labelClass}>
                  Horas
                  <input
                    type="number"
                    min="1"
                    max="12"
                    value={sitpHours}
                    onChange={(e) => setSitpHours(e.target.value)}
                    className={fieldClass}
                    placeholder="12"
                  />
                </label>
                <label className={labelClass}>
                  Minutos
                  <input
                    type="number"
                    min="0"
                    max="59"
                    value={sitpMinutes}
                    onChange={(e) => setSitpMinutes(e.target.value)}
                    className={fieldClass}
                    placeholder="0"
                  />
                </label>
                <label className={`${labelClass} col-span-2`}>
                  Formato
                  <select
                    value={sitpPeriod}
                    onChange={(e) => setSitpPeriod(e.target.value)}
                    className={fieldClass}
                  >
                    <option value="AM">AM</option>
                    <option value="PM">PM</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-red-500/45 bg-black p-5 shadow-[0_0_10px_rgba(239,68,68,0.2)]">
              <p className="text-sm font-semibold uppercase tracking-wide text-rose-300">
                Resultado (+125 min)
              </p>
              <p className="mt-2 text-3xl font-extrabold text-red-300 drop-shadow-[0_0_5px_rgba(248,113,113,0.45)] sm:text-4xl">
                {sitpResult.hour12}:
                {String(sitpResult.remainingMinutes).padStart(2, "0")}{" "}
                {sitpResult.period}
              </p>
              {sitpResult.days > 0 && (
                <p className="mt-2 text-sm text-rose-300">
                  +{sitpResult.days} dia(s)
                </p>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
