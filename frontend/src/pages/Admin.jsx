import { useEffect, useState } from "react";
import {
  api,
  loginAdmin,
  logoutAdmin,
  checkAdminSession,
  refreshCsrf,
  fromUi,
  toUi,
  DEFAULT_SITE_SETTINGS,
} from "../api";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  Trash2,
  Newspaper,
  Image as ImageIcon,
  Users,
  Trophy,
  Calendar,
  Pencil,
  X,
  Sliders,
  UserPlus,
} from "lucide-react";
import jprtLogo from "../assets/jprt-logo.png";

const inputCls =
  "w-full min-h-[44px] px-3 py-2 border-[3px] border-black bg-white focus:bg-[#fff4ec] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#ff5b1f] focus-visible:outline-offset-0";

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const emptyStore = () => ({
  news: [],
  gallery: [],
  drivers: [],
  results: [],
  upcoming: [],
  recruitments: [],
  settings: { ...DEFAULT_SITE_SETTINGS },
});

function Field({ label, htmlFor, children }) {
  return (
    <div className="block">
      <label htmlFor={htmlFor} className="block mono-font text-[11px] uppercase text-neutral-800 mb-1">
        {label}
      </label>
      {children}
    </div>
  );
}

function SectionHeader({ title, subtitle }) {
  return (
    <div className="mb-4">
      <div className="mono-font text-[11px] uppercase text-neutral-700">// {subtitle}</div>
      <h2 className="display-font text-4xl">{title}</h2>
    </div>
  );
}

