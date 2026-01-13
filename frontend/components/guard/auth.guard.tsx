/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function RequireAuth({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("user_nexira");

    if (!user) {
      router.replace("/auth"); // redirect if not logged in
    } else {
      setAllowed(true);
    }
  }, [router]);

  if (!allowed) return null; // or loader

  return <>{children}</>;
}
