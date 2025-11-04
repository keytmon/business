document.addEventListener("DOMContentLoaded", function (){

    const burgerMenuButton = document.querySelector('.header__burger-icon');
    const burgerMenu = document.querySelector('.header__menu');
    const burgerMenuLine = document.querySelectorAll('.line');
    const navItems = document.querySelectorAll('.news-media__nav-item');
    const mediaItems = document.querySelectorAll('.news-media__items');
    const allItems = document.querySelector('.all-media');
    const textBlock = document.querySelectorAll('.news-media__item-text');


    burgerMenuButton.addEventListener("click", () => {

        burgerMenuLine.forEach (el => {
            el.classList.toggle('open');
        });

        burgerMenu.classList.toggle('active')
    })

    navItems.forEach(item => {
        item.addEventListener('click', function() {

            const filter = this.getAttribute('data-filter');
            const targetBlock = document.getElementById(filter);

            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');

            mediaItems.forEach(block => block.style.display = 'none');

            if (targetBlock) {
                targetBlock.style.display = 'block';
            }
        });
    });

    const cropText = (text, maxLength)=> {

        if (text.length > maxLength) {
            return text.substring(0, maxLength - 3) + '...';
        }
        return text;
    }

    textBlock.forEach(element => {

        const originalText = element.textContent.trim().replace(/\s+/g, ' ');
        const maxLength = 145;

        element.textContent = cropText(originalText, maxLength);
    })
})