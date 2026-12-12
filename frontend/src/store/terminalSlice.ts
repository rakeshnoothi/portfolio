import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type ContactPayload = { name: string; email: string; message: string };
export type TerminalLine = { id: string; command: string; output: string; cwd: string };

export const submitContact = createAsyncThunk(
  "terminal/submitContact",
  async (payload: ContactPayload) => {
    await new Promise((resolve) => window.setTimeout(resolve, 650));
    return { status: 200, message: `Thanks, ${payload.name}. Your message is queued.` };
  },
);

type TerminalState = {
  history: string[];
  historyIndex: number;
  cwd: string;
  interactive: boolean;
  outputBuffer: TerminalLine[];
  contactStatus: "idle" | "sending" | "success" | "error";
  contactResponse: string;
};

const initialState: TerminalState = {
  history: [],
  historyIndex: 0,
  cwd: "~",
  interactive: false,
  outputBuffer: [],
  contactStatus: "idle",
  contactResponse: "",
};

const terminalSlice = createSlice({
  name: "terminal",
  initialState,
  reducers: {
    addCommand(state, action: PayloadAction<string>) {
      state.history.push(action.payload);
      // Cap history to prevent unbounded memory growth during long sessions.
      if (state.history.length > 200) {
        state.history.splice(0, state.history.length - 200);
      }
      state.historyIndex = state.history.length;
    },
    setHistoryIndex(state, action: PayloadAction<number>) {
      state.historyIndex = Math.max(0, Math.min(action.payload, state.history.length));
    },
    setCwd(state, action: PayloadAction<string>) {
      state.cwd = action.payload;
    },
    setInteractive(state, action: PayloadAction<boolean>) {
      state.interactive = action.payload;
    },
    appendOutput(state, action: PayloadAction<TerminalLine>) {
      state.outputBuffer.push(action.payload);
      if (state.outputBuffer.length > 50) state.outputBuffer.shift();
    },
    clearOutput(state) {
      state.outputBuffer = [];
    },
    resetContact(state) {
      state.contactStatus = "idle";
      state.contactResponse = "";
    },
  },
  extraReducers(builder) {
    builder
      .addCase(submitContact.pending, (state) => {
        state.contactStatus = "sending";
        state.contactResponse = "";
      })
      .addCase(submitContact.fulfilled, (state, action) => {
        state.contactStatus = "success";
        state.contactResponse = `${action.payload.status} OK — ${action.payload.message}`;
      })
      .addCase(submitContact.rejected, (state) => {
        state.contactStatus = "error";
        state.contactResponse = "Message could not be sent. Please try again.";
      });
  },
});

export const {
  addCommand,
  setHistoryIndex,
  setCwd,
  setInteractive,
  appendOutput,
  clearOutput,
  resetContact,
} = terminalSlice.actions;
export default terminalSlice.reducer;
