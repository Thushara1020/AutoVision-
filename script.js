document.addEventListener('DOMContentLoaded', () => {

	const yearEl = document.getElementById('year');
	if (yearEl) yearEl.textContent = new Date().getFullYear();

	const toggle = document.querySelector('.nav-toggle');
	const links = document.querySelector('.nav-links');
	if (toggle && links) {
		toggle.addEventListener('click', () => {
			const expanded = toggle.getAttribute('aria-expanded') === 'true';
			toggle.setAttribute('aria-expanded', String(!expanded));
			links.classList.toggle('open', !expanded);
		});
	}

	document.querySelectorAll('.btn.details').forEach(btn => {
		btn.addEventListener('click', (e) => {
			const card = e.target.closest('.car-card');
			if (!card) return;
			const name = card.dataset.name || 'Car';
			const price = card.dataset.price || 'Price upon request';
			alert(`${name}\nPrice: ${price}`);
		});
	});

	document.querySelectorAll('.nav-links a[href^="#"]').forEach(a => {
		a.addEventListener('click', (e) => {
			e.preventDefault();
			const target = document.querySelector(a.getAttribute('href'));
			if (target) target.scrollIntoView({behavior: 'smooth', block: 'start'});
			if (links && toggle) {
				links.classList.remove('open');
				toggle.setAttribute('aria-expanded', 'false');
			}
		});
	});

	const sectionObserver = new IntersectionObserver((entries) => {
		entries.forEach(entry => {
			const id = entry.target.id;
			const link = document.querySelector(`.nav-links a[href="#${id}"]`);
			if (!link) return;
			if (entry.isIntersecting) {
				document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
				link.classList.add('active');
			}
		});
	}, {threshold: 0.5});
	document.querySelectorAll('section[id], main[id]').forEach(s => sectionObserver.observe(s));

	const contactForm = document.getElementById('contact-form');
	if (contactForm) {
		contactForm.addEventListener('submit', (e) => {
			e.preventDefault();
			alert('Thanks! We received your message.');
			contactForm.reset();
		});
	}

	const io = new IntersectionObserver((entries) => {
		entries.forEach(entry => {
			if (entry.isIntersecting) entry.target.classList.add('in-view');
		});
	}, {threshold: 0.12});
	document.querySelectorAll('.fade-in').forEach(el => io.observe(el));
});
