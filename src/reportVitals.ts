// src/reportVitals.ts
import { onCLS, onFCP, onINP, onLCP, onTTFB, Metric } from 'web-vitals';

export function reportVitals(onPerfEntry: (metric: Metric) => void) {
  onCLS(onPerfEntry);
  onFCP(onPerfEntry);
  onINP(onPerfEntry);
  onLCP(onPerfEntry);
  onTTFB(onPerfEntry);
}
