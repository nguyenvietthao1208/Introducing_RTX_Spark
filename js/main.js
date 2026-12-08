// Shell: nhận thông tin từ trang trong iframe (ảnh nền, chiều cao, vị trí)
var frame = document.getElementById("noidung");
var sides = document.querySelectorAll(".main > aside");
var PAGES = ["home.html", "technology.html", "laptops.html", "specs.html", "contact.html"];  //src="home.html"

// Khi mở hoặc reload: nạp lại trang đã lưu trong địa chỉ //src="home.html"
var saved = location.hash.slice(1);             //src="home.html"
if (PAGES.indexOf(saved.split("#")[0]) === -1) saved = "home.html";          //src="home.html"
frame.src = saved;                //src="home.html"

window.addEventListener("message", function (e) {
  var d = e.data;
  if (!d || e.source !== frame.contentWindow) return;
  if (d.bg) {
    document.body.classList.remove("bg-chip", "bg-laptops");
    document.body.classList.add("bg-" + d.bg);
  }
  // iframe cao bằng nội dung để cả trang (article + aside) cuộn cùng nhau
  if (d.height) frame.style.height = d.height + "px";
  // hai aside bắt đầu ngay dưới phần tiêu đề của trang nội dung
  if (typeof d.top === "number") sides.forEach(function (s) { s.style.marginTop = d.top + "px"; });
  if (d.type === "load") {
    var y = 0;
    if (typeof d.anchor === "number") {
      y = frame.getBoundingClientRect().top + window.pageYOffset + d.anchor - 90;
    }
    window.scrollTo({ top: Math.max(y, 0), behavior: "smooth" });

    //src="home.html"
    if (d.page) {
        try {
            history.replaceState(null, "", "#" + d.page);
        } catch (err) {
            location.hash = d.page;
        }
    }
    // src="home.html"
  }
});
