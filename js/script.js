/* 全站公共脚本：四个页面共用本文件 */

/* ===== 首页横幅轮播 ===== */

(function () {
  var banner = document.querySelector(".banner");
  if (!banner) {
    return;
  }

  var track = banner.querySelector(".banner-track");
  var images = track.querySelectorAll("img");
  var dotsWrap = banner.querySelector(".banner-dots");
  var dots = dotsWrap.querySelectorAll("span");
  var current = 0;
  var total = images.length;

  function show(index) {
    current = (index + total) % total;
    track.style.transform = "translateX(-" + current * 100 + "%)";
    for (var i = 0; i < dots.length; i++) {
      dots[i].className = i === current ? "on" : "";
    }
  }

  for (var d = 0; d < dots.length; d++) {
    dots[d].addEventListener("click", (function (idx) {
      return function () {
        show(idx);
      };
    })(d));
  }

  /* 切换间隔 2.5 秒，所有图片预留在页面中，不会出现空白帧 */
  setInterval(function () {
    show(current + 1);
  }, 2500);

  show(0);
})();

/* ===== 返回顶部按钮 ===== */

(function () {
  var backTop = document.querySelector(".back-top");
  if (!backTop) {
    return;
  }

  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      backTop.classList.add("show");
    } else {
      backTop.classList.remove("show");
    }
  });

  backTop.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
})();

/* ===== 当前页面导航高亮 ===== */

(function () {
  var navLinks = document.querySelectorAll(".main-nav a");
  var path = window.location.pathname.split("/").pop();
  if (!path) {
    path = "index.html";
  }

  navLinks.forEach(function (link) {
    var href = link.getAttribute("href");
    if (href === path) {
      link.classList.add("active");
    }
  });
})();

/* ===== 联系页留言表单 ===== */

(function () {
  var form = document.querySelector(".contact-form");
  if (!form) {
    return;
  }

  var tip = form.querySelector(".form-tip");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = form.querySelector("input[name='name']").value.trim();
    var message = form.querySelector("textarea[name='message']").value.trim();
    if (!name || !message) {
      tip.textContent = "请填写姓名和留言内容后再提交。";
      return;
    }
    tip.textContent = "感谢您的留言，" + name + "！我们已收到您的信息。";
    form.reset();
  });
})();
