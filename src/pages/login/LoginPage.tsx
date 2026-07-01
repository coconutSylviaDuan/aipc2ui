import React from "react";
import LoginForm from "./LoginForm";
import LoginSidebar from "./LoginSidebar";

interface LoginPageProps {
  onLoginSuccess?: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const handleSubmit = () => {
    onLoginSuccess?.();
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-gutter bg-surface">
      <div className="w-full max-w-[1000px] grid grid-cols-1 md:grid-cols-12 gap-md border border-outline-variant bg-white">
        <LoginSidebar />
        <div className="md:col-span-7 p-xl flex flex-col justify-center">
          <LoginForm onSubmit={handleSubmit} />
          <div className="mt-xl grid grid-cols-2 gap-md">
            <div className="p-md bg-surface-container-low border border-outline-variant flex flex-col">
              <span className="text-[12px] text-on-surface-variant">审计级别</span>
              <span className="font-mono text-primary font-bold">TIER-4 COMPLIANT</span>
            </div>
            <div className="p-md bg-surface-container-low border border-outline-variant flex flex-col">
              <span className="text-[12px] text-on-surface-variant">会话协议</span>
              <span className="font-mono text-primary font-bold">GMSSL-FY v2.4</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
