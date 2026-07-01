import React from "react";

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  return <div className="flex w-screen h-screen overflow-hidden">{children}</div>;
};

export default AppLayout;