export default function Admin() {
  const [store, setStore] = useState(emptyStore);
  const [tab, setTab] = useState("news");
  const [error, setError] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const refresh = async () => {
    const keys = ["news", "gallery", "drivers", "results", "upcoming"];
    const [listValues, recruitments, settings] = await Promise.all([
      Promise.all(keys.map((k) => api(`/${k}`).then((rows) => rows.map(toUi[k])))),
      api("/recruitments"),
      api("/settings"),
    ]);
    const next = Object.fromEntries(keys.map((k, i) => [k, listValues[i]]));
    next.recruitments = Array.isArray(recruitments) ? recruitments : [];
    next.settings = { ...DEFAULT_SITE_SETTINGS, ...(settings || {}) };
    setStore(next);
  };

  useEffect(() => {
    (async () => {
      try {
        await refreshCsrf();
        const active = await checkAdminSession();
        setAuthenticated(active);
        if (active) await refresh();
      } catch (e) {
        setError(e.message);
      } finally {
        setChecking(false);
      }
    })();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoggingIn(true);
    setError("");
    try {
      await loginAdmin(username, password);
      setAuthenticated(true);
      setPassword("");
      await refresh();
    } catch (e) {
      setError(e.message);
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logoutAdmin();
      setAuthenticated(false);
      setStore(emptyStore());
    } catch (e) {
      setError(e.message);
    }
  };

  const remove = async (key, id) => {
    if (!window.confirm("Hapus data ini?")) return;
    try {
      await api(`/${key}/${id}`, { method: "DELETE" });
      await refresh();
    } catch (e) {
      setError(e.message);
    }
  };

  const save = async (key, item, id = null) => {
    setError("");
    try {
      let saved;
      if (id) {
        saved = await api(`/${key}/${id}`, { method: "PUT", body: JSON.stringify(fromUi[key](item)) });
      } else {
        saved = await api(`/${key}`, { method: "POST", body: JSON.stringify(fromUi[key](item)) });
      }
      if (item.file && ["news", "gallery", "drivers"].includes(key)) {
        const fd = new FormData();
        fd.append("file", item.file);
        await api(`/media/${key}/${saved.id}`, { method: "POST", body: fd });
      }
      if (key === "drivers") {
        if (item.carFile) {
          const fd = new FormData();
          fd.append("file", item.carFile);
          await api(`/media/driver-car/${saved.id}`, { method: "POST", body: fd });
        } else if (item.clearCarMedia && id) {
          await api(`/media/driver-car/${saved.id}`, { method: "DELETE" });
        }
      }
      await refresh();
    } catch (e) {
      setError(e.message);
      throw e;
    }
  };

  const saveSettings = async (settingsForm) => {
    setError("");
    try {
      await api("/settings", { method: "PUT", body: JSON.stringify(settingsForm) });
      await refresh();
    } catch (e) {
      setError(e.message);
      throw e;
    }
  };

  const updateRecruitment = async (id, payload) => {
    setError("");
    try {
      await api(`/recruitments/${id}`, { method: "PUT", body: JSON.stringify(payload) });
      await refresh();
    } catch (e) {
      setError(e.message);
      throw e;
    }
  };

  if (checking) {
    return <div className="min-h-screen grid place-items-center mono-font">CHECKING ADMIN SESSION...</div>;
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#f5f2ec] grid place-items-center p-6">
        <form onSubmit={handleLogin} className="w-full max-w-md border-[3px] border-black bg-white p-6 shadow-[8px_8px_0_0_#0a0a0a]">
          <img src={jprtLogo} alt="JPRT Racing Specialist" width={160} height={78} className="h-10 w-auto object-contain mb-2" />
          <h1 className="display-font text-2xl mb-1">ADMIN PANEL</h1>
          <p className="mono-font text-xs uppercase text-neutral-700 mb-6">Restricted access</p>
          {error && <div role="alert" className="mb-4 p-3 border-2 border-red-700 bg-red-100 text-red-900">{error}</div>}
          <Field label="Username" htmlFor="admin-username">
            <input id="admin-username" autoComplete="username" required className={inputCls} value={username} onChange={(e) => setUsername(e.target.value)} />
          </Field>
          <div className="h-4" />
          <Field label="Password" htmlFor="admin-password">
            <input id="admin-password" type="password" autoComplete="current-password" required className={inputCls} value={password} onChange={(e) => setPassword(e.target.value)} />
          </Field>
          <button type="submit" disabled={loggingIn} className="brut-btn w-full justify-center mt-6">
            {loggingIn ? "SIGNING IN..." : "SIGN IN"}
          </button>
          <Link to="/" className="block text-center mono-font text-xs mt-5 underline py-2">BACK TO PUBLIC SITE</Link>
        </form>
      </div>
    );
  }

  const pendingRecruitments = store.recruitments.filter((r) => r.status === "PENDING").length;
  const tabs = [
    ["news", "NEWS", Newspaper, store.news.length],
    ["gallery", "GALLERY", ImageIcon, store.gallery.length],
    ["drivers", "DRIVERS", Users, store.drivers.length],
    ["results", "RESULTS", Trophy, store.results.length],
    ["upcoming", "UPCOMING", Calendar, store.upcoming.length],
    ["recruitment", "RECRUITMENT", UserPlus, pendingRecruitments || store.recruitments.length],
    ["site", "SITE INFO", Sliders, "HERO"],
    ["home", "HOME CONTENT", ImageIcon, "SELECT"],
  ];
  const common = { onSave: save, onRemove: remove };

  return (
    <div className="min-h-screen bg-[#f5f2ec]">
      <header className="bg-black text-white border-b-[3px] border-black">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-wrap gap-3 items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <img src={jprtLogo} alt="JPRT Racing Specialist" width={140} height={68} className="h-9 w-auto object-contain brightness-0 invert" />
              <h1 className="display-font text-xl">/ ADMIN</h1>
            </div>
            <div className="mono-font text-[11px] uppercase text-neutral-300 mt-1">Content control panel</div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={handleLogout} className="brut-btn-outline !bg-white">LOG OUT</button>
            <Link to="/" className="brut-btn-outline !bg-white">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" /> BACK TO SITE
            </Link>
          </div>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 grid md:grid-cols-[240px_1fr] gap-6">
        <aside className="space-y-2">
          {tabs.map(([id, label, Icon, badge]) => (
            <button
              type="button"
              key={id}
              onClick={() => setTab(id)}
              className={`w-full min-h-[44px] flex justify-between items-center px-4 py-3 border-[3px] border-black display-font ${
                tab === id ? "bg-[#ff5b1f] shadow-[6px_6px_0_0_#0a0a0a]" : "bg-white hover:bg-[#fff4ec]"
              }`}
            >
              <span className="flex items-center gap-2"><Icon className="w-4 h-4" aria-hidden="true" />{label}</span>
              <span className="mono-font text-xs bg-black text-[#ff5b1f] px-2 py-0.5">{badge}</span>
            </button>
          ))}
        </aside>
        <section>
          {error && <div role="alert" className="mb-4 p-3 border-[3px] border-red-700 bg-red-100 text-red-900">{error}</div>}
          {tab === "news" && <NewsAdmin items={store.news} {...common} />}
          {tab === "gallery" && <GalleryAdmin items={store.gallery} {...common} />}
          {tab === "drivers" && <DriversAdmin items={store.drivers} {...common} />}
          {tab === "results" && <RaceAdmin kind="results" items={store.results} drivers={store.drivers} {...common} />}
          {tab === "upcoming" && <RaceAdmin kind="upcoming" items={store.upcoming} drivers={store.drivers} {...common} />}
          {tab === "recruitment" && (
            <RecruitmentAdmin items={store.recruitments} onUpdate={updateRecruitment} onRemove={remove} />
          )}
          {tab === "home" && <HomeContentAdmin news={store.news} gallery={store.gallery} drivers={store.drivers} settings={store.settings} onSave={saveSettings} />}
          {tab === "site" && (
            <SiteSettingsAdmin
              key={`${store.settings.liveSeason}|${store.settings.raceWins}|${store.settings.podiums}|${store.settings.driversCount}|${store.settings.championships}`}
              settings={store.settings}
              onSave={saveSettings}
            />
          )}
        </section>
      </div>
    </div>
  );
}

