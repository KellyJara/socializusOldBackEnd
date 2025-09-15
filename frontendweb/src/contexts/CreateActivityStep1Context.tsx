// ActionBusContext.tsx
import React, { createContext, useCallback, useContext, useRef } from "react";

type Handler = () => void;

type ActionBus = {
  register: (id: string, fn: Handler) => void;
  unregister: (id: string) => void;
  triggerAll: () => Promise<void>;
  triggerOne: (id: string) => void;
};

const ActivityStep1Provider = createContext<ActionBus | null>(null);

export const useActionBus = () => {
  const ctx = useContext(ActivityStep1Provider);
  if (!ctx) throw new Error("useActionBus doit être utilisé dans <ActionBusProvider>");
  return ctx;
};

export const CreateActivityStep1Provider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const handlers = useRef<Map<string, Handler>>(new Map());

  const register = useCallback((id: string, fn: Handler) => {
    handlers.current.set(id, fn);
  }, []);

  const unregister = useCallback((id: string) => {
    handlers.current.delete(id);
  }, []);

  const triggerAll = useCallback(async () => {
    for (const [, fn] of handlers.current.entries()) {
      try { await fn(); } catch {/* on continue même si 1 enfant plante */}
    }
  }, []);

  const triggerOne = useCallback((id: string) => {
    const fn = handlers.current.get(id);
    if (fn) fn();
  }, []);

  return (
    <ActivityStep1Provider value={{ register, unregister, triggerAll, triggerOne }}>
      {children}
    </ActivityStep1Provider>
  );
};
