"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import AdminNotifications from "@/views/AdminNotifications";

export default function Page() {
  return (
    <ProtectedRoute allowedRole="admin">
      <AdminNotifications />
    </ProtectedRoute>
  );
}
