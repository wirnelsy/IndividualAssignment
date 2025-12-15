// --- Global Helper Functions: Portfolio Modal/Lightbox ---

/**
 * Opens the portfolio project modal/lightbox and displays the image.
 * This function is robust: it ensures the 'assets/' path is only added once.
 */
function openModal(imageSrc, captionText) {
    const modal = document.getElementById("portfolioModal");
    const modalImage = document.getElementById("modalImage");
    const caption = document.getElementById("caption");

    if (modal && modalImage && caption) {
        let finalImageSrc = imageSrc;
        
        // FIX: Ensure the 'assets/' path is only added once.
        // If imageSrc is 'photoshop.jpg', it becomes 'assets/photoshop.jpg'.
        // If imageSrc is accidentally 'assets/photoshop.jpg' (from old HTML), it remains 'assets/photoshop.jpg'.
        if (!imageSrc.startsWith('assets/')) {
            finalImageSrc = 'assets/' + imageSrc;
        }

        modal.style.display = "block";
        modalImage.src = finalImageSrc;
        caption.innerHTML = captionText;
    }
}

/**
 * Closes the portfolio project modal/lightbox.
 */
function closeModal() {
    const modal = document.getElementById("portfolioModal");
    if (modal) {
        modal.style.display = "none";
    }
}


function showToast(message) {
    const toast = document.getElementById('toast-notification');
    if (toast) {
        // 1. Set the message and show the element
        toast.textContent = message;
        toast.classList.add('show');

        // 2. Automatically hide the toast after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}


// --- Initialization Logic (Runs after the entire page is loaded) ---

document.addEventListener('DOMContentLoaded', () => {
    // --- Global Element References ---
    const navToggle = document.getElementById('nav-toggle');
    const dropdownMenu = document.getElementById('dropdown-menu');
    
    // Elements for comments
    const commentForm = document.getElementById('guestbook-form');
    const existingCommentsSection = document.querySelector('.existing-comments');


    // 1. Hamburger Menu Toggle with 'X' Animation
    if (navToggle && dropdownMenu) {
        navToggle.addEventListener('click', () => {
            const isOpen = dropdownMenu.classList.toggle('open');
            
            if (navToggle.children.length >= 3) {
                navToggle.children[0].style.transform = isOpen ? 'rotate(-45deg) translate(-5px, 6px)' : 'none';
                navToggle.children[1].style.opacity = isOpen ? '0' : '1';
                navToggle.children[2].style.transform = isOpen ? 'rotate(45deg) translate(-5px, -6px)' : 'none';
            }

            dropdownMenu.style.height = isOpen ? dropdownMenu.scrollHeight + 'px' : '0';
        });

        dropdownMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (dropdownMenu.classList.contains('open')) {
                    dropdownMenu.classList.remove('open');
                    dropdownMenu.style.height = '0';
                    // Reset hamburger icon if needed
                    if (navToggle.children.length >= 3) {
                        navToggle.children[0].style.transform = 'none';
                        navToggle.children[1].style.opacity = '1';
                        navToggle.children[2].style.transform = 'none';
                    }
                }
            });
        });
    }

    // 2. Intersection Observer for Scroll Animations
    const targets = document.querySelectorAll(
        '.slide-in-left, .slide-in-right, .fade-in-up, .zoom-in-animation, .flip-in-animation, .pop-in, .roll-in-animation'
    );

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.animationPlayState = 'running';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    targets.forEach(target => {
        
        target.style.animationPlayState = 'paused';
        target.style.opacity = 0;
        observer.observe(target);
    });
    
    // 3. Dynamic Comment Handling and Toast Notification
    if (commentForm && existingCommentsSection) {
        commentForm.addEventListener('submit', function(event) {
            event.preventDefault(); 

            const form = event.target;
            
            // --- GATHER DATA ---
            const name = form.elements['name'].value;
            const commentText = form.elements['comment'].value;

            
            // 1. Create the new comment HTML element
            const newComment = document.createElement('div');
            newComment.classList.add('comment-bubble', 'fade-in-up');
            
            newComment.style.animationDelay = '0s'; 
            newComment.style.opacity = 0; 
            
            newComment.innerHTML = `
                <p class="comment-text">"${commentText}"</p>
                <p class="comment-author">— ${name}</p>
            `;
            
            // 2. Insert the new comment at the top of the existing list
            const existingComments = existingCommentsSection.querySelectorAll('.comment-bubble');
            if (existingComments.length > 0) {
                existingCommentsSection.insertBefore(newComment, existingComments[0]);
            } else {
                existingCommentsSection.appendChild(newComment);
            }

            // 3. Trigger the animation immediately after insertion
            setTimeout(() => {
                newComment.style.opacity = 1; 
                newComment.style.transform = 'translateY(0)';
            }, 10); 
            
            // 4. Confirmation and Reset
            showToast(`Success! Comment from ${name} sent.`);
            
            form.reset();
        });
    }
	
	// --- Start Adobe Animate Initialization Functions ---

var canvas, stage, exportRoot, anim_container, dom_overlay_container, fnStartAnimation;

function init() {
    canvas = document.getElementById("canvas");
    anim_container = document.getElementById("animation_container");
    dom_overlay_container = document.getElementById("dom_overlay_container");
    
    // Ensure this ID matches the composition ID in make it beautiful.js
    var comp = AdobeAn.getComposition("4BF3C47513D07A41B4591410DC22233A");
    var lib = comp.getLibrary();
    handleComplete({}, comp);
}

function handleComplete(evt, comp) {
    var lib = comp.getLibrary();
    var ss = comp.getSpriteSheet();
    
    // NOTE: Using 'makeiitbeautiful' as per the Animate export snippet provided previously
    exportRoot = new lib.makeiitbeautiful(); 
    stage = new lib.Stage(canvas);

    fnStartAnimation = function() {
        stage.addChild(exportRoot);
        createjs.Ticker.framerate = lib.properties.fps;
        createjs.Ticker.addEventListener("tick", stage);
    }

    // Code to support hidpi screens and responsive scaling.
    AdobeAn.makeResponsive(true, 'both', false, 1, [canvas, anim_container, dom_overlay_container]);
    AdobeAn.compositionLoaded(lib.properties.id);
    fnStartAnimation();
}

// --- End Adobe Animate Initialization Functions ---
});