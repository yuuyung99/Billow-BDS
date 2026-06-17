// JavaScript source code




//=====GỬI DỮ LIỆU=======


/* ===========================
    CONFIG
=========================== */

const SCRIPT_URL =
"https://script.google.com/macros/s/AKfycbzxbkpCm6OFoEM2afaIZnqF4VxfDakaMeJPhVjL6wd1qHs2mK4ruDvFTURMq56H-fVX7g/exec";



/* ===========================
   POPUP
=========================== */

const popup =
document.getElementById("popupForm");

document
.querySelectorAll(".open-popup")
.forEach(btn => {

    btn.addEventListener("click", function(e){

        e.preventDefault();

        popup.classList.add("active");

    });

});


document
.querySelector(".popup-close")
.addEventListener("click", function(){

    popup.classList.remove("active");

});


popup.addEventListener("click", function(e){

    if(e.target === popup){

        popup.classList.remove("active");

    }

});


/* ===========================
   PHONE ONLY NUMBER
=========================== */

const phoneInput =
document.getElementById("phone");

phoneInput.addEventListener("input", function(){

    this.value =
    this.value.replace(/\D/g,"");

});


/* ===========================
   FORM SUBMIT
=========================== */

const form =
document.getElementById("leadForm");

form.addEventListener("submit", async function(e){

    e.preventDefault();

    const name =
    form.name.value.trim();

    const phone =
    form.phone.value.trim();

    const email =
    form.email.value.trim();

    const source =
    form.source ? form.source.value : "";



    /* VALIDATE PHONE */

    if(phone.length < 10){

        alert("Vui lòng nhập số điện thoại hợp lệ.");

        return;
    }



    const formData =
    new FormData();

    formData.append("name", name);

    formData.append("phone", phone);

    formData.append("email", email);

    formData.append("source", source);



    try{

        const response =
        await fetch(SCRIPT_URL, {

            method: "POST",

            body: formData

        });

        const result =
        await response.json();



        if(result.status === "success"){

            form.reset();

            popup.classList.remove("active");

            showSuccessPopup();


            form.reset();


            popup.classList.remove("active");


               }

        else{

            alert(
                "Có lỗi xảy ra. Vui lòng thử lại."
            );

        }

    }

    catch(error){

        alert(
            "Không thể kết nối máy chủ."
        );

        console.error(error);

    }

});

function showSuccessPopup() {

    const popup =
        document.getElementById("successPopup");

    popup.classList.add("active");

    setTimeout(() => {

        popup.classList.remove("active");

    }, 3000);

}




//=====XEM VIDEO======
// ======================
// VIDEO POPUP
// ======================

const videoPopup =
    document.getElementById("videoPopup");

const projectVideo =
    document.getElementById("projectVideo");

const videoClose =
    document.querySelector(".video-close");

// ======================
// OPEN VIDEO
// ======================

function openVideoPopup() {

    videoPopup.classList.add("active");

    document.body.style.overflow = "hidden";

}

// ======================
// CLOSE VIDEO
// ======================

function closeVideoPopup() {

    videoPopup.classList.remove("active");

    document.body.style.overflow = "";

    projectVideo.pause();

}

// ======================
// HERO BUTTON
// ======================

const heroPlay =
    document.querySelector(".open-video");

if (heroPlay) {

    heroPlay.addEventListener(
        "click",
        openVideoPopup
    );

}

// ======================
// FLYCAM PLAY
// ======================

const flycamPlay =
    document.querySelector(".flycam-play");

if (flycamPlay) {

    flycamPlay.addEventListener(
        "click",
        openVideoPopup
    );

}

// ======================
// FLYCAM LINK
// ======================

const flycamBtn =
    document.querySelector(".flycam-btn");

if (flycamBtn) {

    flycamBtn.addEventListener(
        "click",
        function (e) {

            e.preventDefault();

            openVideoPopup();

        }
    );

}

// ======================
// CLOSE BUTTON
// ======================

if (videoClose) {

    videoClose.addEventListener(
        "click",
        closeVideoPopup
    );

}

// ======================
// CLICK OVERLAY CLOSE
// ======================

