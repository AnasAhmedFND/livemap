
"use client";

import { useEffect } from "react";

export default function ServiceWorkerRegister() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then((registration) => {
          console.log("LiveMap PWA Registered:", registration);
        })
        .catch((error) => {
          console.error("PWA Registration Failed:", error);
        });
    }
  }, []);

  return null;
}
