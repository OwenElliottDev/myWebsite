import { create } from 'zustand';

interface CommandLineState {
  commands: string[];
  pureCommands: string[];
  responses: string[];
  dirBiscuitCrumbs: string[];
  username: string;
  setCommands: (commands: string[]) => void;
  setPureCommands: (pureCommands: string[]) => void;
  setResponses: (responses: string[]) => void;
  setDirBiscuitCrumbs: (dirBiscuitCrumbs: string[]) => void;
  setUsername: (username: string) => void;
}

export const useCommandLineStore = create<CommandLineState>()((set) => ({
  commands: [],
  pureCommands: [],
  responses: [],
  dirBiscuitCrumbs: [''],
  username: 'guest',
  setCommands: (commands) => set({ commands }),
  setPureCommands: (pureCommands) => set({ pureCommands }),
  setResponses: (responses) => set({ responses }),
  setDirBiscuitCrumbs: (dirBiscuitCrumbs) => set({ dirBiscuitCrumbs }),
  setUsername: (username) => set({ username }),
}));
