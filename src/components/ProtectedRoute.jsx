"use client";

import { useEffect, useState } from "react";
import { Navigate } from "@/lib/router";

function ProtectedRoute({ children, allowedRole, allowedRoles }) {
  const [status, setStatus] = useState("checking"); // "checking" | "authorized" | "unauthorized"

  useEffect(() => {
    try {
      const token = localStorage.getItem("token");
      const user = JSON.parse(localStorage.getItem("user") || "null");

      if (!token || !user) {
        setStatus("unauthorized");
        return;
      }

      if (allowedRole && user.role !== allowedRole) {
        setStatus("unauthorized");
        return;
      }

      if (
        allowedRoles &&
        Array.isArray(allowedRoles) &&
        !allowedRoles.includes(user.role)
      ) {
        setStatus("unauthorized");
        return;
      }

      setStatus("authorized");
    } catch {
      setStatus("unauthorized");
    }
  }, [allowedRole, allowedRoles]);

  if (status === "checking") {
    return null;
  }

  if (status === "unauthorized") {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
