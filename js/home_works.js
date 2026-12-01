document.addEventListener('DOMContentLoaded', () => {
    const gmailInput = document.querySelector('#gmail_input');
    const gmailButton = document.querySelector('#gmail_button');
    const gmailResult = document.querySelector('#gmail_result');

    // Gmail usernames may contain letters, digits and dots. A +tag is also valid.
    const gmailPattern = /^(?=.{6,30}(?:\+[a-z0-9]+(?:[._-]?[a-z0-9]+)*)?@gmail\.com$)(?!.*\.\.)[a-z0-9](?:[a-z0-9.]?[a-z0-9])*(?:\+[a-z0-9]+(?:[._-]?[a-z0-9]+)*)?@gmail\.com$/i;

    const checkGmail = () => {
        const email = gmailInput.value.trim();
        const isValid = gmailPattern.test(email);

        gmailResult.textContent = isValid ? 'Valid Gmail address' : 'Enter a valid Gmail address';
        gmailResult.style.color = isValid ? '#32cd32' : '#ff4d4f';
        gmailInput.setAttribute('aria-invalid', String(!isValid));
    };

    gmailButton.addEventListener('click', checkGmail);
    gmailInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') checkGmail();
    });

    // Move the child to the right and stop at the parent's inner right edge.
    const parent = document.querySelector('.parent_block');
    const child = document.querySelector('.child_block');

    if (parent && child) {
        let position = 0;
        const moveRight = () => {
            const maxPosition = parent.clientWidth - child.offsetWidth;
            child.style.left = `${position}px`;

            if (position < maxPosition) {
                position = Math.min(position + 2, maxPosition);
                requestAnimationFrame(moveRight);
            }
        };

        requestAnimationFrame(moveRight);
    }
});
