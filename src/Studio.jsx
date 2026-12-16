import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useGameStore from "./store/useGameStore";
import units from "./data";
import topics from "./topics";
import "./studio.css";

function Coast() {
  return (
    <svg viewBox="0 0 500 260" aria-hidden="true">
      <circle cx="305" cy="123" r="102" fill="#ffca57" />
      <path
        fill="#377f9c"
        d="M120 180L150 157 192 163 251 139 346 167 451 128 500 141V260H0L120 182Z"
      />
      <path fill="#34babb" d="M0 182H500V260H140Z" />
      <path
        fill="#ffe6a8"
        d="M201 182h198l-105 8 70 5-118 6 62-9zM70 233l244-21-81 22z"
      />
      <path fill="#102e52" d="M345 210l14-35 40-21 25 12 19-47 57-20v161H97z" />
      <path
        fill="#225579"
        d="M345 210l14-35 40-21-26 31 41 9 29-75 57-20-35 47-9 49z"
      />
      <path fill="#fff9dc" d="M154 178l42-73v73zm46-51 25 51h-25z" />
      <path
        fill="#102e52"
        d="M149 181h82l-13 8h-56zm97-116q21 0 30 10 7-15 34-18-24 10-32 29zm89 36q11-3 20 2 7-10 20-10l-20 17z"
      />
    </svg>
  );
}

function Challenge({ index, record, save, next }) {
  const [title, q, h1, h2, result, why] = topics[index];
  const [hint, setHint] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [answer, setAnswer] = useState("");
  function check(e) {
    e.preventDefault();
    const ok = Number(answer) === result;
    setFeedback(ok ? "yes" : "no");
    save({ ...record, done: ok, errors: (record?.errors || 0) + Number(!ok) });
  }
  return (
    <article key={index}>
      <small>MAT-{String(index + 1).padStart(2, "0")} / PEMANASAN</small>
      <h2>{title}</h2>
      <p>{q}</p>
      {hint > 0 && <aside>{h1}</aside>}
      {hint > 1 && <aside>{h2}</aside>}
      {feedback !== "yes" && (
        <form onSubmit={check}>
          <input
            type="number"
            required
            aria-label="Jawaban"
            placeholder="Jawaban angka"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
          <button>Cek jawaban</button>
          <button
            className="light"
            type="button"
            disabled={hint === 2}
            onClick={() => setHint(hint + 1)}
          >
            Petunjuk {hint}/2
          </button>
        </form>
      )}
      <div aria-live="polite">
        {feedback === "no" && <p>Belum tepat. Coba lagi atau buka petunjuk.</p>}
        {(feedback === "yes" || (hint === 2 && feedback === "no")) && (
          <details open={feedback === "yes"}>
            <summary>{feedback === "yes" ? "Benar! " : ""}Pembahasan</summary>
            {why}
          </details>
        )}
      </div>
      {feedback === "yes" && <button onClick={next}>Lanjut →</button>}
    </article>
  );
}

export default function Studio({ math = false }) {
  const { completedUnits, xp } = useGameStore();
  const [log, setLog] = useState(() =>
    JSON.parse(localStorage.getItem("beltim-mat-v1") || "{}"),
  );
  const [index, select] = useState(() =>
    Math.max(
      0,
      topics.findIndex((_, i) => !log[i]?.done),
    ),
  );
  useEffect(() => {
    localStorage.setItem("beltim-mat-v1", JSON.stringify(log));
  }, [log]);
  const done = Object.values(log).filter((r) => r.done).length;
  return (
    <main className="belt">
      <div>
        <header>
          <Link to="/">
            ✦ &nbsp; GARUDA <b>BELTIM</b>
          </Link>
          <Link to="/profile">Profil</Link>
        </header>
        {!math ? (
          <>
            <section>
              <Coast />
              <div>
                <small>SMA GARUDA • BELITUNG TIMUR</small>
                <h1>
                  Ruang belajar<span>.</span>
                </h1>
                <p>Pilih kelasmu dan lanjutkan dari progres terakhir.</p>
              </div>
            </section>
            <h2>Kelas saya</h2>
            <div className="courses">
              {[
                [
                  "English",
                  "GrammarQuest",
                  completedUnits.length,
                  units.length,
                  "/english",
                  "Aa",
                  xp + " XP",
                ],
                [
                  "Matematika OSN",
                  "Latihan mandiri",
                  done,
                  topics.length,
                  "/osn",
                  "∑",
                  "4 bidang",
                ],
              ].map(([name, label, n, total, url, icon, meta]) => (
                <Link key={url} to={url}>
                  <i>{icon}</i>
                  <small>
                    {label} · {meta}
                  </small>
                  <h3>{name}</h3>
                  <progress value={n} max={total} />
                  <strong>
                    {n} / {total} selesai
                  </strong>
                  <b>{n ? "Lanjut" : "Mulai"} →</b>
                </Link>
              ))}
            </div>
            <footer>
              <Link to="/lessons">Daftar unit English</Link>Progres tersimpan di
              browser ini.
            </footer>
          </>
        ) : (
          <>
            <Link to="/">← Beranda</Link>
            <h2>Matematika OSN</h2>
            <p>
              {done} dari 20 pemanasan selesai · Pilih topik bertanda ↻ untuk
              mengulang jawaban yang keliru.
            </p>
            <Challenge
              key={index}
              index={index}
              record={log[index]}
              save={(r) => setLog({ ...log, [index]: r })}
              next={() => select((index + 1) % topics.length)}
            />
            <div className="gridmat">
              {topics.map(([name], i) => (
                <button
                  key={name}
                  aria-pressed={i === index}
                  onClick={() => select(i)}
                >
                  {i + 1}. {name}{" "}
                  {log[i]?.done ? "✓" : log[i]?.errors ? "↻" : ""}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
