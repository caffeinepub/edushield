import { Bell, Check, Moon, Save, Shield, Sun } from "lucide-react";
import { useState } from "react";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

function ToggleSwitch({
  on,
  onToggle,
  label,
  ocid,
}: { on: boolean; onToggle: () => void; label: string; ocid: string }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-800">
      <span className="text-gray-300 text-sm">{label}</span>
      <button
        type="button"
        data-ocid={ocid}
        onClick={onToggle}
        className={`w-11 h-6 rounded-full transition-all relative ${
          on ? "bg-indigo-600" : "bg-gray-700"
        }`}
      >
        <div
          className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${
            on ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

export default function Settings() {
  const { identity } = useInternetIdentity();
  const { actor } = useActor();
  const [dark, setDark] = useState(true);
  const [name, setName] = useState("Admin User");
  const [notifs, setNotifs] = useState({
    highRisk: true,
    medium: true,
    improvement: false,
  });
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    try {
      await actor?.saveCallerUserProfile({
        name,
        role: "admin",
        department: "Administration",
      });
    } catch (_) {
      // ignore
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const principal = identity?.getPrincipal().toText();
  const shortPrincipal = principal
    ? `${principal.slice(0, 20)}...`
    : "Not connected";

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-gray-400 text-sm mt-1">
          Manage your profile and preferences
        </p>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
          <Shield size={16} className="text-indigo-400" />
          Profile
        </h2>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center text-white font-bold text-xl">
            {name[0]}
          </div>
          <div>
            <div className="font-semibold text-white">{name}</div>
            <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-900/50 border border-indigo-700/50 text-indigo-300">
              Admin
            </span>
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <Label className="text-gray-400 text-xs">Display Name</Label>
            <Input
              data-ocid="settings.input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-gray-800 border-gray-700 text-white mt-1"
            />
          </div>
          <div>
            <Label className="text-gray-400 text-xs">Principal ID</Label>
            <Input
              value={shortPrincipal}
              readOnly
              className="bg-gray-800/50 border-gray-700 text-gray-400 mt-1"
            />
          </div>
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
          {dark ? (
            <Moon size={16} className="text-indigo-400" />
          ) : (
            <Sun size={16} className="text-amber-400" />
          )}
          Appearance
        </h2>
        <ToggleSwitch
          on={dark}
          onToggle={() => setDark(!dark)}
          label={dark ? "Dark Mode" : "Light Mode"}
          ocid="settings.dark-mode.toggle"
        />
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
          <Bell size={16} className="text-indigo-400" />
          Notifications
        </h2>
        <ToggleSwitch
          on={notifs.highRisk}
          onToggle={() => setNotifs((n) => ({ ...n, highRisk: !n.highRisk }))}
          label="High Risk Alerts"
          ocid="settings.high-risk.toggle"
        />
        <ToggleSwitch
          on={notifs.medium}
          onToggle={() => setNotifs((n) => ({ ...n, medium: !n.medium }))}
          label="Medium Risk Notifications"
          ocid="settings.medium-risk.toggle"
        />
        <ToggleSwitch
          on={notifs.improvement}
          onToggle={() =>
            setNotifs((n) => ({ ...n, improvement: !n.improvement }))
          }
          label="Improvement Updates"
          ocid="settings.improvement.toggle"
        />
      </div>

      <button
        type="button"
        data-ocid="settings.save_button"
        onClick={handleSave}
        className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all ${
          saved
            ? "bg-emerald-600 text-white"
            : "bg-indigo-600 hover:bg-indigo-500 text-white"
        }`}
      >
        {saved ? (
          <>
            <Check size={16} />
            Saved!
          </>
        ) : (
          <>
            <Save size={16} />
            Save Settings
          </>
        )}
      </button>
    </div>
  );
}
