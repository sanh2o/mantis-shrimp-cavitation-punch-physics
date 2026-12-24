export function bernoulliDropKpa(vMs, rho = 1025) {
  return (0.5 * rho * vMs * vMs) / 1000;
}
export function cavOnsetSpeedMs(depthM = 1, rho = 1025, pVapKpa = 2.34) {
  const pAmb = 101.325 + (rho * 9.81 * Math.max(0, depthM)) / 1000;
  return Math.sqrt((2 * Math.max(1, pAmb - pVapKpa) * 1000) / rho);
}
export function cavitationIndex(vMs, depthM = 1, rho = 1025) {
  const vc = cavOnsetSpeedMs(depthM, rho);
  return vMs / vc;
}