videoPopup.addEventListener(
    "click",
    function (e) {

        if (e.target === videoPopup) {

            closeVideoPopup();

        }

    }
);

// ======================
// ESC CLOSE
// ======================

document.addEventListener(
    "keydown",
    function (e) {

        if (e.key === "Escape") {

            closeVideoPopup();

        }

    }
);



//======HERO FORM RIGHT =====
/* ===========================
HERO FORM
=========================== */

// const heroForm =
//     document.getElementById("heroForm");

// const heroPhone =
//     document.getElementById("heroPhone");


// /* CHỈ CHO NHẬP SỐ */

// heroPhone.addEventListener("input", function () {

//     this.value =
//         this.value.replace(/\D/g, '');

// });


/* SUBMIT */

// heroForm.addEventListener("submit", async function (e) {

//     e.preventDefault();

//     const name =
//         heroForm.name.value.trim();

//     const phone =
//         heroForm.phone.value.trim();

//     if (phone.length < 10) {

//         alert("Vui lòng nhập số điện thoại hợp lệ.");

//         return;

//     }

//     const formData =
//         new FormData();

//     formData.append("name", name);

//     formData.append("phone", phone);

//     formData.append("email", "");

//     formData.append("source", "Hero Form");


//     try {

//         const response =
//             await fetch(SCRIPT_URL, {

//                 method: "POST",

//                 body: formData

//             });

//         const result =
//             await response.json();


//         if (result.status === "success") {

//             heroForm.reset();

//             showSuccessPopup();

//         } else {

//             alert("Có lỗi xảy ra. Vui lòng thử lại.");

//         }

//     } catch (error) {

//         alert("Không thể kết nối máy chủ.");

//         console.error(error);

//     }

// });




// ==========================
// FORM DÙNG CHUNG
// ==========================

function initLeadForm(

    formId,
    phoneId,
    sourceName

) {

    const form =
        document.getElementById(formId);

    const phone =
        document.getElementById(phoneId);

    if (!form || !phone) return;


    /* CHỈ NHẬP SỐ */

    phone.addEventListener("input", function () {

        this.value =
            this.value.replace(/\D/g, '');

    });


    /* SUBMIT */

    form.addEventListener("submit", async function (e) {

        e.preventDefault();

        const name =
            form.name.value.trim();

        const phoneValue =
            form.phone.value.trim();


        if (phoneValue.length < 10) {

            alert(
                "Vui lòng nhập số điện thoại hợp lệ."
            );

            return;

        }

        const formData =
            new FormData();

        formData.append(
            "name",
            name
        );

        formData.append(
            "phone",
            phoneValue
        );

        formData.append(
            "email",
            ""
        );

        formData.append(
            "source",
            sourceName
        );

        try {

            const response =
                await fetch(
                    SCRIPT_URL,
                    {
                        method: "POST",
                        body: formData
                    }
                );

            const result =
                await response.json();

            if (
                result.status === "success"
            ) {

                form.reset();

                showSuccessPopup();

            } else {

                alert(
                    "Có lỗi xảy ra. Vui lòng thử lại."
                );

            }

        } catch (error) {

            alert(
                "Không thể kết nối máy chủ."
            );

            console.error(error);

        }

    });

}

// Hero

initLeadForm(

    "heroForm",

    "heroPhone",

    "Hero Form"

);


// Popup

initLeadForm(

    "popupForm",

    "popupPhone",

    "Popup Form"

);


// Footer

initLeadForm(

    "footerForm",

    "footerPhone",

    "Footer Form"

);

//===== CUỘN LÊN ĐẦU TRANG====== 
if ('scrollRestoration' in history) {

    history.scrollRestoration = 'manual';

}

window.addEventListener('load', function () {

    window.scrollTo(0, 0);

});


