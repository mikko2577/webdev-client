import { useState, type ReactNode } from "react";
import GreenCheckmark from "./GreenCheckmark";
import ModuleControlButtons from "./ModuleControlButtons";
import { useModulesStore } from "../../../store/modulesStore";

export default function Module({
  title,
  moduleId,
  editing,
  children,
}: {
  title: string;
  moduleId?: string;
  editing?: boolean;
  children?: ReactNode;
}) {
  const current = useModulesStore((state) =>
    state.modules.find((m) => m._id === moduleId),
  );
  const updateModule = useModulesStore((state) => state.updateModule);
  const [name, setName] = useState(title);

  return (
    <li className="wd-module mb-5 overflow-hidden border border-neutral-400 p-0 text-xl">
      <div className="wd-title flex items-center justify-between bg-neutral-200 p-3 ps-2">
        {moduleId && editing ? (
          <input
            className="w-full max-w-md rounded border border-neutral-300 bg-white px-2 py-1 text-base"
            value={name}
            autoFocus
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && current) {
                updateModule({ ...current, name, editing: false });
              }
            }}
          />
        ) : (
          <span>{title}</span>
        )}
        {moduleId ? <ModuleControlButtons moduleId={moduleId} /> : <GreenCheckmark />}
      </div>
      <ul className="wd-lessons m-0 list-none p-0">{children}</ul>
    </li>
  );
}
