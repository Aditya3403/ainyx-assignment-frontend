import { create } from "zustand";

export type AppState = {
  /* -------- App-level -------- */
  selectedAppId: string | null;
  setSelectedAppId: (id: string | null) => void;

  /* -------- Graph -------- */
  selectedNodeId: string | null;
  selectedNode?: any;
  updateSelectedNode?: (data: any) => void;
  setSelectedNodeId: (id: string | null) => void;

  /* -------- Inspector UI -------- */
  activeInspectorTab: "config" | "runtime";
  setActiveInspectorTab: (tab: "config" | "runtime") => void;

  isMobilePanelOpen: boolean;
};

export const useAppStore = create<AppState>((set) => ({
  /* -------- Initial state -------- */
  selectedAppId: "app-1",
  selectedNodeId: null,
  selectedNode: undefined,

  activeInspectorTab: "config",
  isMobilePanelOpen: false,

  /* -------- Actions -------- */
  setSelectedAppId: (id) => set({ selectedAppId: id }),
  setSelectedNodeId: (id) => set({ selectedNodeId: id }),
  setActiveInspectorTab: (tab) => set({ activeInspectorTab: tab }),
}));
