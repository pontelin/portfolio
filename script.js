document.addEventListener('DOMContentLoaded', function () {
  const containers = document.querySelectorAll('.Box-Container');
  const leftArrows = document.querySelectorAll('.Arrow.left');
  const rightArrows = document.querySelectorAll('.Arrow.right');
  const scrollAmount = 310;

  // 各コンテナの現在位置を保存する配列
  const positions = new Array(containers.length).fill(0);

  // 各コンテナとその矢印にイベントリスナーを設定
  containers.forEach((container, index) => {
    leftArrows[index].addEventListener('click', function () {
      positions[index] = Math.min(0, positions[index] + scrollAmount);
      container.style.transform = `translateX(${positions[index]}px)`;
    });

    rightArrows[index].addEventListener('click', function () {
      const maxScroll = -(container.scrollWidth - container.parentElement.clientWidth);
      positions[index] = Math.max(maxScroll, positions[index] - scrollAmount);
      container.style.transform = `translateX(${positions[index]}px)`;
    });
  });
});

// クリック前後の色分け
// クリック前後の色分け
const navLinks = document.querySelectorAll('nav a[href^="#"]');
const navItems = [...navLinks]
  .map((link) => ({
    link,
    section: document.querySelector(link.getAttribute('href')),
  }))
  .filter((item) => item.section);

function setActive(activeLink) {
  navLinks.forEach((link) => {
    link.classList.toggle('active', link === activeLink);
  });
}

let clickLockUntil = 0;

function updateActiveNav() {
  if (Date.now() < clickLockUntil) return;

  if (window.scrollY < 10) {
    setActive(navItems[0].link);
    return;
  }

  const pageBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10;

  if (pageBottom) {
    setActive(navItems[navItems.length - 1].link);
    return;
  }

  let current = navItems[0];

  navItems.forEach((item) => {
    if (item.section.getBoundingClientRect().top <= window.innerHeight / 2) {
      current = item;
    }
  });

  setActive(current.link);
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    clickLockUntil = Date.now() + 800;
    setActive(link);
  });
});

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();
