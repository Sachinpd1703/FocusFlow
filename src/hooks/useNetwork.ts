// src/hooks/useNetwork.ts
"use client";

import { useSyncExternalStore } from "react";

// 1️ - Browser events ko sunne ka function
function subscribe(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

// 2️ - Current status nikalne ka function
function getSnapshot() {
  return navigator.onLine;
}

// 3️ - Server Side Rendering (SSR) ke liye default value
function getServerSnapshot() {
  return true; 
}

export function useNetwork() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}