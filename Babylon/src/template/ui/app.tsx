import type { ComponentType, ReactNode } from "react";
import type { Layout } from "./layout";
import type { Gutters } from "./browser-surface";
export interface ReadoutProps {
  hudVisible: boolean;
  viewportPixels: { width: number; height: number };
  devicePixelRatio: number;
  openSettings: () => void;
}
interface ContentPresentation {
  title?: string;
  Readout?: ComponentType<ReadoutProps>;
  Settings?: ComponentType;
}
interface AppConfig {
  fullscreen: boolean;
  orientation: "portrait" | "landscape" | null;
  hudVisible: boolean;
}

import { useCallback, useEffect, useState } from "react";
import { loadReleaseMetadata } from
  "../../client/scripts/model/releaseVersion";
import { ContentShellProvider } from "../shared/content-shell-context";
import {
  readProjectConfig,
  writeProjectConfigPatch,
} from "../shared/project-config-storage";
import { BrowserSurface } from "./browser-surface";
import { aspectRatioPresets, defaultLayout } from "./layout";
import { Dialog } from "./dialog";
import {
  diagnosticsEvent,
  toggleDiagnosticsEvent,
  type GameDiagnostics,
} from "../diagnostics";

const fullscreenStorageKey = "github-repository-template.fullscreen";
const defaultConfig = Object.freeze({
  fullscreen: false,
  orientation: null,
  hudVisible: true,
});
const repositoryUrl =
  "https://github.com/SamuelAsherRivello/github-repository-template";

function readConfig(): AppConfig {
  try {
    const saved = readProjectConfig(localStorage);
    return {
      fullscreen:
        typeof saved?.fullscreen === "boolean"
          ? saved.fullscreen
          : localStorage.getItem(fullscreenStorageKey) === "true",
      orientation:
        saved?.orientation === "portrait" ||
        saved?.orientation === "landscape"
          ? saved.orientation
          : defaultConfig.orientation,
      hudVisible:
        typeof saved?.hudVisible === "boolean"
          ? saved.hudVisible
          : defaultConfig.hudVisible,
    };
  } catch {
    return defaultConfig;
  }
}

export function Corner({
  position,
  children,
}: {
  position: "top_left" | "top_right" | "bottom_left" | "bottom_right";
  children: ReactNode;
}) {
  return <div className={`corner corner_${position}`}>{children}</div>;
}

