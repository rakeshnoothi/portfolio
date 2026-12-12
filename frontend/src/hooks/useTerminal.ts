import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { appendOutput, addCommand, clearOutput, setCwd } from "../store/terminalSlice";
import { useAppDispatch, useAppSelector } from "./redux";
import { parseCommand } from "../utils/commandParser";
import { directoryByRoute } from "../data/portfolio";

export function useTerminal() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { cwd, history, historyIndex, outputBuffer } = useAppSelector((state) => state.terminal);

  const execute = useCallback((raw: string, onOpenProject?: (slug: string) => void) => {
    const command = raw.trim();
    if (!command) return;
    dispatch(addCommand(command));
    const result = parseCommand(command, cwd);
    if (result.clear) {
      dispatch(clearOutput());
      return;
    }
    if (result.route) {
      const directory = directoryByRoute[result.route] ?? "~";
      dispatch(setCwd(directory));
      navigate(result.route);
    }
    if (result.output) {
      dispatch(appendOutput({ id: `${Date.now()}-${Math.random()}`, command, output: result.output, cwd }));
    }
    if (result.openProject) onOpenProject?.(result.openProject);
    if (result.download) {
      const link = document.createElement("a");
      link.href = result.download.url;
      link.download = result.download.filename;
      document.body.append(link);
      link.click();
      link.remove();
    }
  }, [cwd, dispatch, navigate]);

  const syncRoute = useCallback((pathname: string) => {
    const route = pathname.startsWith("/writings/") ? "/writings" : pathname;
    dispatch(setCwd(directoryByRoute[route] ?? "~"));
  }, [dispatch]);

  return { cwd, history, historyIndex, outputBuffer, execute, syncRoute };
}
