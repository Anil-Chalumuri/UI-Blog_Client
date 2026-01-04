import { AppSidebar } from "@/components/ui/app-sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { fetchLoggedInUserProfile } from "@/src/features/auth/authSlice";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";

const RootDashboardLayout = ({ children }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchLoggedInUserProfile());
  }, []);

  return (
    <SidebarProvider>
      <AppSidebar />
      <main>
        <SidebarTrigger />
        {children}
      </main>
    </SidebarProvider>
  );
};

export default RootDashboardLayout;
