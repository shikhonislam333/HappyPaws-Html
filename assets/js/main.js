(function($) {
    "use strict";
  
    const $documentOn = $(document);
    const $windowOn = $(window);
  
    $documentOn.ready( function() {
        
        

        /* ================================
       Mobile Menu Js Start
    ================================ */
    
      $('#mobile-menu').meanmenu({
        meanMenuContainer: '.mobile-menu',
        meanScreenWidth: "1199",
        meanExpand: ['<i class="far fa-plus"></i>'],
    });

       $('#mobile-menus').meanmenu({
        meanMenuContainer: '.mobile-menus',
        meanScreenWidth: "19920",
        meanExpand: ['<i class="far fa-plus"></i>'],
    });

    // মেইন লিঙ্কে ক্লিক করলে ড্রপডাউন ওপেন করার কোড
     $documentOn.on("click", ".mean-expand", function () {
        let icon = $(this).find("i");

        if (icon.hasClass("fa-plus")) {
            icon.removeClass("fa-plus").addClass("fa-minus"); 
        } else {
            icon.removeClass("fa-minus").addClass("fa-plus"); 
        }
    });
    
    $(document).on("click", ".mean-nav li > a", function (e) {
        let expandBtn = $(this).siblings(".mean-expand");
        
        if (expandBtn.length > 0 && $(this).attr('href') === '#') {
            e.preventDefault(); 
            expandBtn.trigger("click"); 
        }
    });


     /* ================================
        Sidebar Toggle & Sticky Item Logic
        ================================ */

        // Open offcanvas
        $(".sidebar__toggle").on("click", function () {
        $(".offcanvas__info").addClass("info-open");
        $(".offcanvas__overlay").addClass("overlay-open");

        // Hide sticky item
        $(".sidebar-sticky-item").fadeOut().removeClass("active");
        });

        // Close offcanvas
        $(".offcanvas__close, .offcanvas__overlay").on("click", function () {
        $(".offcanvas__info").removeClass("info-open");
        $(".offcanvas__overlay").removeClass("overlay-open");

        // Show sticky item
        $(".sidebar-sticky-item").fadeIn().addClass("active");
        });

        /* ================================
        Body Overlay Js Start
        ================================ */

        $(".body-overlay").on("click", function () {
        $(".offcanvas__area").removeClass("offcanvas-opened");
        $(".df-search-area").removeClass("opened");
        $(".body-overlay").removeClass("opened");

        // Show sticky item when overlay clicked
        $(".sidebar-sticky-item").fadeIn().addClass("active");
        });

        /* ================================
        Offcanvas Link Click (Optional)
        ================================ */

        $(".offcanvas a").on("click", function () {
        $(".sidebar-sticky-item").fadeIn().addClass("active");
    });

    
      /* ================================
       Sticky Header Js Start
    ================================ */

       $windowOn.on("scroll", function () {
        if ($(this).scrollTop() > 250) {
          $("#header-sticky").addClass("sticky");
        } else {
          $("#header-sticky").removeClass("sticky");
        }
      });      
    /*----------------------------------------------
        # Background Color
        ----------------------------------------------*/
        $("[data-bg-color]").each(function () {
            $(this).css("background-color", $(this).attr("data-bg-color"));
        });

        /*----------------------------------------------
        # Background Image
        ----------------------------------------------*/
        $("[data-background]").each(function () {
            $(this).css("background-image", "url(" + $(this).attr("data-background") + ")");
        });

        /*----------------------------------------------
        # Width
        ----------------------------------------------*/
        $("[data-width]").each(function () {
            $(this).css("width", $(this).attr("data-width"));
        });

        /*----------------------------------------------
        # Text Color
        ----------------------------------------------*/
        $("[data-text-color]").each(function () {
            $(this).css("color", $(this).attr("data-text-color"));
        });
        
       /* ================================
       Video & Image Popup Js Start
    ================================ */

      $(".img-popup").magnificPopup({
        type: "image",
        gallery: {
          enabled: true,
        },
      });

      $(".video-popup").magnificPopup({
        type: "iframe",
        callbacks: {},
      });
  
      /* ================================
       Counterup Js Start
    ================================ */

      $(".count").counterUp({
        delay: 15,
        time: 4000,
      });
  
      /* ================================
       Wow Animation Js Start
    ================================ */

      new WOW().init();
  
      /* ================================
       Nice Select Js Start
    ================================ */

    if ($('.single-select').length) {
        $('.single-select').niceSelect();
    }

      /* ================================
      Hover Active Js Start
    ================================ */

    // $(". ").hover(
	// 	// Function to run when the mouse enters the element
	// 	function () {
	// 		// Remove the "active" class from all elements
	// 		$(".").removeClass("active");
	// 		// Add the "active" class to the currently hovered element
	// 		$(this).addClass("active");
	// 	}
	// );

    /* ================================
      Brand Slider Js Start
    ================================ */

   if ($('.brand-slider').length > 0) {
    const brandSlider = new Swiper(".brand-slider", {
        spaceBetween: 30,
        speed: 1300,
        loop: true,
        autoplay: {
            delay: 2000,
            disableOnInteraction: false,
        },
        navigation: {
            nextEl: ".array-next",
            prevEl: ".array-prev",
        },
        breakpoints: {
            1399: {
                slidesPerView: 6,
            },
            1199: {
                slidesPerView: 5,
            },
            991: {
                slidesPerView: 4,
            },
            767: {
                slidesPerView: 3,
            },
            575: {
                slidesPerView: 2,
            },
            0: {
                slidesPerView: 2,
            },
        },
    });
   }

   /* ================================
      Pet Slider Js Start
    ================================ */

   if ($('.pet-slider').length > 0) {
    const PetSlider = new Swiper(".pet-slider", {
        spaceBetween: 30,
        speed: 1300,
        loop: true,
        autoplay: {
            delay: 2000,
            disableOnInteraction: false,
        },
        navigation: {
            nextEl: ".array-next",
            prevEl: ".array-prev",
        },
        breakpoints: {
            1399: {
                slidesPerView: 6,
            },
            1199: {
                slidesPerView: 4,
            },
            991: {
                slidesPerView: 3,
            },
            767: {
                slidesPerView: 2,
            },
            575: {
                slidesPerView: 1,
            },
            0: {
                slidesPerView: 1,
            },
        },
    });
   }

   /* ================================
      Pet Slider Js Start
    ================================ */

   if ($('.testimonial-slider-3').length > 0) {
    const TestimonialSlider3 = new Swiper(".testimonial-slider-3", {
        spaceBetween: 30,
        speed: 1300,
        loop: true,
        autoplay: {
            delay: 2000,
            disableOnInteraction: false,
        },
        navigation: {
            nextEl: ".array-next",
            prevEl: ".array-prev",
        },
        breakpoints: {
            1399: {
                slidesPerView: 4,
            },
            1199: {
                slidesPerView: 3,
            },
            991: {
                slidesPerView: 2,
            },
            767: {
                slidesPerView: 2,
            },
            575: {
                slidesPerView: 1,
            },
            0: {
                slidesPerView: 1,
            },
        },
    });
   }

    /* ================================
      Custom Accordion Js Start
    ================================ */

    if ($('.accordion-box').length) {
        $(".accordion-box").on('click', '.acc-btn', function () {
            var outerBox = $(this).closest('.accordion-box');
            var target = $(this).closest('.accordion');
            var accBtn = $(this);
            var accContent = accBtn.next('.acc-content');

            if (target.hasClass('active-block')) {
                // Already open, so close it
                accBtn.removeClass('active');
                target.removeClass('active-block');
                accContent.slideUp(300);
            } else {
                // Close all others
                outerBox.find('.accordion').removeClass('active-block');
                outerBox.find('.acc-btn').removeClass('active');
                outerBox.find('.acc-content').slideUp(300);

                // Open clicked one
                accBtn.addClass('active');
                target.addClass('active-block');
                accContent.slideDown(300);
            }
        });
    }

    
    /* ================================
      Service Slider Js Start
    ================================ */

    if ($('.service-slider').length > 0) {
    const serviceSlider = new Swiper(".service-slider", {
        spaceBetween: 30,
        speed: 1300,
        loop: true,
        autoplay: {
            delay: 2000,
            disableOnInteraction: false,
        },
        navigation: {
            nextEl: ".array-next",
            prevEl: ".array-prev",
        },
        pagination: {
            el: ".dot2",
            clickable: true,
        },
        breakpoints: {
            1399: {
                slidesPerView: 4,
            },
            1199: {
                slidesPerView: 3,
            },
            991: {
                slidesPerView: 2.8,
            },
            767: {
                slidesPerView: 2,
            },
            575: {
                slidesPerView: 1.4,
            },
            400: {
                slidesPerView: 1,
            },
             0: {
                slidesPerView: 1,
            },
        },
    });
    }

    /* ================================
      Testimonial Slider Js Start
    ================================ */
     if ($('.testimonial-slider').length > 0) {
    const testimonialSlider = new Swiper(".testimonial-slider", {
        spaceBetween: 30,
        speed: 1300,
        loop: true,
        autoplay: {
            delay: 2000,
            disableOnInteraction: false,
        },
        navigation: {
            nextEl: ".array-next",
            prevEl: ".array-prev",
        },
        breakpoints: {
            1199: {
                slidesPerView: 1,
            },
            991: {
                slidesPerView: 1,
            },
            767: {
                slidesPerView: 1,
            },
            575: {
                slidesPerView: 1,
            },
            0: {
                slidesPerView: 1,
            },
        },
    });
    }

     /* ================================
      Testimonial Slider Js Start
    ================================ */
     if ($('.testimonial-slider-2').length > 0) {
    const testimonialSlider2 = new Swiper(".testimonial-slider-2", {
        spaceBetween: 30,
        speed: 1300,
        loop: true,
        centeredSlides: true,
        autoplay: {
            delay: 2000,
            disableOnInteraction: false,
        },
        navigation: {
            nextEl: ".array-next",
            prevEl: ".array-prev",
        },
        pagination: {
            el: ".dot",
            clickable: true,
        },
        breakpoints: {
            1199: {
                slidesPerView: 3,
            },
            991: {
                slidesPerView: 2,
            },
            767: {
                slidesPerView: 2,
            },
            575: {
                slidesPerView: 1,
            },
            0: {
                slidesPerView: 1,
            },
        },
    });
    }

  /* =========================================================
       GALLERY ACTIVE FUNCTION
    ========================================================= */
    function galleryActive() {
        const $galleryWrapper = $('.gallery-wrapper');
        const $galleryItems = $galleryWrapper.find('.gallery-image');
        const totalItems = $galleryItems.length;

        if (!totalItems) return;

        const itemWidth = (100 / totalItems) + '%';

        $galleryItems.css({
            width: itemWidth
        });

        $galleryItems.on('mouseenter', function () {
            $galleryItems.removeClass('active');
            $(this).addClass('active');
        });
    }

    /* =========================================================
       DOCUMENT READY FUNCTION
    ========================================================= */
    $documentOn.ready(function() {
        galleryActive(); // ✅ এখানেই বসবে
    });

    /* ================================
        Mouse Cursor Animation Js Start
    ================================ */

    // if ($(".mouseCursor").length > 0) {
    //     function itCursor() {
    //         var myCursor = jQuery(".mouseCursor");
    //         if (myCursor.length) {
    //             if ($("body")) {
    //                 const e = document.querySelector(".cursor-inner"),
    //                     t = document.querySelector(".cursor-outer");
    //                 let n, i = 0, o = !1;
    //                 window.onmousemove = function(s) {
    //                     if (!o) {
    //                         t.style.transform = "translate(" + s.clientX + "px, " + s.clientY + "px)";
    //                     }
    //                     e.style.transform = "translate(" + s.clientX + "px, " + s.clientY + "px)";
    //                     n = s.clientY;
    //                     i = s.clientX;
    //                 };
    //                 $("body").on("mouseenter", "button, a, .cursor-pointer", function() {
    //                     e.classList.add("cursor-hover");
    //                     t.classList.add("cursor-hover");
    //                 });
    //                 $("body").on("mouseleave", "button, a, .cursor-pointer", function() {
    //                     if (!($(this).is("a", "button") && $(this).closest(".cursor-pointer").length)) {
    //                         e.classList.remove("cursor-hover");
    //                         t.classList.remove("cursor-hover");
    //                     }
    //                 });
    //                 e.style.visibility = "visible";
    //                 t.style.visibility = "visible";
    //             }
    //         }
    //     }
    //     itCursor();
    // }

    /* ================================
        Back To Top Button Js Start
    ================================ */
    // $windowOn.on('scroll', function() {
    //     var windowScrollTop = $(this).scrollTop();
    //     var windowHeight = $(window).height();
    //     var documentHeight = $(document).height();

    //     if (windowScrollTop + windowHeight >= documentHeight - 10) {
    //         $("#back-top").addClass("show");
    //     } else {
    //         $("#back-top").removeClass("show");
    //     }
    // });

    // $documentOn.on('click', '#back-top', function() {
    //     $('html, body').animate({ scrollTop: 0 }, 800);
    //     return false;
    // });

    /* ================================
       Search Popup Toggle Js Start
    ================================ */

    // if ($(".search-toggler").length) {
    //     $(".search-toggler").on("click", function(e) {
    //         e.preventDefault();
    //         $(".search-popup").toggleClass("active");
    //         $("body").toggleClass("locked");
    //     });
    // }

	
    /* ================================
       Smooth Scroller And Title Animation Js Start
    ================================ */
    if ($('#smooth-wrapper').length && $('#smooth-content').length) {
        gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

        gsap.config({
            nullTargetWarn: false,
        });

        let smoother = ScrollSmoother.create({
            wrapper: "#smooth-wrapper",
            content: "#smooth-content",
            smooth: 2,
            effects: true,
            smoothTouch: 0.1,
            normalizeScroll: false,
            ignoreMobileResize: true,
        });
    }

    /* ================================
       Text Anim Js Start
    ================================ */

      if (
    typeof SplitText !== "undefined" &&
        document.querySelectorAll(".split-title").length > 0
        ) {
    document.querySelectorAll(".split-title").forEach((title) => {

        // split by words + chars (IMPORTANT)
        const split = new SplitText(title, {
        type: "words,chars"
        });

        // add class to chars
        split.chars.forEach((char) => {
        char.classList.add("char");
        });

        // GSAP animation
        gsap.to(split.chars, {
        scrollTrigger: {
            trigger: title,
            start: "top 90%",
            toggleActions: "play none none none"
        },
        duration: 0.8,
        clipPath: "inset(0% 0% -15% 0%)",
        x: 0,
        opacity: 1,
        ease: "power4.out",
        stagger: 0.03
        });

    });
    }

     if (typeof gsap !== "undefined") {
          gsap.registerPlugin(ScrollTrigger, SplitText);

          let mm = gsap.matchMedia();

          mm.add("(min-width: 1200px)", () => {

              let splits = [];

              // ===== tz-sub-tilte =====
              $('.tz-sub-tilte').each(function (index, el) {

              let split = new SplitText(el, {
                  type: "lines,words,chars",
                  linesClass: "split-line"
              });

              splits.push(split);

              gsap.set(split.chars, {
                  opacity: 0,
                  x: 7
              });

              gsap.to(split.chars, {
                  scrollTrigger: {
                  trigger: el,
                  start: "top 90%",
                  end: "top 60%",
                  scrub: 1
                  },
                  x: 0,
                  opacity: 1,
                  duration: 0.7,
                  stagger: 0.2
              });
              });

              // ===== tz-itm-title =====
              $('.tz-itm-title').each(function (index, el) {

              let split = new SplitText(el, {
                  type: "lines,words,chars",
                  linesClass: "split-line"
              });

              splits.push(split);

              gsap.set(split.chars, {
                  opacity: 0.3,
                  x: -7
              });

              gsap.to(split.chars, {
                  scrollTrigger: {
                  trigger: el,
                  start: "top 92%",
                  end: "top 60%",
                  scrub: 1
                  },
                  x: 0,
                  opacity: 1,
                  duration: 0.7,
                  stagger: 0.2
              });
              });

              // ðŸ”¥ MOST IMPORTANT PART
              ScrollTrigger.refresh();

              // ðŸ”¥ cleanup on breakpoint change
              return () => {
              splits.forEach(split => split.revert());
              ScrollTrigger.getAll().forEach(st => st.kill());
              };

          });
    }

     /* ================================
      Bg Image Effect Js Start
    ================================ */

   if ($('.full-img-wrap3').length > 0) {
        // Check window width
        if (window.innerWidth > 1399) {
            ScrollTrigger.create({
                trigger: ".full-img-wrap3",
                start: "top 10%",
                end: "bottom 0%",
                pin: ".full-img3",
                pinSpacing: false,
            });
        }
    }

   /* ================================
     Design Choose Item Animation 
    ================================ */

    /* ==================================================
     Hero  Image 
    ================================================== */
    
       const heroSection = document.querySelector(".hero-2");

        if (heroSection) {
            const moveItems = document.querySelectorAll(
                ".hero-image-1, .hero-image-2, .dag-image"
            );

            heroSection.addEventListener("mousemove", (e) => {
                const x = (e.clientX / window.innerWidth - 0.5) * 200;
                const y = (e.clientY / window.innerHeight - 0.5) * 200;

                moveItems.forEach((item, index) => {
                    let speed = (index + 1) * 0.3;

                    item.style.transform = `
                        translate(calc(-50% + ${x * speed}px), calc(-50% + ${y * speed}px))
                    `;
                });

                // left image
                moveItems[0].style.transform = `translate(${x * 0.5}px, ${y * 0.5}px)`;

                // right image
                moveItems[1].style.transform = `translate(${x * 0.7}px, ${y * 0.7}px)`;

                // center dog image
                moveItems[2].style.transform = `
                    translate(
                        calc(-50% + ${x}px),
                        calc(-50% + ${y}px)
                    )
                `;
            });

            heroSection.addEventListener("mouseleave", () => {
                moveItems[0].style.transform = "translate(0,0)";
                moveItems[1].style.transform = "translate(0,0)";
                moveItems[2].style.transform = "translate(-50%,-50%)";
            });
        }
   
        // Create mask divs for each wrapper
		const initial = [
        "polygon(0% 0%,0% 0%,0% 0%,0% 0%)",
        "polygon(33% 0%,33% 0%,33% 0%,33% 0%)",
        "polygon(66% 0%,66% 0%,66% 0%,66% 0%)",
        "polygon(0% 33%,0% 33%,0% 33%,0% 33%)",
        "polygon(33% 33%,33% 33%,33% 33%,33% 33%)",
        "polygon(66% 33%,66% 33%,66% 33%,66% 33%)",
        "polygon(0% 66%,0% 66%,0% 66%,0% 66%)",
        "polygon(33% 66%,33% 66%,33% 66%,33% 66%)",
        "polygon(66% 66%,66% 66%,66% 66%,66% 66%)"
        ];

        const final = [
        "polygon(0% 0%,33% 0%,33% 33%,0% 33%)",
        "polygon(33% 0%,66% 0%,66% 33%,33% 33%)",
        "polygon(66% 0%,100% 0%,100% 33%,66% 33%)",
        "polygon(0% 33%,33% 33%,33% 66%,0% 66%)",
        "polygon(33% 33%,66% 33%,66% 66%,33% 66%)",
        "polygon(66% 33%,100% 33%,100% 66%,66% 66%)",
        "polygon(0% 66%,33% 66%,33% 100%,0% 100%)",
        "polygon(33% 66%,66% 66%,66% 100%,33% 100%)",
        "polygon(66% 66%,100% 66%,100% 100%,66% 100%)"
        ];

        document.querySelectorAll(".xb-clip-animation").forEach(wrapper => {

            const img = wrapper.querySelector("img");
            const url = img.src;

            img.style.opacity = "0"; // hide original image

            for (let i = 0; i < 9; i++) {
                const mask = document.createElement("div");
                mask.className = "mask";
                mask.style.backgroundImage = `url(${url})`;
                mask.style.backgroundSize = "cover";
                mask.style.backgroundPosition = "center";
                wrapper.appendChild(mask);
            }

            const masks = wrapper.querySelectorAll(".mask");

            gsap.set(masks, { clipPath: i => initial[i] });

            gsap.to(masks, {
                clipPath: i => final[i],
                duration: 1,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: wrapper,
                    start: "top 80%"
                }
            });
        });

        /* ==================================================
     Text Anim  Image 
    ================================================== */
    const textAnims = document.querySelectorAll('.text-anims');

    const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
        entry.target.classList.add('show');
        observer.unobserve(entry.target); 
        }
    });
    }, { threshold: 0.5 }); 

    textAnims.forEach(el => observer.observe(el));

     //*===== 12 Reveal to Left Animation =====*/
    function desklyRevealLeftAnimation() {
        if ($(".reveal-left").length) {
            $(".reveal-left").each(function () {
                const container = this;
                const image = $(container).find("img").get(0);
                if (!image) return;

                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: container,
                        toggleActions: "play none none none",
                    },
                });

                tl.set(container, { autoAlpha: 1 });
                tl.from(container, {
                    duration: 1.5,
                    xPercent: -100,
                    ease: Power2.out,
                });
                tl.from(image, {
                    duration: 1.5,
                    xPercent: 100,
                    scale: 1.3,
                    delay: -1.5,
                    ease: Power2.out,
                });
            });
        }
    }
    desklyRevealLeftAnimation();

    
      /* ================================
       Additional Quantity Controls Js Start
    ================================ */
        const inputs = document.querySelectorAll('#qty, #qty2, #qty3');
        const btnminus = document.querySelectorAll('.qtyminus');
        const btnplus = document.querySelectorAll('.qtyplus');

        if (inputs.length > 0 && btnminus.length > 0 && btnplus.length > 0) {
        inputs.forEach(function(input, index) {
            const min = Number(input.getAttribute('min')) || 0;
            const max = Number(input.getAttribute('max')) || 9999;
            const step = Number(input.getAttribute('step')) || 1;

            function qtyminus(e) {
                e.preventDefault();
                let current = Number(input.value);
                let newval = current - step;
                if (newval < min) newval = min;
                input.value = newval;
            }

            function qtyplus(e) {
                e.preventDefault();
                let current = Number(input.value);
                let newval = current + step;
                if (newval > max) newval = max;
                input.value = newval;
            }

            btnminus[index].addEventListener('click', qtyminus);
            btnplus[index].addEventListener('click', qtyplus);
        });
    }


      // Quantity increment and decrement
    const quantityIncrement = document.querySelectorAll(".quantityIncrement");
    const quantityDecrement = document.querySelectorAll(".quantityDecrement");

    if (quantityIncrement.length && quantityDecrement.length) {
        quantityIncrement.forEach((increment) => {
            increment.addEventListener("click", function () {
                const input = increment.parentElement.querySelector("input");
                const value = parseInt(input.value || 0, 10); // Ensure valid number
                input.value = value + 1;
            });
        });

        quantityDecrement.forEach((decrement) => {
            decrement.addEventListener("click", function () {
                const input = decrement.parentElement.querySelector("input");
                const value = parseInt(input.value || 0, 10); // Ensure valid number
                if (value > 1) {
                    input.value = value - 1;
                }
            });
        });
    }

    // isotop
	$('.grid').imagesLoaded(function () {
		// init Isotope
		var $grid = $('.grid').isotope({
			itemSelector: '.grid-item',
			percentPosition: true,
			masonry: {
				// use outer width of grid-sizer for columnWidth
				columnWidth: 0,
				gutter: 0
			}
		});
		// filter items on button click
		$('.portfolio-menu').on('click', 'button', function () {
			var filterValue = $(this).attr('data-filter');
			$grid.isotope({ filter: filterValue });
		});
	});
    

    
    
  
    }); // End Document Ready Function

    

    const faqShape = document.querySelector('.faq-shape');
    const dogSound = document.getElementById('dogSound');

    if (faqShape && dogSound) {
        let isPlaying = false;

        faqShape.addEventListener('mouseenter', () => {
            if (!isPlaying) {
                isPlaying = true;
                dogSound.currentTime = 0;

                dogSound.play().then(() => {
                }).catch(error => {
                    console.log("Playback failed. User must interact with the page first:", error);
                    isPlaying = false; 
                });
            }
        });

        dogSound.addEventListener('ended', () => {
            isPlaying = false;
        });
    }

    document.addEventListener("DOMContentLoaded", () => {
    const uncoverItems = document.querySelectorAll(".xb_uncover");

    uncoverItems.forEach((item) => {
        const slices = item.querySelectorAll(".xb_uncover_slice");

        slices.forEach((slice, index) => {
            slice.style.transition = `transform 1s ease ${index * 0.2}s`;
            slice.style.transformOrigin = "top";
        });

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        slices.forEach((slice) => {
                            slice.style.transform = "scaleY(0)";
                        });

                        setTimeout(() => {
                            item.style.pointerEvents = "none";
                        }, 1200);
                    }
                });
            },
            {
                threshold: 0.3,
            }
        );

        observer.observe(item);
    });
    });


     /* ================================
       Preloader Js Start
    ================================ */

     function loader() {
    $(window).on('load', function () {
        $(".loader").addClass("loaded");

        setTimeout(function () {
            $(".loader").fadeOut(500, function () {
                $(this).remove();
            });
        }, 600);
    });
}

loader();
  
  })(jQuery); // End jQuery

















