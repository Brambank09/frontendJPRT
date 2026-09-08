import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  Trash2,
  Newspaper,
  Image as ImageIcon,
  Users,
  Trophy,
  Save,
  Calendar,
} from "lucide-react";
import {
  news as initialNews,
  gallery as initialGallery,
  drivers as initialDrivers,
  results as initialResults,
  upcoming as initialUpcoming,
} from "../mock";

// Fallback useToast internal agar tidak error jika folder hooks belum ada
const useToast = () => {
  return {
    toast: ({ title, description }) => {
      // Notifikasi ringan pada konsol browser
      console.log(`[JPRT Admin] ${title} ${description ? `- ${description}` : ""}`);
    },
  };
};

const STORE_KEY = "jprt_admin_v1";

const loadStore = () => {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    /* noop */
  }
  return {
    news: initialNews,
    gallery: initialGallery,
    drivers: initialDrivers,
    results: initialResults,
    upcoming: initialUpcoming,
  };
};

export default function Admin() {
  const [store, setStore] = useState(loadStore);
  const [tab, setTab] = useState("news");
  const { toast } = useToast();

  useEffect(() => {
    localStorage.setItem(STORE_KEY, JSON.stringify(store));
  }, [store]);

  const remove = (key, id) =>
    setStore((s) => ({ ...s, [key]: s[key].filter((x) => x.id !== id) }));

  const add = (key, item) =>
    setStore((s) => ({
      ...s,
      [key]: [{ ...item, id: `${key[0]}${Date.now()}` }, ...s[key]],
    }));

  const tabs = [
    { id: "news", label: "NEWS", icon: Newspaper, count: store.news.length },
    { id: "gallery", label: "GALLERY", icon: ImageIcon, count: store.gallery.length },
    { id: "drivers", label: "DRIVERS", icon: Users, count: store.drivers.length },
    { id: "results", label: "RESULTS", icon: Trophy, count: store.results.length },
    { id: "upcoming", label: "UPCOMING", icon: Calendar, count: store.upcoming.length },
  ];

  return (
    <div className="min-h-screen bg-[#f5f2ec]">
      <div className="bg-black text-white border-b-[3px] border-black">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#ff5b1f] border-[3px] border-white display-font flex items-center justify-center text-black">
              J
            </div>
            <div>
              <div className="display-font text-2xl">JPRT / ADMIN</div>
              <div className="mono-font text-[11px] uppercase text-neutral-400">
                Content control panel
              </div>
            </div>
          </div>
          <Link to="/" className="brut-btn-outline !bg-white">
            <ArrowLeft className="w-4 h-4" /> BACK TO SITE
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 grid md:grid-cols-[220px_1fr] gap-6">
        <aside className="space-y-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`w-full flex items-center justify-between px-4 py-3 border-[3px] border-black display-font ${
                tab === t.id
                  ? "bg-[#ff5b1f] shadow-[6px_6px_0_0_#0a0a0a]"
                  : "bg-white"
              }`}
            >
              <span className="flex items-center gap-2">
                <t.icon className="w-4 h-4" /> {t.label}
              </span>
              <span className="mono-font text-xs bg-black text-[#ff5b1f] px-2 py-0.5">
                {t.count}
              </span>
            </button>
          ))}
          <div className="mt-6 p-3 border-[3px] border-dashed border-black mono-font text-[11px] uppercase leading-relaxed">
            Note: This admin runs on browser storage for now. Backend wiring comes next.
          </div>
        </aside>

        <section>
          {tab === "news" && (
            <NewsAdmin
              items={store.news}
              onAdd={(x) => {
                add("news", x);
                toast({ title: "News published", description: x.title });
              }}
              onRemove={(id) => remove("news", id)}
            />
          )}
          {tab === "gallery" && (
            <GalleryAdmin
              items={store.gallery}
              onAdd={(x) => {
                add("gallery", x);
                toast({ title: "Photo added" });
              }}
              onRemove={(id) => remove("gallery", id)}
            />
          )}
          {tab === "drivers" && (
            <DriversAdmin
              items={store.drivers}
              onAdd={(x) => {
                add("drivers", x);
                toast({ title: "Driver added", description: x.name });
              }}
              onRemove={(id) => remove("drivers", id)}
            />
          )}
          {tab === "results" && (
            <ResultsAdmin
              items={store.results}
              onAdd={(x) => {
                add("results", x);
                toast({ title: "Result logged" });
              }}
              onRemove={(id) => remove("results", id)}
            />
          )}
          {tab === "upcoming" && (
            <UpcomingAdmin
              items={store.upcoming}
              onAdd={(x) => {
                add("upcoming", x);
                toast({ title: "Race scheduled" });
              }}
              onRemove={(id) => remove("upcoming", id)}
            />
          )}
        </section>
      </div>
    </div>
  );
}

function SectionHeader({ title, subtitle }) {
  return (
    <div className="mb-4">
      <div className="mono-font text-[11px] uppercase text-neutral-600">
        // {subtitle}
      </div>
      <h2 className="display-font text-4xl">{title}</h2>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <div className="mono-font text-[11px] uppercase text-neutral-700 mb-1">
        {label}
      </div>
      {children}
    </label>
  );
}

const inputCls =
  "w-full px-3 py-2 border-[3px] border-black bg-white outline-none focus:bg-[#fff4ec]";

function NewsAdmin({ items, onAdd, onRemove }) {
  const [form, setForm] = useState({
    title: "",
    excerpt: "",
    body: "",
    category: "Race Report",
    image: "",
    date: new Date().toISOString().slice(0, 10),
    author: "Team Media",
  });
  const submit = (e) => {
    e.preventDefault();
    if (!form.title || !form.image) return;
    onAdd(form);
    setForm({ ...form, title: "", excerpt: "", body: "", image: "" });
  };
  return (
    <div>
      <SectionHeader
        title="MANAGE NEWS"
        subtitle="Publish race reports & announcements"
      />
      <form
        onSubmit={submit}
        className="border-[3px] border-black bg-white p-5 grid md:grid-cols-2 gap-3 mb-6"
      >
        <Field label="Title">
          <input
            className={inputCls}
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </Field>
        <Field label="Category">
          <input
            className={inputCls}
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />
        </Field>
        <Field label="Image URL">
          <input
            className={inputCls}
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            placeholder="https://..."
          />
        </Field>
        <Field label="Date">
          <input
            type="date"
            className={inputCls}
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
        </Field>
        <div className="md:col-span-2">
          <Field label="Excerpt">
            <textarea
              rows={2}
              className={inputCls}
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            />
          </Field>
        </div>
        <div className="md:col-span-2">
          <Field label="Body">
            <textarea
              rows={4}
              className={inputCls}
              value={form.body}
              onChange={(e) => setForm({ ...form, body: e.target.value })}
            />
          </Field>
        </div>
        <button className="brut-btn md:col-span-2 justify-center">
          <Plus className="w-4 h-4" /> PUBLISH ARTICLE
        </button>
      </form>
      <div className="space-y-3">
        {items.map((n) => (
          <div
            key={n.id}
            className="border-[3px] border-black bg-white flex gap-4 p-3 items-center"
          >
            <img
              src={n.image}
              alt={n.title}
              className="w-24 h-16 object-cover border-[3px] border-black"
            />
            <div className="min-w-0 flex-1">
              <div className="display-font truncate">{n.title}</div>
              <div className="mono-font text-[10px] uppercase text-neutral-600">
                {n.category} • {n.date}
              </div>
            </div>
            <button
              onClick={() => onRemove(n.id)}
              className="p-2 border-[3px] border-black bg-red-500 text-white hover:bg-black"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function GalleryAdmin({ items, onAdd, onRemove }) {
  const [form, setForm] = useState({ src: "", caption: "", event: "" });
  const submit = (e) => {
    e.preventDefault();
    if (!form.src) return;
    onAdd(form);
    setForm({ src: "", caption: "", event: "" });
  };
  return (
    <div>
      <SectionHeader title="MANAGE GALLERY" subtitle="Upload race photos" />
      <form
        onSubmit={submit}
        className="border-[3px] border-black bg-white p-5 grid md:grid-cols-3 gap-3 mb-6"
      >
        <Field label="Image URL">
          <input
            className={inputCls}
            value={form.src}
            onChange={(e) => setForm({ ...form, src: e.target.value })}
          />
        </Field>
        <Field label="Caption">
          <input
            className={inputCls}
            value={form.caption}
            onChange={(e) => setForm({ ...form, caption: e.target.value })}
          />
        </Field>
        <Field label="Event">
          <input
            className={inputCls}
            value={form.event}
            onChange={(e) => setForm({ ...form, event: e.target.value })}
          />
        </Field>
        <button className="brut-btn md:col-span-3 justify-center">
          <Plus className="w-4 h-4" /> ADD PHOTO
        </button>
      </form>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {items.map((g) => (
          <div key={g.id} className="relative border-[3px] border-black bg-white">
            <img
              src={g.src}
              alt={g.caption}
              className="w-full h-32 object-cover border-b-[3px] border-black"
            />
            <div className="p-2">
              <div className="display-font text-sm truncate">
                {g.caption || "—"}
              </div>
              <div className="mono-font text-[10px] uppercase text-neutral-600 truncate">
                {g.event}
              </div>
            </div>
            <button
              onClick={() => onRemove(g.id)}
              className="absolute top-2 right-2 p-1.5 border-[3px] border-black bg-red-500 text-white hover:bg-black"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function DriversAdmin({ items, onAdd, onRemove }) {
  const [form, setForm] = useState({
    name: "",
    nickname: "",
    number: "",
    role: "Driver",
    country: "Indonesia",
    wins: 0,
    podiums: 0,
    poles: 0,
    bio: "",
    image: "",
    joined: new Date().getFullYear(),
  });
  const submit = (e) => {
    e.preventDefault();
    if (!form.name) return;
    onAdd({
      ...form,
      wins: +form.wins,
      podiums: +form.podiums,
      poles: +form.poles,
      joined: +form.joined,
    });
    setForm({
      ...form,
      name: "",
      nickname: "",
      number: "",
      bio: "",
      image: "",
    });
  };
  return (
    <div>
      <SectionHeader
        title="MANAGE ROOSTERS"
        subtitle="Add & manage drivers"
      />
      <form
        onSubmit={submit}
        className="border-[3px] border-black bg-white p-5 grid md:grid-cols-3 gap-3 mb-6"
      >
        <Field label="Name">
          <input
            className={inputCls}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </Field>
        <Field label="Nickname">
          <input
            className={inputCls}
            value={form.nickname}
            onChange={(e) => setForm({ ...form, nickname: e.target.value })}
          />
        </Field>
        <Field label="Number">
          <input
            className={inputCls}
            value={form.number}
            onChange={(e) => setForm({ ...form, number: e.target.value })}
          />
        </Field>
        <Field label="Role">
          <input
            className={inputCls}
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          />
        </Field>
        <Field label="Country">
          <input
            className={inputCls}
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
          />
        </Field>
        <Field label="Joined">
          <input
            type="number"
            className={inputCls}
            value={form.joined}
            onChange={(e) => setForm({ ...form, joined: e.target.value })}
          />
        </Field>
        <Field label="Wins">
          <input
            type="number"
            className={inputCls}
            value={form.wins}
            onChange={(e) => setForm({ ...form, wins: e.target.value })}
          />
        </Field>
        <Field label="Podiums">
          <input
            type="number"
            className={inputCls}
            value={form.podiums}
            onChange={(e) => setForm({ ...form, podiums: e.target.value })}
          />
        </Field>
        <Field label="Poles">
          <input
            type="number"
            className={inputCls}
            value={form.poles}
            onChange={(e) => setForm({ ...form, poles: e.target.value })}
          />
        </Field>
        <div className="md:col-span-3">
          <Field label="Image URL">
            <input
              className={inputCls}
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
            />
          </Field>
        </div>
        <div className="md:col-span-3">
          <Field label="Bio">
            <textarea
              rows={3}
              className={inputCls}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
            />
          </Field>
        </div>
        <button className="brut-btn md:col-span-3 justify-center">
          <Save className="w-4 h-4" /> ADD DRIVER
        </button>
      </form>
      <div className="grid md:grid-cols-2 gap-3">
        {items.map((d) => (
          <div
            key={d.id}
            className="border-[3px] border-black bg-white flex gap-3 p-3 items-center"
          >
            <img
              src={d.image}
              alt={d.name}
              className="w-16 h-16 object-cover border-[3px] border-black"
            />
            <div className="min-w-0 flex-1">
              <div className="display-font truncate">
                #{d.number} • {d.name}
              </div>
              <div className="mono-font text-[10px] uppercase text-neutral-600 truncate">
                {d.role} • {d.nickname}
              </div>
            </div>
            <button
              onClick={() => onRemove(d.id)}
              className="p-2 border-[3px] border-black bg-red-500 text-white hover:bg-black"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ResultsAdmin({ items, onAdd, onRemove }) {
  const [form, setForm] = useState({
    date: new Date().toISOString().slice(0, 10),
    event: "",
    track: "",
    drivers: "",
    car: "",
    pos: "P1",
    laps: 0,
  });
  const submit = (e) => {
    e.preventDefault();
    if (!form.event) return;
    onAdd({
      ...form,
      drivers: form.drivers
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      laps: +form.laps,
    });
    setForm({ ...form, event: "", track: "", drivers: "", car: "" });
  };
  return (
    <div>
      <SectionHeader title="MANAGE RESULTS" subtitle="Log race finishes" />
      <form
        onSubmit={submit}
        className="border-[3px] border-black bg-white p-5 grid md:grid-cols-3 gap-3 mb-6"
      >
        <Field label="Date">
          <input
            type="date"
            className={inputCls}
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
        </Field>
        <Field label="Event">
          <input
            className={inputCls}
            value={form.event}
            onChange={(e) => setForm({ ...form, event: e.target.value })}
          />
        </Field>
        <Field label="Track">
          <input
            className={inputCls}
            value={form.track}
            onChange={(e) => setForm({ ...form, track: e.target.value })}
          />
        </Field>
        <Field label="Drivers (comma sep)">
          <input
            className={inputCls}
            value={form.drivers}
            onChange={(e) => setForm({ ...form, drivers: e.target.value })}
          />
        </Field>
        <Field label="Car">
          <input
            className={inputCls}
            value={form.car}
            onChange={(e) => setForm({ ...form, car: e.target.value })}
          />
        </Field>
        <Field label="Position">
          <input
            className={inputCls}
            value={form.pos}
            onChange={(e) => setForm({ ...form, pos: e.target.value })}
          />
        </Field>
        <Field label="Laps">
          <input
            type="number"
            className={inputCls}
            value={form.laps}
            onChange={(e) => setForm({ ...form, laps: e.target.value })}
          />
        </Field>
        <button className="brut-btn md:col-span-3 justify-center">
          <Plus className="w-4 h-4" /> LOG RESULT
        </button>
      </form>
      <div className="space-y-2">
        {items.map((r) => (
          <div
            key={r.id}
            className="border-[3px] border-black bg-white grid grid-cols-[100px_1fr_80px_50px] items-center gap-3 p-3"
          >
            <div className="mono-font text-[11px]">{r.date}</div>
            <div>
              <div className="display-font">{r.event}</div>
              <div className="mono-font text-[10px] uppercase text-neutral-600">
                {r.track}
              </div>
            </div>
            <div className="display-font">{r.pos}</div>
            <button
              onClick={() => onRemove(r.id)}
              className="p-2 border-[3px] border-black bg-red-500 text-white hover:bg-black"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function UpcomingAdmin({ items, onAdd, onRemove }) {
  const [form, setForm] = useState({
    date: new Date().toISOString().slice(0, 10),
    event: "",
    track: "",
    series: "",
    drivers: "",
  });
  const submit = (e) => {
    e.preventDefault();
    if (!form.event) return;
    onAdd({
      ...form,
      drivers: form.drivers
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    });
    setForm({ ...form, event: "", track: "", series: "", drivers: "" });
  };
  return (
    <div>
      <SectionHeader title="MANAGE UPCOMING" subtitle="Schedule future races" />
      <form
        onSubmit={submit}
        className="border-[3px] border-black bg-white p-5 grid md:grid-cols-2 gap-3 mb-6"
      >
        <Field label="Date">
          <input
            type="date"
            className={inputCls}
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
        </Field>
        <Field label="Event">
          <input
            className={inputCls}
            value={form.event}
            onChange={(e) => setForm({ ...form, event: e.target.value })}
          />
        </Field>
        <Field label="Track">
          <input
            className={inputCls}
            value={form.track}
            onChange={(e) => setForm({ ...form, track: e.target.value })}
          />
        </Field>
        <Field label="Series">
          <input
            className={inputCls}
            value={form.series}
            onChange={(e) => setForm({ ...form, series: e.target.value })}
          />
        </Field>
        <div className="md:col-span-2">
          <Field label="Drivers (comma sep)">
            <input
              className={inputCls}
              value={form.drivers}
              onChange={(e) => setForm({ ...form, drivers: e.target.value })}
            />
          </Field>
        </div>
        <button className="brut-btn md:col-span-2 justify-center">
          <Plus className="w-4 h-4" /> ADD RACE
        </button>
      </form>
      <div className="space-y-2">
        {items.map((u) => (
          <div
            key={u.id}
            className="border-[3px] border-black bg-white grid grid-cols-[100px_1fr_100px_50px] items-center gap-3 p-3"
          >
            <div className="mono-font text-[11px]">{u.date}</div>
            <div>
              <div className="display-font">{u.event}</div>
              <div className="mono-font text-[10px] uppercase text-neutral-600">
                {u.track}
              </div>
            </div>
            <div className="mono-font text-[10px] uppercase">{u.series}</div>
            <button
              onClick={() => onRemove(u.id)}
              className="p-2 border-[3px] border-black bg-red-500 text-white hover:bg-black"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}