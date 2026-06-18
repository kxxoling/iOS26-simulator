import { useRef } from "react";
import { useSystemStore } from "@/store/system";
import LockScreen from "@/system/LockScreen";
import HomeScreen from "@/system/HomeScreen";
import AppHost from "@/system/AppHost";
import ControlCenter from "@/system/ControlCenter";
import NotificationCenter from "@/system/NotificationCenter";
import Siri from "@/system/Siri";
import Spotlight from "@/system/Spotlight";

const SCREEN_W = 390;
const SCREEN_H = 844;

export default function DeviceShell() {
  const openSiri = useSystemStore((s) => s.openSiri);

  // side button long-press → Siri
  const timer = useRef<number | null>(null);
  const startSideHold = () => {
    timer.current = window.setTimeout(() => {
      openSiri();
    }, 600);
  };
  const endSideHold = () => {
    if (timer.current) window.clearTimeout(timer.current);
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center bg-neutral-950 p-4 sm:p-8">
      {/* ambient room glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[120vh] w-[120vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(94,92,230,0.18),transparent_60%)]" />
      </div>

      {/* Phone body */}
      <div
        className="relative"
        style={{ filter: "drop-shadow(0 40px 80px rgba(0,0,0,0.6))" }}
      >
        {/* Titanium frame */}
        <div
          className="relative rounded-[58px] p-[5px]"
          style={{
            background:
              "linear-gradient(145deg,#3a3a3c,#1c1c1e 30%,#48484a 60%,#1c1c1e 100%)",
          }}
        >
          <div className="rounded-[54px] bg-black p-[3px]">
            {/* Screen */}
            <div
              className="relative overflow-hidden rounded-[52px] bg-black"
              style={{ width: SCREEN_W, height: SCREEN_H, overscrollBehavior: "none", contain: "paint" }}
            >
              <ScreenContent />
            </div>
          </div>

          {/* Side buttons */}
          <button
            aria-label="音量加"
            className="absolute -left-[3px] top-[180px] h-12 w-[4px] rounded-l bg-neutral-700"
          />
          <button
            aria-label="音量减"
            className="absolute -left-[3px] top-[250px] h-12 w-[4px] rounded-l bg-neutral-700"
          />
          {/* Power / side button (right) - long press → Siri */}
          <button
            aria-label="侧边按钮 长按唤起 Siri"
            onPointerDown={startSideHold}
            onPointerUp={endSideHold}
            onPointerLeave={endSideHold}
            className="absolute -right-[3px] top-[210px] h-20 w-[4px] rounded-r bg-neutral-700"
          />
        </div>
      </div>
    </div>
  );
}

function ScreenContent() {
  const locked = useSystemStore((s) => s.locked);
  const activeApp = useSystemStore((s) => s.activeApp);

  return (
    <>
      {locked ? (
        <LockScreen />
      ) : activeApp ? (
        <AppHost />
      ) : (
        <HomeScreen />
      )}

      {/* Overlays (only when unlocked) */}
      {!locked && (
        <>
          <TopEdgeGestures />
          <Spotlight />
          <ControlCenter />
          <NotificationCenter />
        </>
      )}
      <Siri />
    </>
  );
}

function TopEdgeGestures() {
  const openControl = useSystemStore((s) => s.openControlCenter);
  const openNotif = useSystemStore((s) => s.openNotificationCenter);
  const openSpotlight = useSystemStore((s) => s.openSpotlight);
  return (
    <div className="absolute inset-x-0 top-0 z-[45] flex h-12 justify-between px-2">
      <button
        aria-label="通知中心"
        onClick={openNotif}
        className="h-12 w-24"
      />
      <button
        aria-label="搜索"
        onClick={openSpotlight}
        className="h-12 w-20"
      />
      <button
        aria-label="控制中心"
        onClick={openControl}
        className="h-12 w-24"
      />
    </div>
  );
}
