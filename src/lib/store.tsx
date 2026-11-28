import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  CONTENT, ENQUIRIES, FOUNDERS, PROJECTS, SERVICES,
  type Enquiry, type Founder, type Project, type Service, type SiteContent,
} from "./data";

type State = {
  services: Service[];
  projects: Project[];
  founders: Founder[];
  enquiries: Enquiry[];
  content: SiteContent;
};
type Ctx = State & { set: <K extends keyof State>(k: K, v: State[K]) => void; reset: () => void };

const initial: State = { services: SERVICES, projects: PROJECTS, founders: FOUNDERS, enquiries: ENQUIRIES, content: CONTENT };
const KEY = "solbha-demo-v1";
const StoreCtx = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(initial);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState({ ...initial, ...(JSON.parse(raw) as Partial<State>) });
    } catch {
      /* ignore */
    }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify(state));
  }, [state, loaded]);
  const value: Ctx = {
    ...state,
    set: (k, v) => setState((s) => ({ ...s, [k]: v })),
    reset: () => setState(initial),
  };
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const c = useContext(StoreCtx);
  if (!c) throw new Error("useStore outside provider");
  return c;
}

export const uid = () => Math.random().toString(36).slice(2, 10);

export const ADMIN_KEY = "solbha-admin-session";
