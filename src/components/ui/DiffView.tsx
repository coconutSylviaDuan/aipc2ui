import React from "react";

interface DiffBlock {
  removed?: string;
  added?: string;
}

interface DiffViewProps {
  blocks: DiffBlock[];
}

const DiffView: React.FC<DiffViewProps> = ({ blocks }) => {
  return (
    <div className="bg-white p-4 border border-outline-variant font-mono text-[12px] space-y-1">
      {blocks.map((block, idx) => (
        <React.Fragment key={idx}>
          {block.removed && (
            <div className="diff-removed" style={{ backgroundColor: "#fef2f2", color: "#991b1b", textDecoration: "line-through" }}>
              - {block.removed}
            </div>
          )}
          {block.added && (
            <div className="diff-added" style={{ backgroundColor: "#ecfdf5", color: "#065f46" }}>
              + {block.added}
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default DiffView;
