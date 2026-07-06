import React from "react";

interface FileChangeListProps {
  title: string;
  files: string[];
  type: "create" | "modify" | "delete";
}

const typeConfig = {
  create: { icon: "add_circle", color: "text-green-600", bg: "bg-green-50" },
  modify: { icon: "edit", color: "text-yellow-600", bg: "bg-yellow-50" },
  delete: { icon: "remove_circle", color: "text-red-600", bg: "bg-red-50" },
};

const FileChangeList: React.FC<FileChangeListProps> = ({ title, files, type }) => {
  const cfg = typeConfig[type];

  return (
    <div className="bg-surface-container-lowest rounded p-3">
      <div className="flex items-center gap-1.5 mb-2">
        <span className={`material-symbols-outlined text-[14px] ${cfg.color}`}>{cfg.icon}</span>
        <span className="text-[10px] font-bold uppercase text-on-surface-variant">{title}</span>
        <span className="text-[10px] text-on-surface-variant">({files.length})</span>
      </div>
      {files.length === 0 ? (
        <p className="text-[10px] text-on-surface-variant/50 italic">无</p>
      ) : (
        <div className="space-y-0.5">
          {files.map((f, i) => (
            <code key={i} className="block text-[10px] text-on-surface font-mono truncate">
              {f}
            </code>
          ))}
        </div>
      )}
    </div>
  );
};

export default FileChangeList;
