// 첫 페인트 전에 테마를 맞춥니다. 저장값이 없으면 시스템 설정을 따릅니다. 이후 동작은 js/main.js가 담당합니다.
try {
  const savedTheme = localStorage.getItem('portfolio-theme');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme === 'dark' || savedTheme === 'light'
    ? savedTheme
    : (systemDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', initialTheme);
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute('content', initialTheme === 'dark' ? '#121614' : '#f3efe7');
  }
} catch (error) {
  document.documentElement.setAttribute('data-theme', 'light');
}
