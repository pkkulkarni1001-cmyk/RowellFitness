(() => {

    // MOBILE NAVIGATION

    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav-links');

    if (toggle && nav) {

        toggle.addEventListener('click', () => {

            const open = nav.classList.toggle('open');

            document.body.classList.toggle('menu-open', open);

            toggle.setAttribute('aria-expanded', String(open));

            toggle.setAttribute(
                'aria-label',
                open ? 'Close navigation menu' : 'Open navigation menu'
            );

            toggle.textContent = open ? '×' : '☰';

        });

        nav.querySelectorAll('a').forEach(a => {

            a.addEventListener('click', () => {

                nav.classList.remove('open');

                document.body.classList.remove('menu-open');

                toggle.setAttribute('aria-expanded', 'false');

                toggle.textContent = '☰';

            });

        });

    }


    // SCROLL REVEAL ANIMATIONS

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add('visible');

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });


    document.querySelectorAll('.reveal').forEach(el => {

        observer.observe(el);

    });


    // BACK TO TOP BUTTON

    const topBtn = document.querySelector('.back-top');

    if (topBtn) {

        window.addEventListener('scroll', () => {

            topBtn.classList.toggle('show', window.scrollY > 500);

        });

        topBtn.addEventListener('click', () => {

            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });

        });

    }


    // IMAGE GALLERY LIGHTBOX

    const lightbox = document.querySelector('.lightbox');

    if (lightbox) {

        const large = lightbox.querySelector('img');

        document.querySelectorAll('[data-gallery]').forEach(img => {

            img.addEventListener('click', () => {

                large.src = img.src;

                large.alt = img.alt;

                lightbox.classList.add('open');

                lightbox.setAttribute('aria-hidden', 'false');

            });

        });


        const close = () => {

            lightbox.classList.remove('open');

            lightbox.setAttribute('aria-hidden', 'true');

        };


        lightbox.querySelector('button').addEventListener('click', close);


        lightbox.addEventListener('click', e => {

            if (e.target === lightbox) {

                close();

            }

        });


        document.addEventListener('keydown', e => {

            if (e.key === 'Escape') {

                close();

            }

        });

    }


    // WHATSAPP ENQUIRY FORMS

    document.querySelectorAll('form[data-whatsapp-form]').forEach(form => {

        form.addEventListener('submit', e => {

            e.preventDefault();

            if (!form.reportValidity()) return;


            const data = new FormData(form);

            const fields = [...data.entries()]

                .map(([k, v]) => `${k}: ${v}`)

                .join('\n');


            const number = form.dataset.whatsapp || '919108882791';


            const message = `Hello ROWELL FITNESS! I'd like to make an enquiry.

${fields}`;


            const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;


            const status = form.querySelector('.form-status');


            const win = window.open(
                url,
                '_blank',
                'noopener,noreferrer'
            );


            if (status) {

                status.textContent = win

                    ? 'Your WhatsApp enquiry has been prepared. Please press Send in WhatsApp to submit it.'

                    : 'Your browser blocked the new tab. Allow pop-ups and submit again.';

            }


            if (win) {

                form.reset();

            }

        });

    });

})();