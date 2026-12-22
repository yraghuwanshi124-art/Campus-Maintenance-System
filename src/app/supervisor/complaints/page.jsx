"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import SupervisorComplaints from "@/views/SupervisorComplaints";

export default function Page() {
  return (
    <ProtectedRoute allowedRole="supervisor">
      <SupervisorComplaints />
    </ProtectedRoute>
  );
}
