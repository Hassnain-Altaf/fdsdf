
/// <reference types="vite/client" />

// AOS animation library
interface Window {
  AOS: {
    init: (options?: any) => void;
    refresh: () => void;
  }
}
