/*!
 * LV 영수증 (new) — backend (no-op)
 * 이 확장은 백엔드 저장소(userStorage RPC)를 쓰지 않습니다. 설정·환율은 프런트엔드
 * localStorage에만 캐시하므로, 과거 "영수증 설정 서버 응답 시간 초과" 류의 RPC 문제를
 * 구조적으로 피합니다.
 */
export function start(api) {
  return () => {};
}
if (typeof spindle !== 'undefined') start(spindle);
