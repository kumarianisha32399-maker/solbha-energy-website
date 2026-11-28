import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Briefcase, FileText, Image as ImageIcon, Inbox, Info, LayoutDashboard, LogOut, Menu, Settings, Share2, UserSquare, Users, Wrench, X,
} from "lucide-react";
import { PROJECT_CATEGORIES, type Enquiry, type Project, type Service } from "@/lib/data";
import { ADMIN_KEY, uid, useStore } from "@/lib/store";
import { Logo } from "@/components/site/Logo";
import { CrudTable } from "@/components/admin/CrudTable";
import { ContentForm } from "@/components/admin/ContentForm";

const TABS = [
  { id: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
  { id: "services", label: "Manage Services", icon: Wrench },
  { id: "projects", label: "Manage Projects", icon: Briefcase },
  { id: "gallery", label: "Project Gallery", icon: ImageIcon },
  { id: "founders", label: "Manage Founders", icon: Users },
  { id: "about", label: "About Us Content", icon: UserSquare },
  { id: "enquiries", label: "Contact Enquiries", icon: Inbox },
  { id: "content", label: "Website Content", icon: FileText },
  { id: "social", label: "Social Links", icon: Share2 },
  { id: "settings", label: "Website Settings", icon: Settings },
] as const;

export const Route = createFileRoute("/admin/dashboard")({
  validateSearch: (s: Record<string, unknown>) => ({ tab: typeof s["tab"] === "string" ? s["tab"] : "overview" }),
  head: () => ({ meta: [{ title: "Admin Dashboard | SOLBHA ENERGY LLP" }, { name: "robots", content: "noindex" }] }),
  component: Dashboard,
});

type GalleryRow = { id: string; project: string; url: string };

function Dashboard() {
  const nav = useNavigate();
  const { tab } = Route.useSearch();
  const store = useStore();
  const [ok, setOk] = useState(false);
  const [side, setSide] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem(ADMIN_KEY)) setOk(true);
    else void nav({ to: "/admin/login" });
  }, [nav]);
  if (!ok) return <div className="grid min-h-screen place-items-center text-muted-foreground">Checking session…</div>;

  const logout = () => { sessionStorage.removeItem(ADMIN_KEY); void nav({ to: "/admin/login" }); };
  const current = TABS.find((t) => t.id === tab) ?? TABS[0];

  const gallery: GalleryRow[] = store.projects.flatMap((p) => p.images.map((url, i) => ({ id: `${p.id}::${i}::${url.slice(-24)}`, project: p.title, url })));
  const setGallery = (rows: GalleryRow[]) =>
    store.set("projects", store.projects.map((p) => ({ ...p, images: rows.filter((r) => r.project === p.title).map((r) => r.url) })));

  return (
    <div className="min-h-screen bg-secondary lg:grid lg:grid-cols-[260px_1fr]">
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-sidebar text-sidebar-foreground transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${side ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-20 items-center justify-between px-5"><Logo light /><button type="button" className="lg:hidden" aria-label="Close menu" onClick={() => setSide(false)}><X /></button></div>
        <nav aria-label="Admin" className="space-y-1 px-3">
          {TABS.map((t) => (
            <Link key={t.id} to="/admin/dashboard" search={{ tab: t.id }} onClick={() => setSide(false)} className={`flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm font-semibold transition ${current.id === t.id ? "bg-sidebar-primary text-sidebar-primary-foreground" : "hover:bg-sidebar-accent"}`}>
              <t.icon className="h-4 w-4" /> {t.label}
            </Link>
          ))}
        </nav>
        <button type="button" onClick={logout} className="absolute inset-x-3 bottom-5 flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm font-semibold hover:bg-sidebar-accent"><LogOut className="h-4 w-4" /> Logout</button>
      </aside>
      {side && <div className="fixed inset-0 z-40 bg-charcoal/50 lg:hidden" onClick={() => setSide(false)} />}

      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background px-5">
          <div className="flex items-center gap-3">
            <button type="button" className="lg:hidden" aria-label="Open menu" onClick={() => setSide(true)}><Menu /></button>
            <h1 className="truncate text-lg font-extrabold text-primary">{current.label}</h1>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/" className="hidden text-sm font-semibold text-muted-foreground hover:text-accent sm:block">View Website</Link>
            <button type="button" onClick={logout} className="inline-flex items-center gap-2 rounded-sm border px-3 py-2 text-sm font-semibold"><LogOut className="h-4 w-4" /> Logout</button>
          </div>
        </header>
        <div className="p-5 md:p-8">
          <div className="mb-6 flex gap-2 rounded-sm border border-accent/40 bg-accent/10 p-3 text-xs text-charcoal"><Info className="h-4 w-4 shrink-0 text-accent" /> Frontend demo: changes are saved only in this browser. Permanent storage and real image uploads require future backend integration.</div>

          {current.id === "overview" && (
            <div className="space-y-8">
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {[["Services", store.services.length, "services"], ["Projects", store.projects.length, "projects"], ["Founders", store.founders.length, "founders"], ["New Enquiries", store.enquiries.filter((e) => e.status === "New").length, "enquiries"]].map(([l, n, t]) => (
                  <Link key={l} to="/admin/dashboard" search={{ tab: String(t) }} className="rounded-sm border-l-4 border-accent bg-background p-6 shadow-sm transition hover:shadow-elegant">
                    <p className="text-sm text-muted-foreground">{l}</p><p className="mt-2 font-display text-4xl font-extrabold text-primary">{n}</p>
                  </Link>
                ))}
              </div>
              <div className="grid gap-6 xl:grid-cols-2">
                <div className="rounded-sm bg-background p-6 shadow-sm">
                  <h2 className="font-bold text-primary">Recent Enquiries</h2>
                  <ul className="mt-4 divide-y text-sm">{store.enquiries.slice(0, 5).map((e) => <li key={e.id} className="flex justify-between gap-3 py-3"><span className="truncate">{e.name} · {e.service}</span><span className="shrink-0 text-xs font-bold text-accent">{e.status}</span></li>)}</ul>
                </div>
                <div className="rounded-sm bg-background p-6 shadow-sm">
                  <h2 className="font-bold text-primary">Recent Projects</h2>
                  <ul className="mt-4 divide-y text-sm">{store.projects.slice(0, 5).map((p) => <li key={p.id} className="flex justify-between gap-3 py-3"><span className="truncate">{p.title}</span><span className="shrink-0 text-xs text-muted-foreground">{p.category}</span></li>)}</ul>
                </div>
              </div>
              <div className="rounded-sm bg-background p-6 shadow-sm">
                <h2 className="font-bold text-primary">Quick Actions</h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  {[["Add Service", "services"], ["Add Project", "projects"], ["View Enquiries", "enquiries"], ["Edit Social Links", "social"]].map(([l, t]) => (
                    <Link key={l} to="/admin/dashboard" search={{ tab: String(t) }} className="rounded-sm bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground">{l}</Link>
                  ))}
                  <button type="button" onClick={() => confirm("Reset all demo data to defaults?") && store.reset()} className="rounded-sm border px-4 py-2.5 text-sm font-bold">Reset Demo Data</button>
                </div>
              </div>
            </div>
          )}

          {current.id === "services" && (
            <CrudTable<Service> title="Services" rows={store.services} onChange={(r) => store.set("services", r)} columns={["title", "description"]}
              fields={[{ key: "title", label: "Title" }, { key: "description", label: "Description", type: "textarea" }, { key: "image", label: "Image", type: "image" }]}
              newRow={() => ({ id: uid(), title: "", description: "", image: "" })} />
          )}
          {current.id === "projects" && (
            <CrudTable<Project> title="Projects" rows={store.projects} onChange={(r) => store.set("projects", r)} columns={["title", "category", "description"]}
              filterKey="category" filterOptions={PROJECT_CATEGORIES}
              fields={[{ key: "title", label: "Title" }, { key: "category", label: "Category", type: "select", options: PROJECT_CATEGORIES }, { key: "description", label: "Description", type: "textarea" }, { key: "images", label: "Images", type: "images" }]}
              newRow={() => ({ id: uid(), title: "", category: PROJECT_CATEGORIES[0] ?? "", description: "", images: [] })} />
          )}
          {current.id === "gallery" && (
            <CrudTable<GalleryRow> title="Project Gallery" rows={gallery} onChange={setGallery} columns={["project", "url"]}
              filterKey="project" filterOptions={store.projects.map((p) => p.title)}
              fields={[{ key: "project", label: "Project", type: "select", options: store.projects.map((p) => p.title) }, { key: "url", label: "Image", type: "image" }]}
              newRow={() => ({ id: uid(), project: store.projects[0]?.title ?? "", url: "" })} />
          )}
          {current.id === "founders" && (
            <CrudTable title="Founders" rows={store.founders} onChange={(r) => store.set("founders", r)} columns={["name", "designation"]}
              fields={[{ key: "name", label: "Name" }, { key: "designation", label: "Designation" }, { key: "bio", label: "Biography", type: "textarea" }, { key: "image", label: "Photo", type: "image" }]}
              newRow={() => ({ id: uid(), name: "", designation: "", bio: "", image: "" })} />
          )}
          {current.id === "enquiries" && (
            <CrudTable<Enquiry> title="Contact Enquiries" rows={store.enquiries} onChange={(r) => store.set("enquiries", r)} canCreate={false}
              columns={["name", "email", "service", "location", "status", "date"]} filterKey="status" filterOptions={["New", "In Progress", "Closed"]}
              fields={[{ key: "name", label: "Name" }, { key: "email", label: "Email" }, { key: "phone", label: "Phone" }, { key: "service", label: "Service" }, { key: "location", label: "Location" }, { key: "message", label: "Message", type: "textarea" }, { key: "status", label: "Status", type: "select", options: ["New", "In Progress", "Closed"] }, { key: "date", label: "Date" }]}
              newRow={() => ({ id: uid(), name: "", email: "", phone: "", service: "", location: "", message: "", status: "New", date: "" })} />
          )}
          {current.id === "about" && <ContentForm title="About Us Content" keys={[{ key: "aboutIntro", label: "Company Introduction", long: true }, { key: "vision", label: "Vision", long: true }, { key: "mission", label: "Mission", long: true }]} />}
          {current.id === "content" && <ContentForm title="Website Content" keys={[{ key: "heroTitle", label: "Home Hero Heading" }, { key: "heroText", label: "Home Hero Description", long: true }]} />}
          {current.id === "social" && <ContentForm title="Social Links" keys={[{ key: "instagram", label: "Instagram URL", hint: "https://instagram.com/…" }, { key: "whatsapp", label: "WhatsApp Number (with country code)", hint: "91XXXXXXXXXX" }, { key: "phone", label: "Call Number", hint: "+91…" }, { key: "facebook", label: "Facebook URL" }, { key: "linkedin", label: "LinkedIn URL" }]} />}
          {current.id === "settings" && (
            <div className="max-w-2xl space-y-5 rounded-sm bg-background p-6 shadow-sm">
              <h2 className="text-xl font-extrabold text-primary">Website Settings</h2>
              <dl className="grid gap-4 text-sm sm:grid-cols-2">
                <div><dt className="text-muted-foreground">Business Name</dt><dd className="font-semibold">SOLBHA ENERGY LLP</dd></div>
                <div><dt className="text-muted-foreground">Locations</dt><dd className="font-semibold">Mumbai & Pune, Maharashtra</dd></div>
                <div><dt className="text-muted-foreground">Data Storage</dt><dd className="font-semibold">Browser (demo)</dd></div>
              </dl>
              <button type="button" onClick={() => confirm("Reset all demo data to defaults?") && store.reset()} className="rounded-sm bg-destructive px-5 py-2.5 text-sm font-bold text-destructive-foreground">Reset All Demo Data</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
