document.querySelectorAll('.progress-bar').forEach(bar => {
let value = bar.getAttribute('data-progress');
bar.style.width = value + "%";
});

// Newsletter form handler
const newsletterForm = document.getElementById('newsletter-form');
const newsletterInput = document.getElementById('newsletter-email');
const newsletterMsg = document.getElementById('newsletter-msg');

if (newsletterForm) {
	newsletterForm.addEventListener('submit', function (e) {
		e.preventDefault();
		newsletterMsg.classList.remove('error');
		const email = (newsletterInput && newsletterInput.value || '').trim();
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!email) {
			newsletterMsg.textContent = 'Por favor, insira um e-mail.';
			newsletterMsg.classList.add('error');
			return;
		}
		if (!emailRegex.test(email)) {
			newsletterMsg.textContent = 'E-mail inválido. Verifique e tente novamente.';
			newsletterMsg.classList.add('error');
			return;
		}

		
		newsletterMsg.classList.remove('error');
		newsletterMsg.textContent = 'Obrigado! E-mail cadastrado com sucesso.';
		if (newsletterInput) newsletterInput.value = '';
		
		setTimeout(() => { if (newsletterMsg) newsletterMsg.textContent = ''; }, 6000);
	});
}
function copiarPix() {
    const chaveEl = document.querySelector('.chave');
    if (!chaveEl) return;
    const chave = chaveEl.textContent.trim();
    if (!navigator.clipboard) {
        // fallback
        const input = document.createElement('input');
        input.value = chave;
        document.body.appendChild(input);
        input.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(input);
        alert('Chave PIX copiada: ' + chave);
        return;
    }
    navigator.clipboard.writeText(chave).then(() => {
        alert('Chave PIX copiada para a área de transferência.');
    }).catch(() => {
        alert('Não foi possível copiar a chave PIX automaticamente.');
    });
}
