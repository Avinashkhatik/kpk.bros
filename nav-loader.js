document.addEventListener('DOMContentLoaded', () => {
  // 1. Render Header Placeholder (Centred inside a max-width 480px container)
  const headerPlaceholder = document.getElementById('header-placeholder');
  if (headerPlaceholder) {
    headerPlaceholder.innerHTML = `
      <header class="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-50 glass-nav border-b border-outline-variant/30 h-20 transition-all duration-300">
        <div class="flex justify-between items-center px-6 h-full w-full mx-auto">
          <a href="index.html" class="flex items-center gap-2 max-w-[80%]">
            <span class="material-symbols-outlined text-primary text-2xl shrink-0" data-original-icon="architecture">architecture</span>
            <div class="flex flex-col">
              <h1 class="font-display-lg text-[10px] tracking-[0.1em] text-primary uppercase whitespace-normal leading-tight font-bold">
                K.P.K. & BROTHERS
              </h1>
              <span class="font-label-caps text-[7px] text-on-surface-variant/60 tracking-widest">EST. 1999</span>
            </div>
          </a>
          <div class="flex items-center gap-2">
            <button onclick="toggleDrawer()" class="p-2 text-primary focus:outline-none" aria-label="Toggle Navigation Menu">
              <span class="material-symbols-outlined text-2xl">menu</span>
            </button>
          </div>
        </div>
      </header>

      <!-- Mobile Navigation Drawer (Framed inside the 480px mobile screen) -->
      <div class="fixed inset-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-[60] bg-black/40 backdrop-blur-sm hidden transition-opacity duration-300" id="drawer" onclick="toggleDrawer()">
        <div class="h-screen w-72 absolute left-0 top-0 bg-surface shadow-xl flex flex-col p-6 space-y-4 -translate-x-full transition-transform duration-500" id="drawer-content" onclick="event.stopPropagation()">
          <div class="flex justify-between items-center mb-6">
            <div class="flex items-center gap-2">
              <span class="material-symbols-outlined text-primary text-2xl">architecture</span>
              <span class="font-headline-sm text-sm tracking-wider text-primary font-bold">K.P.K. & BROS</span>
            </div>
            <button class="material-symbols-outlined" onclick="toggleDrawer()">close</button>
          </div>
          <div class="flex flex-col gap-1 overflow-y-auto">
            <a href="index.html" class="flex items-center gap-4 p-4 hover:bg-surface-container-high transition-colors text-on-surface-variant font-label-caps text-label-caps" id="drawer-home">
              <span class="material-symbols-outlined">home</span> HOME
            </a>
            <a href="products.html" class="flex items-center gap-4 p-4 hover:bg-surface-container-high transition-colors text-on-surface-variant font-label-caps text-label-caps" id="drawer-products">
              <span class="material-symbols-outlined">layers</span> PRODUCTS
            </a>
            <a href="brands.html" class="flex items-center gap-4 p-4 hover:bg-surface-container-high transition-colors text-on-surface-variant font-label-caps text-label-caps" id="drawer-brands">
              <span class="material-symbols-outlined">verified</span> BRANDS
            </a>
            <a href="gallery.html" class="flex items-center gap-4 p-4 hover:bg-surface-container-high transition-colors text-on-surface-variant font-label-caps text-label-caps" id="drawer-gallery">
              <span class="material-symbols-outlined">collections</span> GALLERY
            </a>
            <a href="projects.html" class="flex items-center gap-4 p-4 hover:bg-surface-container-high transition-colors text-on-surface-variant font-label-caps text-label-caps" id="drawer-projects">
              <span class="material-symbols-outlined">apartment</span> PROJECTS
            </a>
            <a href="services.html" class="flex items-center gap-4 p-4 hover:bg-surface-container-high transition-colors text-on-surface-variant font-label-caps text-label-caps" id="drawer-services">
              <span class="material-symbols-outlined">construction</span> SERVICES
            </a>
            <a href="about.html" class="flex items-center gap-4 p-4 hover:bg-surface-container-high transition-colors text-on-surface-variant font-label-caps text-label-caps" id="drawer-about">
              <span class="material-symbols-outlined">info</span> ABOUT US
            </a>
            <a href="contact.html" class="flex items-center gap-4 p-4 hover:bg-surface-container-high transition-colors text-on-surface-variant font-label-caps text-label-caps" id="drawer-contact">
              <span class="material-symbols-outlined">mail</span> CONTACT
            </a>
          </div>
          <a href="contact.html?type=quote" class="mt-auto bg-primary text-white text-center py-4 font-label-caps text-label-caps hover:bg-secondary transition-colors tracking-widest">
            GET QUOTE
          </a>
        </div>
      </div>
    `;
  }

  // 2. Render Footer Placeholder
  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (footerPlaceholder) {
    footerPlaceholder.innerHTML = `
      <footer class="bg-surface-container-lowest border-t border-outline-variant/30 text-on-surface">
        <div class="px-6 py-12 space-y-12 max-w-container-max mx-auto">
          <!-- Col 1: Brand Info -->
          <div class="space-y-6">
            <a href="index.html" class="flex items-center gap-2">
              <span class="material-symbols-outlined text-primary text-3xl">architecture</span>
              <div class="flex flex-col">
                <span class="font-display-lg text-xs tracking-wider text-primary font-bold uppercase leading-none">KHATIK POKHARLAL KANIRAM & BROTHERS</span>
                <span class="font-label-caps text-[8px] text-secondary mt-1">EST. 1999</span>
              </div>
            </a>
            <p class="font-body-md text-on-surface-variant leading-relaxed max-w-sm">
              Defining architectural excellence through premium tiles, marble, granite, and sanitary solutions since 1999.
            </p>
            <div class="flex gap-4">
              <a class="w-10 h-10 flex items-center justify-center border border-outline-variant/50 hover:bg-secondary hover:text-white transition-all" href="https://wa.me/919924959414" target="_blank" aria-label="WhatsApp Uday">
                <span class="material-symbols-outlined text-xl">phone_iphone</span>
              </a>
              <a class="w-10 h-10 flex items-center justify-center border border-outline-variant/50 hover:bg-secondary hover:text-white transition-all" href="mailto:info@kpkbrothers.com" aria-label="Email Us">
                <span class="material-symbols-outlined text-xl">mail</span>
              </a>
            </div>
          </div>
          
          <!-- Col 2: Navigation Links -->
          <div class="space-y-4">
            <h3 class="font-label-caps text-label-caps text-primary border-b border-outline-variant/20 pb-2">LINKS</h3>
            <ul class="space-y-3 font-body-md text-sm text-on-surface-variant">
              <li><a class="hover:text-secondary transition-colors" href="index.html">Home</a></li>
              <li><a class="hover:text-secondary transition-colors" href="products.html">Products</a></li>
              <li><a class="hover:text-secondary transition-colors" href="brands.html">Brands</a></li>
              <li><a class="hover:text-secondary transition-colors" href="gallery.html">Gallery</a></li>
              <li><a class="hover:text-secondary transition-colors" href="projects.html">Projects</a></li>
              <li><a class="hover:text-secondary transition-colors" href="services.html">Services</a></li>
              <li><a class="hover:text-secondary transition-colors" href="about.html">About Us</a></li>
              <li><a class="hover:text-secondary transition-colors" href="contact.html">Contact</a></li>
            </ul>
          </div>
          
          <!-- Col 3: Categories -->
          <div class="space-y-4">
            <h3 class="font-label-caps text-label-caps text-primary border-b border-outline-variant/20 pb-2">CATEGORIES</h3>
            <ul class="space-y-3 font-body-md text-sm text-on-surface-variant">
              <li><a class="hover:text-secondary transition-colors" href="products.html?category=Marble">Italian Marble</a></li>
              <li><a class="hover:text-secondary transition-colors" href="products.html?category=Granite">Granite Slabs</a></li>
              <li><a class="hover:text-secondary transition-colors" href="products.html?category=Tiles">Vitrified Tiles</a></li>
              <li><a class="hover:text-secondary transition-colors" href="products.html?category=Sanitaryware">Sanitary Fittings</a></li>
            </ul>
          </div>

          <!-- Col 4: Contact & Locate -->
          <div class="space-y-4">
            <h3 class="font-label-caps text-label-caps text-primary border-b border-outline-variant/20 pb-2">CONTACT</h3>
            <ul class="space-y-3 font-body-md text-sm text-on-surface-variant">
              <li class="flex gap-2">
                <span class="material-symbols-outlined text-sm text-secondary mt-1 shrink-0">location_on</span>
                <span>
                  8, Ranchhod Nagar Society,<br>
                  Parnami Agarbatti Ni Bajuma,<br>
                  Padra, Vadodara, Gujarat, India
                </span>
              </li>
              <li class="flex gap-3 items-center">
                <span class="material-symbols-outlined text-sm text-secondary shrink-0">phone</span>
                <div>
                  <div class="text-[10px] text-on-surface-variant/70 uppercase">Uday Khatik (Owner)</div>
                  <a href="tel:+919924959414" class="hover:text-secondary font-semibold">+91 99249 59414</a>
                </div>
              </li>
              <li class="flex gap-3 items-center">
                <span class="material-symbols-outlined text-sm text-secondary shrink-0">phone</span>
                <div>
                  <div class="text-[10px] text-on-surface-variant/70 uppercase">Mitesh Khatik (Owner)</div>
                  <a href="tel:+919979164780" class="hover:text-secondary font-semibold">+91 99791 64780</a>
                </div>
              </li>
              <li class="flex gap-3 items-center">
                <span class="material-symbols-outlined text-sm text-secondary shrink-0">schedule</span>
                <div>
                  <div class="text-[10px] text-on-surface-variant/70 uppercase">Showroom Hours</div>
                  <span class="font-semibold text-secondary">09:00 AM – 08:00 PM (Open All Days)</span>
                </div>
              </li>
              <li class="flex gap-3 items-center">
                <span class="material-symbols-outlined text-sm text-secondary shrink-0">mail</span>
                <a href="mailto:info@kpkbrothers.com" class="hover:text-secondary font-semibold">info@kpkbrothers.com</a>
              </li>
            </ul>
          </div>
        </div>

        <!-- Copyright -->
        <div class="px-6 py-6 border-t border-outline-variant/20 text-center">
          <p class="font-label-caps text-[9px] text-on-surface-variant tracking-widest uppercase">
            © 2026 KHATIK POKHARLAL KANIRAM & BROTHERS. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    `;
  }

  // 3. Render Floating Action Buttons (Aligned inside the 480px frame)
  const floatingActions = document.createElement('div');
  floatingActions.className = 'fixed bottom-8 left-1/2 -translate-x-1/2 w-full max-w-[480px] px-6 z-[100] flex flex-col items-end gap-4 pointer-events-none';
  floatingActions.innerHTML = `
    <!-- Phone Call -->
    <a class="pointer-events-auto w-14 h-14 bg-primary text-white flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all focus:outline-none" href="tel:+919924959414" aria-label="Call Owner">
      <span class="material-symbols-outlined">call</span>
    </a>
    <!-- WhatsApp -->
    <a class="pointer-events-auto w-14 h-14 bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all focus:outline-none" href="https://wa.me/919924959414" target="_blank" aria-label="WhatsApp Us">
      <svg class="w-6 h-6 fill-current" viewBox="0 0 24 24">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.29-4.464c1.56.925 3.212 1.414 4.903 1.415h.005c5.31 0 9.634-4.323 9.637-9.635.001-2.573-1.001-4.991-2.822-6.812-1.821-1.822-4.24-2.826-6.812-2.826-5.31 0-9.633 4.323-9.637 9.636-.001 1.774.463 3.504 1.34 5.007l-.87 3.18 3.259-.855zm10.302-7.112c-.276-.138-1.631-.806-1.884-.897-.253-.092-.438-.138-.623.138-.184.276-.713.897-.874 1.081-.161.184-.322.207-.598.069-.276-.138-1.165-.43-2.22-1.371-.82-.732-1.374-1.637-1.535-1.912-.161-.276-.017-.426.121-.564.124-.124.276-.322.414-.483.138-.161.184-.276.276-.46.092-.184.046-.345-.023-.483-.069-.138-.623-1.503-.853-2.055-.224-.538-.471-.464-.647-.473-.166-.008-.356-.01-.546-.01-.19 0-.501.071-.763.352-.262.281-.998.976-.998 2.381 0 1.405 1.022 2.763 1.165 2.947.143.184 2.012 3.073 4.874 4.312.68.295 1.21.47 1.623.601.684.218 1.306.187 1.799.113.549-.082 1.631-.667 1.861-1.31.23-.643.23-1.194.161-1.31-.069-.115-.253-.184-.529-.322z"></path>
      </svg>
    </a>
  `;
  document.body.appendChild(floatingActions);

  // 4. Set Active Navigation Link based on path
  const filename = window.location.pathname.split('/').pop() || 'index.html';
  
  // Header Nav Mapping
  const navIdMap = {
    'index.html': 'nav-home',
    'products.html': 'nav-products',
    'product-details.html': 'nav-products',
    'brands.html': 'nav-brands',
    'gallery.html': 'nav-gallery',
    'projects.html': 'nav-projects',
    'services.html': 'nav-services',
    'about.html': 'nav-about',
    'contact.html': 'nav-contact',
    'faq.html': 'nav-contact',
    'testimonials.html': 'nav-about'
  };

  const activeNavId = navIdMap[filename];
  if (activeNavId) {
    const activeLink = document.getElementById(activeNavId);
    if (activeLink) {
      activeLink.classList.remove('text-on-surface-variant');
      activeLink.classList.add('text-secondary', 'border-b-2', 'border-secondary', 'font-bold');
    }
  }

  // Drawer Nav Mapping
  const drawerIdMap = {
    'index.html': 'drawer-home',
    'products.html': 'drawer-products',
    'product-details.html': 'drawer-products',
    'brands.html': 'drawer-brands',
    'gallery.html': 'drawer-gallery',
    'projects.html': 'drawer-projects',
    'services.html': 'drawer-services',
    'about.html': 'drawer-about',
    'contact.html': 'drawer-contact',
    'faq.html': 'drawer-contact',
    'testimonials.html': 'drawer-about'
  };

  const activeDrawerId = drawerIdMap[filename];
  if (activeDrawerId) {
    const activeDrawerLink = document.getElementById(activeDrawerId);
    if (activeDrawerLink) {
      activeDrawerLink.classList.remove('hover:bg-surface-container-high', 'text-on-surface-variant');
      activeDrawerLink.classList.add('bg-secondary-container', 'text-on-secondary-container', 'font-bold');
    }
  }

  // 5. Sticky Header Scroll Interaction
  window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (header) {
      if (window.scrollY > 50) {
        header.classList.add('h-16', 'shadow-sm');
        header.classList.remove('h-20');
      } else {
        header.classList.add('h-20');
        header.classList.remove('h-16', 'shadow-sm');
      }
    }
  });
});

// 6. Navigation Drawer Toggle Function
window.toggleDrawer = function() {
  const drawer = document.getElementById('drawer');
  const content = document.getElementById('drawer-content');
  if (drawer && content) {
    if (drawer.classList.contains('hidden')) {
      drawer.classList.remove('hidden');
      setTimeout(() => content.classList.remove('-translate-x-full'), 10);
    } else {
      content.classList.add('-translate-x-full');
      setTimeout(() => drawer.classList.add('hidden'), 500);
    }
  }
};
