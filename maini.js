document.addEventListener('DOMContentLoaded', function () {
	
	// Smooth scrolling for any internal anchor (href with '#')
	const anchors = document.querySelectorAll('a[href*="#"]');

	anchors.forEach(a => {
		a.addEventListener('click', function (e) {
			const href = this.getAttribute('href');
			if (!href) return;
			const hashIndex = href.lastIndexOf('#');
			if (hashIndex === -1) return;
			const id = href.slice(hashIndex + 1);
			const target = document.getElementById(id);
			if (!target) return;

			e.preventDefault();

			
			target.scrollIntoView({ behavior: 'smooth', block: 'start' });

			
			try { history.pushState(null, '', '#' + id); } catch (err) { /* ignore */ }
		});
	});

	// Purchase modal logic
	const modal = document.getElementById('purchase-modal');
	const form = document.getElementById('purchase-form');
	const nameInput = document.getElementById('buyer-name');
	const locationInput = document.getElementById('buyer-location');
	const closeBtn = modal ? modal.querySelector('.modal-close') : null;
	const cancelBtn = modal ? modal.querySelector('.modal-cancel') : null;

	function openModal() {
		if (!modal) return;
		modal.setAttribute('aria-hidden', 'false');
		nameInput.focus();
	}
	function closeModal() {
		if (!modal) return;
		modal.setAttribute('aria-hidden', 'true');
		form.reset();
	}

	// Attach click handler to all buy buttons
	const buyBtns = document.querySelectorAll('.buy-btn');
	buyBtns.forEach(btn => {
		btn.addEventListener('click', function (e) {
			e.preventDefault();
			openModal();
		});
	});

	if (closeBtn) closeBtn.addEventListener('click', closeModal);
	if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

	// close on overlay click
	if (modal) modal.addEventListener('click', function (e) {
		if (e.target === modal) closeModal();
	});

	// handle submit
	if (form) {
		form.addEventListener('submit', function (e) {
			e.preventDefault();
			const name = nameInput.value.trim();
			const location = locationInput.value.trim();
			if (!name || !location) {
				alert('الرجاء إدخال الاسم والموقع.');
				return;
			}
			// Here you can send data to server via fetch/XHR. For now show confirmation.
			alert(`تم استلام الطلب\nالاسم: ${name}\nالموقع: ${location}`);
			closeModal();
		});
	}
});
