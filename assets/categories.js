// 이슈 카테고리 고정 순서 + 색상 (dataviz 팔레트의 검증된 카테고리 슬롯 1~6을 순서대로 사용)
const CATEGORIES = ["가격·요금", "신상품·서비스", "투자·재무", "규제·정책", "마케팅·제휴", "기타"];

const CATEGORY_COLORS = {
  "가격·요금":     { light: "#2a78d6", dark: "#3987e5" },
  "신상품·서비스": { light: "#1baf7a", dark: "#199e70" },
  "투자·재무":     { light: "#eda100", dark: "#c98500" },
  "규제·정책":     { light: "#008300", dark: "#008300" },
  "마케팅·제휴":   { light: "#4a3aa7", dark: "#9085e9" },
  "기타":          { light: "#e34948", dark: "#e66767" },
};

function categoryColor(cat) {
  const isDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const c = CATEGORY_COLORS[cat];
  if (!c) return isDark ? '#898781' : '#898781'; // 미분류: 무채색(muted)
  return isDark ? c.dark : c.light;
}

function categoryBadgeHtml(cat, escapeHtml) {
  if (!cat) return '';
  const color = categoryColor(cat);
  return `<span class="cat-badge" style="--cat-color:${color}">${escapeHtml(cat)}</span>`;
}
