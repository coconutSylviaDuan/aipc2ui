import React from "react";

interface ComponentCardProps {
  name: string;
  subText?: string;
  active?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
}

const ComponentCard: React.FC<ComponentCardProps> = ({
  name,
  subText,
  active = false,
  onClick,
  children,
}) => {
  return (
    <div
      onClick={onClick}
      className={`flex justify-between p-sm border rounded cursor-move transition-all ${
        active
          ? "border-secondary bg-secondary/10"
          : "border-outline-variant bg-surface-container-lowest hover:border-secondary"
      }`}
    >
      <div>
        <span className="text-[12px]">{name}</span>
        {subText && <p className="text-[10px] text-on-surface-variant">{subText}</p>}
      </div>
      {children || (
        <span className="material-symbols-outlined text-[14px] text-on-surface-variant">settings</span>
      )}
    </div>
  );
};

export default ComponentCard;