function ItemRow({ title, sub, image, onEdit, onDelete }) {
  return (
    <div className="border-[3px] border-black bg-white flex gap-3 p-3 items-center">
      {image && <img src={image} width={64} height={64} className="w-16 h-16 object-cover border-2 border-black shrink-0" alt="" />}
      <div className="min-w-0 flex-1">
        <div className="display-font truncate">{title}</div>
        <div className="mono-font text-[10px] uppercase text-neutral-700">{sub}</div>
      </div>
      <button
        type="button"
        onClick={onEdit}
        aria-label={`Edit ${title}`}
        className="min-h-[44px] min-w-[44px] p-2 border-[3px] border-black bg-[#ff5b1f] inline-flex items-center justify-center"
      >
        <Pencil className="w-4 h-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={onDelete}
        aria-label={`Delete ${title}`}
        className="min-h-[44px] min-w-[44px] p-2 border-[3px] border-black bg-red-600 text-white inline-flex items-center justify-center"
      >
        <Trash2 className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}


function HomeContentAdmin({ news, gallery, drivers, settings, onSave }) {
  const parseIds = (value) => String(value || "").split(",").map(v => v.trim()).filter(Boolean);
  const [selectedNews, setSelectedNews] = useState(() => settings.homeNewsConfigured ? parseIds(settings.homeNewsIds) : news.map(x => String(x.id)));
  const [selectedGallery, setSelectedGallery] = useState(() => settings.homeGalleryConfigured ? parseIds(settings.homeGalleryIds) : gallery.map(x => String(x.id)));
  const [selectedDrivers, setSelectedDrivers] = useState(() => settings.homeDriversConfigured ? parseIds(settings.homeDriverIds) : drivers.map(x => String(x.id)));
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const toggle = (setter, list, id) => setter(list.includes(String(id)) ? list.filter(v => v !== String(id)) : [...list, String(id)]);
  const selectionList = (title, items, selected, setter, label, sub, image) => (
    <div className="border-[3px] border-black bg-white p-4">
      <h3 className="display-font text-2xl mb-3">{title} <span className="mono-font text-sm">({selected.length}/{items.length})</span></h3>
      {items.length === 0 ? <p className="text-sm">Belum ada konten.</p> : <div className="space-y-2 max-h-[420px] overflow-y-auto">
        {items.map(item => <label key={item.id} className="flex items-center gap-3 border-2 border-black p-2 cursor-pointer hover:bg-[#fff4ec]">
          <input type="checkbox" className="w-5 h-5 accent-[#ff5b1f]" checked={selected.includes(String(item.id))} onChange={() => toggle(setter, selected, item.id)} />
          {image(item) && <img src={image(item)} alt="" className="w-14 h-14 object-cover border-2 border-black" />}
          <span className="min-w-0"><span className="block display-font truncate">{label(item)}</span><span className="block mono-font text-[10px] uppercase text-neutral-600">{sub(item)}</span></span>
        </label>)}
      </div>}
      <div className="flex gap-2 mt-3"><button type="button" className="brut-btn-outline !bg-white" onClick={() => setter(items.map(x => String(x.id)))}>SELECT ALL</button><button type="button" className="brut-btn-outline !bg-white" onClick={() => setter([])}>CLEAR</button></div>
    </div>
  );
  const submit = async (e) => { e.preventDefault(); setSaving(true); setSaved(false); try {
    await onSave({...settings, homeNewsIds:selectedNews.join(","), homeGalleryIds:selectedGallery.join(","), homeDriverIds:selectedDrivers.join(","), homeNewsConfigured:true, homeGalleryConfigured:true, homeDriversConfigured:true}); setSaved(true);
  } finally { setSaving(false); } };
  return <div><SectionHeader title="HOME CONTENT SELECTION" subtitle="Choose which News, Gallery and Drivers appear on the homepage" />
    <p className="mb-4 text-sm">Centang konten yang ingin ditampilkan di Home. Konten yang tidak dipilih tetap tersimpan dan tetap tampil di halaman News, Gallery, atau Drivers masing-masing.</p>
    {saved && <div role="status" className="mb-4 p-3 border-[3px] border-green-800 bg-green-100 text-green-900">Pilihan konten Home berhasil disimpan.</div>}
    <form onSubmit={submit} className="space-y-4">
      {selectionList("NEWS", news, selectedNews, setSelectedNews, x=>x.title, x=>x.category||x.date||"", x=>x.image)}
      {selectionList("GALLERY", gallery, selectedGallery, setSelectedGallery, x=>x.caption||x.event||"Untitled media", x=>x.event||x.mediaKind||"", x=>x.src)}
      {selectionList("DRIVERS", drivers, selectedDrivers, setSelectedDrivers, x=>x.name, x=>`#${x.number||"—"} • ${x.nickname||x.role||""}`, x=>x.image)}
      <button type="submit" disabled={saving} className="brut-btn w-full justify-center">{saving?"SAVING...":"SAVE HOMEPAGE SELECTION"}</button>
    </form>
  </div>;
}

function SiteSettingsAdmin({ settings, onSave }) {
  const [form, setForm] = useState(settings);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg("");
    try {
      await onSave(form);
      setSavedMsg("Site settings updated. Header, Hero, and Ticker now use the latest values.");
    } catch {
      // Error banner handled by parent
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <SectionHeader title="SITE INFO & HERO STATS" subtitle="Manage live season banner and hero statistics" />
      {savedMsg && (
        <div role="status" className="mb-4 p-3 border-[3px] border-green-800 bg-green-100 text-green-900 font-medium text-sm">
          {savedMsg}
        </div>
      )}
      <form onSubmit={submit} className="border-[3px] border-black bg-white p-5 grid md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <Field label="Live Season Label (Header, Hero & Ticker)" htmlFor="site-live-season">
            <input
              id="site-live-season"
              required
              className={inputCls}
              value={form.liveSeason || ""}
              onChange={(e) => setForm({ ...form, liveSeason: e.target.value })}
              placeholder="LIVE SEASON 2026"
            />
          </Field>
        </div>
        <Field label="Race Wins" htmlFor="site-race-wins">
          <input
            id="site-race-wins"
            required
            className={inputCls}
            value={form.raceWins || ""}
            onChange={(e) => setForm({ ...form, raceWins: e.target.value })}
          />
        </Field>
        <Field label="Podiums" htmlFor="site-podiums">
          <input
            id="site-podiums"
            required
            className={inputCls}
            value={form.podiums || ""}
            onChange={(e) => setForm({ ...form, podiums: e.target.value })}
          />
        </Field>
        <Field label="Drivers Count" htmlFor="site-drivers-count">
          <input
            id="site-drivers-count"
            required
            className={inputCls}
            value={form.driversCount || ""}
            onChange={(e) => setForm({ ...form, driversCount: e.target.value })}
          />
        </Field>
        <Field label="Championships" htmlFor="site-championships">
          <input
            id="site-championships"
            required
            className={inputCls}
            value={form.championships || ""}
            onChange={(e) => setForm({ ...form, championships: e.target.value })}
          />
        </Field>
        <div className="md:col-span-2 pt-2">
          <button type="submit" disabled={saving} className="brut-btn w-full justify-center">
            {saving ? "SAVING..." : "SAVE SITE SETTINGS"}
          </button>
        </div>
      </form>
    </div>
  );
}

const STATUS_BADGE = {
  PENDING: "bg-[#ff5b1f] text-black",
  IN_REVIEW: "bg-black text-[#ff5b1f]",
  ACCEPTED: "bg-green-100 text-green-900",
  REJECTED: "bg-red-100 text-red-900",
};

function RecruitmentAdmin({ items, onUpdate, onRemove }) {
  const [filterStatus, setFilterStatus] = useState("ALL");
  const filtered = filterStatus === "ALL" ? items : items.filter((item) => item.status === filterStatus);

  return (
    <div>
      <SectionHeader title="DRIVER RECRUITMENT" subtitle="Review and process driver applications" />
      <div className="flex flex-wrap gap-2 mb-5">
        {["ALL", "PENDING", "IN_REVIEW", "ACCEPTED", "REJECTED"].map((status) => (
          <button
            type="button"
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`min-h-[44px] px-4 py-2 border-[3px] border-black mono-font text-xs uppercase ${
              filterStatus === status ? "bg-black text-[#ff5b1f]" : "bg-white hover:bg-[#fff4ec]"
            }`}
          >
            {status} ({status === "ALL" ? items.length : items.filter((x) => x.status === status).length})
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="border-[3px] border-dashed border-black bg-white p-8 text-center display-font text-lg">
          NO APPLICATIONS IN THIS STATUS.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => (
            <RecruitmentCard
              key={`${item.id}-${item.status}-${item.adminNotes}`}
              item={item}
              onUpdate={onUpdate}
              onRemove={onRemove}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function RecruitmentCard({ item, onUpdate, onRemove }) {
  const [status, setStatus] = useState(item.status || "PENDING");
  const [notes, setNotes] = useState(item.adminNotes || "");
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState("");

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSavedNotice("");
    try {
      await onUpdate(item.id, { status, adminNotes: notes });
      setSavedNotice("Application updated.");
    } catch {
      // Error banner handled by parent
    } finally {
      setSaving(false);
    }
  };

  return (
    <article className="border-[3px] border-black bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b-[3px] border-black pb-3">
        <div>
          <div className="mono-font text-[11px] uppercase text-neutral-700">
            Submitted: {item.submittedAt || "Unknown"}
          </div>
          <h3 className="display-font text-2xl mt-0.5">{item.fullName}</h3>
          <div className="flex flex-wrap gap-4 mt-1 text-sm">
            <span>
              <strong className="mono-font text-[11px] uppercase">Discord:</strong> {item.discordUsername}
            </span>
            <span>
              <strong className="mono-font text-[11px] uppercase">Email:</strong>{" "}
              <a href={`mailto:${item.email}`} className="underline">{item.email}</a>
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`px-3 py-1 border-[3px] border-black mono-font text-xs uppercase ${STATUS_BADGE[item.status] || "bg-white text-black"}`}>
            {item.status || "PENDING"}
          </span>
          <button
            type="button"
            onClick={() => onRemove("recruitments", item.id)}
            aria-label={`Delete application from ${item.fullName}`}
            className="min-h-[44px] min-w-[44px] p-2 border-[3px] border-black bg-red-600 text-white inline-flex items-center justify-center"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mt-4">
        <div className="mono-font text-[11px] uppercase text-neutral-700 mb-1">Racing & Assetto Corsa Experience</div>
        <p className="text-sm text-neutral-900 bg-[#f5f2ec] border-[2px] border-black p-3 whitespace-pre-line">
          {item.racingExperience}
        </p>
      </div>

      <form onSubmit={handleSave} className="mt-4 grid md:grid-cols-[200px_1fr_auto] gap-3 items-end">
        <Field label="Status" htmlFor={`rec-status-${item.id}`}>
          <select
            id={`rec-status-${item.id}`}
            className={inputCls}
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="PENDING">PENDING</option>
            <option value="IN_REVIEW">IN_REVIEW</option>
            <option value="ACCEPTED">ACCEPTED</option>
            <option value="REJECTED">REJECTED</option>
          </select>
        </Field>
        <Field label="Admin Notes" htmlFor={`rec-notes-${item.id}`}>
          <input
            id={`rec-notes-${item.id}`}
            className={inputCls}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Internal review notes..."
          />
        </Field>
        <button type="submit" disabled={saving} className="brut-btn justify-center">
          {saving ? "SAVING..." : "UPDATE STATUS"}
        </button>
      </form>
      {savedNotice && <div role="status" className="mt-2 mono-font text-xs text-green-900">{savedNotice}</div>}
    </article>
  );
}

function NewsAdmin({ items, onSave, onRemove }) {
  const blank = () => ({ title: "", body: "", category: "Race Report", image: "", file: null, date: today() });
  const [form, setForm] = useState(blank);
  const [editId, setEditId] = useState(null);
  const [preview, setPreview] = useState("");
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const categories = [...new Set(["Race Report", "Partnership", "Signing", "Feature", ...items.map((x) => x.category).filter(Boolean)])];

  const start = (n) => {
    setEditId(n.id);
    setForm({ ...n, image: n.image || "", file: null });
    setPreview(n.image || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const reset = () => {
    setEditId(null);
    setForm(blank());
    setPreview("");
  };
  const submit = async (e) => {
    e.preventDefault();
    if (!form.title || (!form.image && !form.file && !editId)) return;
    try {
      await onSave("news", { ...form, excerpt: form.body.slice(0, 220) }, editId);
      reset();
    } catch { /* handled by parent */ }
  };

  return (
    <div>
      <SectionHeader title="MANAGE NEWS" subtitle="Publish and edit articles" />
      <form onSubmit={submit} className="border-[3px] border-black bg-white p-5 grid md:grid-cols-2 gap-3 mb-6">
        <Field label="Title" htmlFor="news-title">
          <input id="news-title" required className={inputCls} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        </Field>
        <Field label="Category" htmlFor="news-category-btn">
          <div className="relative">
            <button id="news-category-btn" type="button" className={`${inputCls} text-left flex justify-between items-center`} onClick={() => setCategoryOpen(!categoryOpen)}>
              <span>{form.category}</span><span aria-hidden="true">▾</span>
            </button>
            {categoryOpen && (
              <div className="absolute z-20 top-full left-0 right-0 bg-white border-[3px] border-black shadow-lg max-h-56 overflow-auto">
                {categories.map((c) => (
                  <button
                    type="button"
                    key={c}
                    onClick={() => {
                      setForm({ ...form, category: c });
                      setCategoryOpen(false);
                    }}
                    className="block w-full min-h-[44px] text-left px-3 py-2 hover:bg-[#ff5b1f]"
                  >
                    {c}
                  </button>
                ))}
                <div className="border-t-[3px] border-black p-2 flex gap-2">
                  <input aria-label="New category name" className={inputCls} placeholder="New category" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} />
                  <button
                    type="button"
                    aria-label="Add new category"
                    className="brut-btn"
                    onClick={() => {
                      if (newCategory.trim()) {
                        setForm({ ...form, category: newCategory.trim() });
                        setNewCategory("");
                        setCategoryOpen(false);
                      }
                    }}
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </Field>
        <Field label="Date" htmlFor="news-date">
          <input id="news-date" type="date" className={inputCls} value={form.date || ""} onChange={(e) => setForm({ ...form, date: e.target.value })} />
        </Field>
        <Field label="Image URL (optional)" htmlFor="news-image-url">
          <input
            id="news-image-url"
            className={inputCls}
            value={form.image || ""}
            onChange={(e) => {
              setForm({ ...form, image: e.target.value, file: null });
              setPreview(e.target.value);
            }}
          />
        </Field>
        <Field label="Upload image" htmlFor="news-upload">
          <input
            id="news-upload"
            className={inputCls}
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0] || null;
              setForm({ ...form, file, image: "" });
              setPreview(file ? URL.createObjectURL(file) : "");
            }}
          />
        </Field>
        {(preview || form.image) && (
          <div className="md:col-span-2">
            <img src={preview || form.image} className="h-32 object-contain" alt="Preview" />
          </div>
        )}
        <div className="md:col-span-2">
          <Field label="Article body" htmlFor="news-body">
            <textarea id="news-body" rows={6} className={inputCls} value={form.body || ""} onChange={(e) => setForm({ ...form, body: e.target.value })} />
          </Field>
        </div>
        <div className="md:col-span-2 flex gap-2">
          <button type="submit" className="brut-btn flex-1 justify-center">{editId ? "SAVE CHANGES" : "PUBLISH ARTICLE"}</button>
          {editId && <button type="button" onClick={reset} className="brut-btn-outline">CANCEL</button>}
        </div>
      </form>
      <div className="space-y-2">
        {items.map((n) => (
          <ItemRow key={n.id} title={n.title} sub={`${n.category} • ${n.date}`} image={n.image} onEdit={() => start(n)} onDelete={() => onRemove("news", n.id)} />
        ))}
      </div>
    </div>
  );
}

function GalleryAdmin({ items, onSave, onRemove }) {
  const blank = () => ({ src: "", caption: "", event: "", mediaKind: "IMAGE", file: null });
  const [form, setForm] = useState(blank);
  const [editId, setEditId] = useState(null);

  const start = (g) => {
    setEditId(g.id);
    setForm({ ...g, file: null });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const reset = () => {
    setEditId(null);
    setForm(blank());
  };
  const submit = async (e) => {
    e.preventDefault();
    if (!form.src && !form.file && !editId) return;
    try {
      await onSave("gallery", form, editId);
      reset();
    } catch { /* handled by parent */ }
  };

  return (
    <div>
      <SectionHeader title="MANAGE GALLERY" subtitle="Add and edit photos/videos" />
      <form onSubmit={submit} className="border-[3px] border-black bg-white p-5 grid md:grid-cols-2 gap-3 mb-6">
        <Field label="Media type" htmlFor="gallery-kind">
          <select id="gallery-kind" className={inputCls} value={form.mediaKind} onChange={(e) => setForm({ ...form, mediaKind: e.target.value, file: null })}>
            <option value="IMAGE">Image / Photo</option>
            <option value="VIDEO">Video</option>
          </select>
        </Field>
        <Field label="Caption" htmlFor="gallery-caption">
          <input id="gallery-caption" className={inputCls} value={form.caption || ""} onChange={(e) => setForm({ ...form, caption: e.target.value })} />
        </Field>
        <Field label="Event" htmlFor="gallery-event">
          <input id="gallery-event" className={inputCls} value={form.event || ""} onChange={(e) => setForm({ ...form, event: e.target.value })} />
        </Field>
        <Field label="Media URL" htmlFor="gallery-url">
          <input id="gallery-url" className={inputCls} value={form.src || ""} onChange={(e) => setForm({ ...form, src: e.target.value, file: null })} />
        </Field>
        <Field label="Upload media" htmlFor="gallery-upload">
          <input id="gallery-upload" type="file" className={inputCls} accept={form.mediaKind === "VIDEO" ? "video/*" : "image/*"} onChange={(e) => setForm({ ...form, file: e.target.files?.[0] || null, src: "" })} />
        </Field>
        <div className="md:col-span-2 flex gap-2">
          <button type="submit" className="brut-btn flex-1 justify-center">{editId ? "SAVE CHANGES" : "ADD TO GALLERY"}</button>
          {editId && <button type="button" onClick={reset} className="brut-btn-outline">CANCEL</button>}
        </div>
      </form>
      <div className="grid sm:grid-cols-2 gap-3">
        {items.map((g) => (
          <ItemRow key={g.id} title={g.caption || "Untitled media"} sub={`${g.event} • ${g.mediaKind}`} image={g.mediaKind === "IMAGE" ? g.src : ""} onEdit={() => start(g)} onDelete={() => onRemove("gallery", g.id)} />
        ))}
      </div>
    </div>
  );
}

function DriversAdmin({ items, onSave, onRemove }) {
  const blank = () => ({ name: "", nickname: "", number: "", role: "Driver", country: "Indonesia", joined: new Date().getFullYear(), wins: 0, podiums: 0, poles: 0, bio: "", image: "", file: null, carImage: "", carFile: null, clearCarMedia: false });
  const [form, setForm] = useState(blank);
  const [editId, setEditId] = useState(null);
  const [carPreview, setCarPreview] = useState("");

  const start = (d) => {
    setEditId(d.id);
    setForm({ ...d, file: null, carFile: null, clearCarMedia: false });
    setCarPreview(d.carImage || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const reset = () => {
    setEditId(null);
    setForm(blank());
    setCarPreview("");
  };
  const submit = async (e) => {
    e.preventDefault();
    if (!form.name) return;
    try {
      await onSave("drivers", form, editId);
      reset();
    } catch { /* handled by parent */ }
  };

  const fields = ["name", "nickname", "number", "role", "country", "joined", "wins", "podiums", "poles"];
  return (
    <div>
      <SectionHeader title="MANAGE DRIVERS" subtitle="Add and edit team roster" />
      <form onSubmit={submit} className="border-[3px] border-black bg-white p-5 grid md:grid-cols-3 gap-3 mb-6">
        {fields.map((k) => (
          <Field key={k} label={k} htmlFor={`driver-${k}`}>
            <input
              id={`driver-${k}`}
              required={k === "name"}
              type={["joined", "wins", "podiums", "poles"].includes(k) ? "number" : "text"}
              className={inputCls}
              value={form[k] ?? ""}
              onChange={(e) => setForm({ ...form, [k]: e.target.value })}
            />
          </Field>
        ))}
        <Field label="Image URL" htmlFor="driver-image-url">
          <input id="driver-image-url" className={inputCls} value={form.image || ""} onChange={(e) => setForm({ ...form, image: e.target.value, file: null })} />
        </Field>
        <Field label="Upload photo" htmlFor="driver-upload">
          <input id="driver-upload" type="file" accept="image/*" className={inputCls} onChange={(e) => setForm({ ...form, file: e.target.files?.[0] || null, image: "" })} />
        </Field>
        <div className="hidden md:block" aria-hidden="true" />
        <Field label="Car Cutout URL (PNG transparan, opsional)" htmlFor="driver-car-url">
          <input
            id="driver-car-url"
            className={inputCls}
            value={form.carImage || ""}
            onChange={(e) => {
              setForm({ ...form, carImage: e.target.value, carFile: null, clearCarMedia: !e.target.value });
              setCarPreview(e.target.value);
            }}
            placeholder="https://... atau upload file PNG di samping"
          />
        </Field>
        <div className="md:col-span-2">
          <Field label="Upload Car Cutout (PNG transparan)" htmlFor="driver-car-upload">
            <input
              id="driver-car-upload"
              type="file"
              accept="image/png,image/webp,image/*"
              className={inputCls}
              onChange={(e) => {
                const carFile = e.target.files?.[0] || null;
                setForm({ ...form, carFile, carImage: "", clearCarMedia: false });
                setCarPreview(carFile ? URL.createObjectURL(carFile) : "");
              }}
            />
          </Field>
          <p className="mono-font text-[10px] text-neutral-700 mt-1">
            Cukup upload PNG mobil dengan background transparan. Mobil akan otomatis tampil menembus bingkai putih poster WEAREJPRT.
          </p>
        </div>
        {(carPreview || form.carImage) && (
          <div className="md:col-span-3 flex flex-wrap items-center gap-4 border-[2px] border-black bg-[#f5f2ec] p-3">
            <img src={carPreview || form.carImage} alt="Car cutout preview" className="h-24 w-auto object-contain" />
            <button
              type="button"
              onClick={() => {
                setForm({ ...form, carImage: "", carFile: null, clearCarMedia: true });
                setCarPreview("");
              }}
              className="brut-btn-outline !bg-white"
            >
              REMOVE CAR CUTOUT
            </button>
          </div>
        )}
        <div className="md:col-span-3">
          <Field label="Bio" htmlFor="driver-bio">
            <textarea id="driver-bio" rows={3} className={inputCls} value={form.bio || ""} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
          </Field>
        </div>
        <div className="md:col-span-3 flex gap-2">
          <button type="submit" className="brut-btn flex-1 justify-center">{editId ? "SAVE CHANGES" : "ADD DRIVER"}</button>
          {editId && <button type="button" onClick={reset} className="brut-btn-outline">CANCEL</button>}
        </div>
      </form>
      <div className="grid md:grid-cols-2 gap-3">
        {items.map((d) => (
          <ItemRow key={d.id} title={`#${d.number} • ${d.name}`} sub={`${d.role} • ${d.nickname}`} image={d.image} onEdit={() => start(d)} onDelete={() => onRemove("drivers", d.id)} />
        ))}
      </div>
    </div>
  );
}

function DriverPicker({ id, drivers, value, onChange }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const selected = Array.isArray(value) ? value : [];
  const filtered = drivers.filter((d) => `${d.name} ${d.nickname} ${d.number}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="relative">
      <div className="flex gap-2">
        <input id={id} readOnly className={inputCls} value={selected.join(", ")} placeholder="Select drivers..." onClick={() => setOpen(!open)} />
        <button type="button" className="brut-btn" onClick={() => setOpen(!open)}>SELECT</button>
      </div>
      {open && (
        <div className="absolute z-30 top-full left-0 right-0 mt-1 bg-white border-[3px] border-black shadow-xl p-3">
          <div className="flex gap-2 mb-2">
            <input autoFocus aria-label="Search driver name" className={inputCls} placeholder="Search driver name..." value={query} onChange={(e) => setQuery(e.target.value)} />
            <button type="button" aria-label="Close driver picker" className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center" onClick={() => setOpen(false)}>
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
          <div className="max-h-52 overflow-auto">
            {filtered.map((d) => (
              <label key={d.id} className="flex gap-2 items-center p-2 min-h-[44px] hover:bg-[#fff0e8]">
                <input
                  type="checkbox"
                  checked={selected.includes(d.name)}
                  onChange={(e) => onChange(e.target.checked ? [...selected, d.name] : selected.filter((x) => x !== d.name))}
                />
                <span className="display-font">#{d.number} {d.name}</span>
              </label>
            ))}
            {filtered.length === 0 && <p className="p-2 text-sm">Driver tidak ditemukan.</p>}
          </div>
          <button type="button" className="brut-btn w-full justify-center mt-2" onClick={() => setOpen(false)}>DONE</button>
        </div>
      )}
    </div>
  );
}

function RaceAdmin({ kind, items, drivers, onSave, onRemove }) {
  const isResult = kind === "results";
  const blank = () => ({ date: today(), event: "", track: "", drivers: [], ...(isResult ? { car: "", pos: "P1", laps: 0 } : { series: "" }) });
  const [form, setForm] = useState(blank);
  const [editId, setEditId] = useState(null);

  const start = (x) => {
    setEditId(x.id);
    setForm({ ...x, drivers: Array.isArray(x.drivers) ? x.drivers : [] });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const reset = () => {
    setEditId(null);
    setForm(blank());
  };
  const submit = async (e) => {
    e.preventDefault();
    if (!form.event) return;
    try {
      await onSave(kind, form, editId);
      reset();
    } catch { /* handled by parent */ }
  };

  return (
    <div>
      <SectionHeader title={isResult ? "MANAGE RESULTS" : "MANAGE UPCOMING"} subtitle={isResult ? "Log and edit race finishes" : "Schedule and edit future races"} />
      <form onSubmit={submit} className="border-[3px] border-black bg-white p-5 grid md:grid-cols-2 gap-3 mb-6">
        <Field label="Date" htmlFor={`${kind}-date`}>
          <input id={`${kind}-date`} type="date" className={inputCls} value={form.date || ""} onChange={(e) => setForm({ ...form, date: e.target.value })} />
        </Field>
        <Field label="Event" htmlFor={`${kind}-event`}>
          <input id={`${kind}-event`} required className={inputCls} value={form.event} onChange={(e) => setForm({ ...form, event: e.target.value })} />
        </Field>
        <Field label="Track" htmlFor={`${kind}-track`}>
          <input id={`${kind}-track`} className={inputCls} value={form.track || ""} onChange={(e) => setForm({ ...form, track: e.target.value })} />
        </Field>
        <Field label="Drivers" htmlFor={`${kind}-drivers`}>
          <DriverPicker id={`${kind}-drivers`} drivers={drivers} value={form.drivers} onChange={(v) => setForm({ ...form, drivers: v })} />
        </Field>
        {isResult ? (
          <>
            <Field label="Car" htmlFor="results-car">
              <input id="results-car" className={inputCls} value={form.car || ""} onChange={(e) => setForm({ ...form, car: e.target.value })} />
            </Field>
            <Field label="Position" htmlFor="results-pos">
              <input id="results-pos" className={inputCls} value={form.pos || ""} onChange={(e) => setForm({ ...form, pos: e.target.value })} />
            </Field>
            <Field label="Laps" htmlFor="results-laps">
              <input id="results-laps" type="number" className={inputCls} value={form.laps ?? 0} onChange={(e) => setForm({ ...form, laps: e.target.value })} />
            </Field>
          </>
        ) : (
          <Field label="Series" htmlFor="upcoming-series">
            <input id="upcoming-series" className={inputCls} value={form.series || ""} onChange={(e) => setForm({ ...form, series: e.target.value })} />
          </Field>
        )}
        <div className="md:col-span-2 flex gap-2">
          <button type="submit" className="brut-btn flex-1 justify-center">{editId ? "SAVE CHANGES" : isResult ? "LOG RESULT" : "ADD RACE"}</button>
          {editId && <button type="button" onClick={reset} className="brut-btn-outline">CANCEL</button>}
        </div>
      </form>
      <div className="space-y-2">
        {items.map((x) => {
          const isPast = !isResult && String(x.date || "").slice(0, 10) < today();
          return (
            <div key={x.id} className="border-[3px] border-black bg-white flex flex-wrap gap-3 items-center p-3">
              <div className="mono-font text-[11px] w-24">{x.date}</div>
              <div className="flex-1 min-w-40">
                <div className="display-font">{x.event}</div>
                <div className="mono-font text-[10px] uppercase text-neutral-700">{x.track} • {(x.drivers || []).join(", ")}</div>
              </div>
              <div className="display-font">{isResult ? x.pos : x.series}</div>
              {!isResult && isPast && <span className="px-2 py-1 bg-neutral-800 text-white mono-font text-[10px] uppercase">Sudah lewat</span>}
              <button
                type="button"
                onClick={() => start(x)}
                aria-label={`Edit ${x.event}`}
                className="min-h-[44px] min-w-[44px] p-2 border-[3px] border-black bg-[#ff5b1f] inline-flex items-center justify-center"
              >
                <Pencil className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onRemove(kind, x.id)}
                aria-label={`Delete ${x.event}`}
                className="min-h-[44px] min-w-[44px] p-2 border-[3px] border-black bg-red-600 text-white inline-flex items-center justify-center"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