//=====SWIPER PROJECT======
const projectSwiper = new Swiper(".projectSwiper", {

    loop: true,

    centeredSlides: true,

    speed: 1000,

    slidesPerView: 3,

    spaceBetween: 30,

    autoplay: {

        delay: 3500,

        disableOnInteraction: false,

        pauseOnMouseEnter: true

    },

    pagination: {

        el: ".swiper-pagination",

        clickable: true

    },

    navigation: {

        nextEl: ".swiper-button-next",

        prevEl: ".swiper-button-prev"

    },

    breakpoints: {

        0: {

            slidesPerView: 1.1,

            spaceBetween: 15

        },

        768: {

            slidesPerView: 2,

            spaceBetween: 20

        },

        1200: {

            slidesPerView: 3,

            spaceBetween: 30

        }

    }

});


//=====PROJECT POPUP=====


const projectPopup = document.getElementById("projectPopup");

const popupImage = document.getElementById("popupImage");

const popupTitle = document.getElementById("popupTitle");

const popupDesc = document.getElementById("popupDesc");

const popupPrice = document.getElementById("popupPrice");

const popupFeatures = document.getElementById("popupFeatures");

const detailButtons = document.querySelectorAll(".project-detail-btn");


// ======================
// GALLERY
// ======================

let currentImageIndex = 0;

let currentProjectImages = [];

detailButtons.forEach(button => {

    button.addEventListener("click", function (e) {

        e.preventDefault();

        currentProjectImages =
            this.dataset.images.split("|");

        currentImageIndex = 0;

        popupImage.src =
            currentProjectImages[0];

        popupTitle.textContent = this.dataset.title;

        popupDesc.textContent = this.dataset.desc;

        popupPrice.textContent = this.dataset.price;

        popupFeatures.innerHTML = "";

        const features = this.dataset.features.split("|");

        features.forEach(feature => {

            popupFeatures.innerHTML += `
                <li>
                    <i class="fa-solid fa-check"></i>
                    ${feature}
                </li>
            `;

        });

        projectPopup.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});
// ======================
// CLICK OUTSIDE
// ======================

projectPopup.addEventListener("click", function (e) {

    if (e.target === projectPopup) {

        projectPopup.classList.remove("active");

        document.body.style.overflow = "";

    }

});


//===NHẤN ESC ĐỂ ĐÓNG POPUP====
document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        projectPopup.classList.remove("active");

        document.body.style.overflow = "";

    }

});

// ======================
// PREV IMAGE
// ======================
document
    .querySelector(".gallery-prev")
    .addEventListener("click", () => {

        currentImageIndex--;

        if (currentImageIndex < 0) {

            currentImageIndex =
                currentProjectImages.length - 1;
        }

        popupImage.src =
            currentProjectImages[currentImageIndex];

    });

// ======================
// NEXT IMAGE
// ======================

document
    .querySelector(".gallery-next")
    .addEventListener("click", function (e) {

        e.stopPropagation();

        if (currentProjectImages.length <= 1) return;

        currentImageIndex++;

        if (currentImageIndex >= currentProjectImages.length) {

            currentImageIndex = 0;

        }

        popupImage.src =
            currentProjectImages[currentImageIndex];

    });

//MỞ POPUP LIÊN HỆ TỪ FORM POPUP PROJECT
document.addEventListener("click", function (e) {

    if (e.target.closest(".open-form-popup")) {

        e.preventDefault();

        document
            .getElementById("popupForm")
            .classList.add("active");

    }

});


//====KHÁCH HÀNG NÓI GÌ=====
const testimonialSwiper = new Swiper(".testimonialSwiper", {

    loop: true,

    speed: 900,

    autoplay: {
        delay: 4000,
        disableOnInteraction: false
    },

    slidesPerView: 3,

    spaceBetween: 30,

    navigation: {
        nextEl: ".testimonial-next",
        prevEl: ".testimonial-prev"
    },

    breakpoints: {

        0: {
            slidesPerView: 1
        },

        768: {
            slidesPerView: 2
        },

        1200: {
            slidesPerView: 3
        }

    }

});


// ==========================
// BACK TO TOP
// ==========================

const backToTop =
    document.getElementById("backToTop");

window.addEventListener(
    "scroll",
    function () {

        if (window.scrollY > 500) {

            backToTop
                .classList.add("show");

        } else {

            backToTop
                .classList.remove("show");

        }

    }
);

backToTop.addEventListener(
    "click",
    function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }
);