export function App({
  layout = defaultLayout,
  content = null,
  contentPresentation = null,
  gutters = {},
}: {
  layout?: Layout;
  content?: ReactNode;
  contentPresentation?: ContentPresentation | null;
  gutters?: Gutters;
}) {
  const [config, setConfig] = useState(readConfig);
  const { orientation: orientationOverride, hudVisible } = config;
  const setOrientationOverride = (orientation: AppConfig["orientation"]) =>
    setConfig((current) => ({ ...current, orientation }));
  const setHudVisible = (hudVisible: boolean) =>
    setConfig((current) => ({ ...current, hudVisible }));
  useEffect(() => {
    const toggle = () => setConfig(current => ({
      ...current,
      hudVisible: !current.hudVisible,
    }));
    window.addEventListener(toggleDiagnosticsEvent, toggle);
    return () => window.removeEventListener(toggleDiagnosticsEvent, toggle);
  }, []);
  const landscape =
    (orientationOverride ?? layout.orientation) === "landscape";
  const portrait = !landscape;
  const activeLayout =
    orientationOverride === null
      ? layout
      : {
          ...layout,
          orientation: orientationOverride,
          ...aspectRatioPresets[orientationOverride],
        };
  const fullscreenPreferred = config.fullscreen;
  const [viewportPixels, setViewportPixels] = useState({
    width: 0,
    height: 0,
  });
  const [windowPixels, setWindowPixels] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const [devicePixelRatio, setDevicePixelRatio] = useState(
    window.devicePixelRatio,
  );
  const [gameDiagnostics, setGameDiagnostics] = useState<GameDiagnostics>({});
  useEffect(() => {
    const onDiagnostics = (event: Event) => {
      setGameDiagnostics((event as CustomEvent<GameDiagnostics>).detail);
    };
    window.addEventListener(diagnosticsEvent, onDiagnostics);
    return () => window.removeEventListener(diagnosticsEvent, onDiagnostics);
  }, []);
  const [activeDialog, setActiveDialog] = useState<
    "config" | "stats" | "content-settings" | null
  >(null);
  const contentSettingsOpen = activeDialog === "content-settings";
  const openContentSettings = useCallback(() => {
    if (contentPresentation?.Settings) setActiveDialog("content-settings");
  }, [contentPresentation]);
  const updateViewportPixels = useCallback((rect: DOMRect) => {
    setViewportPixels((current) => {
      const next = {
        width: Math.round(rect.width),
        height: Math.round(rect.height),
      };
      return current.width === next.width && current.height === next.height
        ? current
        : next;
    });
  }, []);

  const [versionNumber, setVersionNumber] = useState("0.0.0");
  useEffect(() => {
    void loadReleaseMetadata(import.meta.env.BASE_URL).then((metadata) => {
      setVersionNumber(metadata.releaseVersion.replace(/^v/i, ""));
    });
  }, []);

  useEffect(() => {
    const updateWindowPixels = () => {
      setWindowPixels({
        width: window.innerWidth,
        height: window.innerHeight,
      });
      setDevicePixelRatio(window.devicePixelRatio);
    };
    window.addEventListener("resize", updateWindowPixels);
    return () => window.removeEventListener("resize", updateWindowPixels);
  }, []);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      )
        return;
      const key = event.key.toLowerCase();
      if (key === "f") toggleFullscreen();
      if (key === "p")
        setConfig((current) => ({
          ...current,
          orientation:
            (current.orientation ?? layout.orientation) === "portrait"
              ? "landscape"
              : "portrait",
        }));
      if (key === "h")
        setConfig((current) => ({
          ...current,
          hudVisible: !current.hudVisible,
        }));
      if (key === "t") resetLocalStorage();
      if (key === "r" && !event.repeat) {
        window.dispatchEvent(new Event("cycle-render-scale"));
      }
      if (key === "g")
        setActiveDialog((dialog) => (dialog === "config" ? null : "config"));
      if (key === "n")
        setActiveDialog((dialog) => (dialog === "stats" ? null : "stats"));
      if (key === "b" && contentPresentation?.Settings) {
        setActiveDialog((dialog) =>
          dialog === "content-settings" ? null : "content-settings",
        );
      }
      if (event.key === "Escape") setActiveDialog(null);
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  });

  useEffect(() => {
    try {
      writeProjectConfigPatch(localStorage, { ...config });
      localStorage.setItem(
        fullscreenStorageKey,
        config.fullscreen ? "true" : "false",
      );
    } catch {
      // Keep settings usable when browser storage is unavailable.
    }
  }, [config]);

  useEffect(() => {
    const syncFullscreenState = () => {
      setConfig((current) => ({
        ...current,
        fullscreen: Boolean(document.fullscreenElement),
      }));
    };

    document.addEventListener("fullscreenchange", syncFullscreenState);
    return () =>
      document.removeEventListener("fullscreenchange", syncFullscreenState);
  }, [config.fullscreen]);

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        if (document.exitFullscreen) await document.exitFullscreen();
      } else if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
        if (!document.fullscreenElement)
          setConfig((current) => ({ ...current, fullscreen: true }));
      }
    } catch {
      setConfig((current) => ({ ...current, fullscreen: false }));
    }
  };

  const resetLocalStorage = () => {
    try {
      localStorage.clear();
    } catch {
      // The React settings can still reset if browser storage is unavailable.
    }
    window.location.reload();
  };

  const resolution = gameDiagnostics.resolution;
  const renderScale = resolution?.displayResolution.width
    ? Number((
        resolution.renderResolution.width / resolution.displayResolution.width
      ).toFixed(2))
    : 1;
  const renderResolution = resolution
    ? `${resolution.renderResolution.width}x` +
      `${resolution.renderResolution.height}`
    : "measuring...";
  const Readout = contentPresentation?.Readout;
  const Settings = contentPresentation?.Settings;

  return (
    <ContentShellProvider paused={activeDialog !== null}>
      <BrowserSurface
        layout={activeLayout}
        gutters={gutters}
        onViewportResize={updateViewportPixels}
        ui={
          <>
            {contentSettingsOpen && (
              <div className="content_focus_border" aria-hidden="true" />
            )}
            {Readout && (
              <Readout
                hudVisible={hudVisible}
                viewportPixels={viewportPixels}
                devicePixelRatio={devicePixelRatio}
                openSettings={openContentSettings}
              />
            )}
            <Corner position="bottom_left">
              <section
                id="config"
                aria-label={hudVisible ? undefined : "HUD"}
                aria-labelledby={hudVisible ? "config_title" : undefined}
              >
                {hudVisible && (
                  <>
                    <button
                      id="config_title"
                      className="corner-title"
                      type="button"
                      onClick={() => setActiveDialog("config")}
                    >
                      (G) Config
                    </button>
                    <label className="corner-body corner_option">
                      <span>(F) Fullscreen</span>
                      <input
                        id="fullscreen_toggle"
                        type="checkbox"
                        checked={fullscreenPreferred}
                        onChange={toggleFullscreen}
                      />
                    </label>
                    <label className="corner-body corner_option">
                      <span>(P) Portrait</span>
                      <input
                        id="portrait_checkbox"
                        type="checkbox"
                        checked={portrait}
                        onChange={(event) =>
                          setOrientationOverride(
                            event.target.checked ? "portrait" : "landscape",
                          )
                        }
                      />
                    </label>
                  </>
                )}
                <label className="corner-body corner_option">
                  <span>(H) HUD</span>
                  <input
                    id="hud_checkbox"
                    type="checkbox"
                    checked={hudVisible}
                    onChange={(event) => setHudVisible(event.target.checked)}
                  />
                </label>
                {hudVisible && (
                  <>
                    <button
                      className="corner-body corner_option"
                      type="button"
                      onClick={resetLocalStorage}
                    >
                      (T) Reset Local Storage
                    </button>
                    <a
                      className="corner-body"
                      href={repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  </>
                )}
              </section>
            </Corner>
            {hudVisible && (
              <Corner position="bottom_right">
                <section id="stats" aria-labelledby="stats_title">
                  <button
                    id="stats_title"
                    className="corner-title"
                    type="button"
                    onClick={() => setActiveDialog("stats")}
                  >
                    (N) Stats
                  </button>
                  <button
                    className="corner-body corner_option"
                    onClick={() => {
                      window.dispatchEvent(new Event("cycle-render-scale"));
                    }}
                    type="button"
                  >
                    (R) Render Scale: {renderScale}x
                  </button>
                  <div className="corner-body">
                    RenderRez: {renderResolution}
                  </div>
                  <div className="corner-body">
                    FPS: {String(gameDiagnostics.fps ?? 0).padStart(3, "0")}
                    {gameDiagnostics.targetFPS
                      ? ` / ${gameDiagnostics.targetFPS}`
                      : ""}
                  </div>
                  <div id="version" className="corner-body">
                    v{versionNumber}
                  </div>
                  <div className="corner-body">
                    DPR: {devicePixelRatio.toFixed(2)}
                  </div>
                  <div id="aspect_ratio" className="corner-body">
                    {activeLayout.label ??
                      `${activeLayout.width}:${activeLayout.height}`}{" "}
                    Aspect
                  </div>
                  <div className="corner-body">
                    {windowPixels.width}x{windowPixels.height} Window
                  </div>
                  <div className="corner-body">
                    {viewportPixels.width}x{viewportPixels.height} Viewport
                  </div>
                </section>
              </Corner>
            )}
            {activeDialog && (
              <Dialog
                title={
                  contentSettingsOpen
                    ? (contentPresentation?.title ?? "Content settings")
                    : activeDialog === "config"
                      ? "Config"
                      : "Stats"
                }
                className={
                  contentSettingsOpen ? "content_settings_dialog" : ""
                }
                onClose={() => setActiveDialog(null)}
              >
                {contentSettingsOpen && Settings ? (
                  <Settings />
                ) : activeDialog === "config" ? (
                  <div className="dialog_options">
                    <label className="dialog_option">
                      <span>(F) Fullscreen</span>
                      <input
                        type="checkbox"
                        checked={fullscreenPreferred}
                        onChange={toggleFullscreen}
                      />
                    </label>
                    <label className="dialog_option">
                      <span>(P) Portrait</span>
                      <input
                        type="checkbox"
                        checked={portrait}
                        onChange={(event) =>
                          setOrientationOverride(
                            event.target.checked ? "portrait" : "landscape",
                          )
                        }
                      />
                    </label>
                    <label className="dialog_option">
                      <span>(H) HUD</span>
                      <input
                        type="checkbox"
                        checked={hudVisible}
                        onChange={(event) =>
                          setHudVisible(event.target.checked)
                        }
                      />
                    </label>
                    <button type="button" onClick={resetLocalStorage}>
                      (T) Reset Local Storage
                    </button>
                    <a
                      href={repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  </div>
                ) : (
                  <div className="dialog_options">
                    <button
                      type="button"
                      onClick={() => {
                        window.dispatchEvent(new Event("cycle-render-scale"));
                      }}
                    >
                      (R) Render Scale: {renderScale}x
                    </button>
                    <div>RenderRez: {renderResolution}</div>
                    <div>
                      FPS: {String(gameDiagnostics.fps ?? 0).padStart(3, "0")}
                      {gameDiagnostics.targetFPS
                        ? ` / ${gameDiagnostics.targetFPS}`
                        : ""}
                    </div>
                    {[
                      ["3", "Toggle antialiasing"],
                      ["5", "Change target FPS"],
                      ["6", "Toggle resolution grid"],
                    ].map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => window.dispatchEvent(
                          new KeyboardEvent("keydown", { key }),
                        )}
                      >
                        ({key}) {label}
                      </button>
                    ))}
                    <div>v{versionNumber}</div>
                    <div>DPR: {devicePixelRatio.toFixed(2)}</div>
                    <div>
                      {activeLayout.label ??
                        `${activeLayout.width}:${activeLayout.height}`}{" "}
                      Aspect
                    </div>
                    <div>
                      {windowPixels.width}x{windowPixels.height} Window
                    </div>
                    <div>
                      {viewportPixels.width}x{viewportPixels.height} Viewport
                    </div>
                  </div>
                )}
              </Dialog>
            )}
          </>
        }
      >
        {content}
      </BrowserSurface>
    </ContentShellProvider>
  );
}
