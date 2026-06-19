// // sliderの設定
// $('.slider').slick({
//     autoplay: true, //自動で動く
//     autoplaySpeed: 2000, // 次の画像に移るまで2秒かかる
//     fade: true, //フェイドイン・フェイドアウト
//     infinite: true, //無限ループ
//     arrows: false //矢印なし
// });

$(function () {

    // =====================
    // TOPスライダー（霧フェード）
    // =====================
    $('.slider').slick({
      autoplay: true,
      autoplaySpeed: 5000,
      fade: true,
      speed: 4000,
      cssEase: 'ease-in-out',
      infinite: true,
      arrows: false,
      dots: false
    });
  
    // =====================
    // GALLERYスライダー（横流れ）
    // =====================
    $('.gallerySlider').slick({
      slidesToShow: 3,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 0,
      speed: 14000,
      cssEase: 'linear',
      arrows: false,
      dots: false,
      pauseOnHover: true,
  
      centerMode: false,
      variableWidth: false
    });
  
    // =====================
    // スクロールふわっと表示
    // =====================
    $(window).on('scroll', function () {
  
      $('.floatingCopy').each(function () {
  
        let pos = $(this).offset().top;
        let scroll = $(window).scrollTop();
        let windowHeight = $(window).height();
  
        if (scroll + windowHeight > pos + 100) {
          $(this).addClass('active');
        }
  
      });
  
    });
  
  });