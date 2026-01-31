/**
 * Script de gestion du formulaire d'inscription
 */

// Sélection des éléments du DOM
const form = document.getElementById('inscriptionForm');
const successMessage = document.getElementById('successMessage');
const workshopSelect = document.getElementById('workshop');
const levelRadios = document.querySelectorAll('input[name="level"]');
const paymentRadios = document.querySelectorAll('input[name="paymentMethod"]');

// Régexes pour la validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^(\+33|0)[1-9](?:[0-9]{8})$/;

/**
 * Valide un champ prénom/nom
 */
function validateName(value) {
    return value.trim().length >= 2;
}

/**
 * Valide un email
 */
function validateEmail(value) {
    return emailRegex.test(value);
}

/**
 * Valide un téléphone
 */
function validatePhone(value) {
    if (value === '') return true; // Facultatif
    return phoneRegex.test(value.replace(/\s/g, ''));
}

/**
 * Affiche un message d'erreur
 */
function showError(inputId, message) {
    const input = document.getElementById(inputId);
    const errorElement = document.getElementById(inputId + 'Error');
    
    if (input && errorElement) {
        input.classList.add('invalid');
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

/**
 * Efface un message d'erreur
 */
function clearError(inputId) {
    const input = document.getElementById(inputId);
    const errorElement = document.getElementById(inputId + 'Error');
    
    if (input && errorElement) {
        input.classList.remove('invalid');
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }
}

/**
 * Affiche/cache les détails de paiement selon la méthode sélectionnée
 */
function updatePaymentDetails() {
    // Cache tous les détails
    const allDetails = document.querySelectorAll('.payment-details');
    allDetails.forEach(detail => detail.classList.remove('show'));

    // Trouve la méthode sélectionnée
    const selectedMethod = document.querySelector('input[name="paymentMethod"]:checked');
    
    if (!selectedMethod) return;

    const method = selectedMethod.value;

    // Affiche les détails appropriés
    if (method === 'stripe') {
        const stripeDetails = document.getElementById('stripeDetails');
        if (stripeDetails) stripeDetails.classList.add('show');
    } else if (method === 'virement') {
        const virementsDetails = document.getElementById('virementsDetails');
        if (virementsDetails) virementsDetails.classList.add('show');
    } else if (method === 'company') {
        const companyDetails = document.getElementById('companyDetails');
        if (companyDetails) companyDetails.classList.add('show');
    }
}

/**
 * Met à jour le résumé du paiement
 */
function updatePaymentSummary() {
    const workshop = workshopSelect.value;
    const workshopLabels = {
        'python-basics': 'Python - Fondamentaux',
        'python-advanced': 'Python - Avancé',
        'javascript': 'JavaScript',
        'full-stack': 'Full Stack Web'
    };

    const level = Array.from(levelRadios).find(r => r.checked)?.value || '-';
    const levelLabels = {
        'beginner': 'Débutant',
        'intermediate': 'Intermédiaire',
        'advanced': 'Avancé'
    };

    const summaryWorkshop = document.getElementById('summaryWorkshop');
    const summaryLevel = document.getElementById('summaryLevel');

    if (summaryWorkshop) summaryWorkshop.textContent = workshopLabels[workshop] || '-';
    if (summaryLevel) summaryLevel.textContent = levelLabels[level] || '-';
}

/**
 * Valide le formulaire complet
 */
function validateForm() {
    let isValid = true;

    // Validation du prénom
    const firstName = document.getElementById('firstName').value;
    if (!validateName(firstName)) {
        showError('firstName', 'Le prénom doit contenir au moins 2 caractères');
        isValid = false;
    } else {
        clearError('firstName');
    }

    // Validation du nom
    const lastName = document.getElementById('lastName').value;
    if (!validateName(lastName)) {
        showError('lastName', 'Le nom doit contenir au moins 2 caractères');
        isValid = false;
    } else {
        clearError('lastName');
    }

    // Validation de l'email
    const email = document.getElementById('email').value;
    if (!validateEmail(email)) {
        showError('email', 'Veuillez entrer une adresse email valide');
        isValid = false;
    } else {
        clearError('email');
    }

    // Validation du téléphone (optionnel)
    const phone = document.getElementById('phone').value;
    if (phone && !validatePhone(phone)) {
        showError('phone', 'Format de téléphone invalide');
        isValid = false;
    } else {
        clearError('phone');
    }

    // Validation du workshop
    const workshop = document.getElementById('workshop').value;
    if (!workshop) {
        showError('workshop', 'Veuillez sélectionner un atelier');
        isValid = false;
    } else {
        clearError('workshop');
    }

    // Validation de la méthode de paiement
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked');
    if (!paymentMethod) {
        showError('paymentMethod', 'Veuillez sélectionner une méthode de paiement');
        isValid = false;
    } else {
        clearError('paymentMethod');
    }

    // Validation des conditions
    const agreement = document.querySelector('input[name="agreement"]');
    if (!agreement.checked) {
        showError('agreement', 'Vous devez accepter les conditions');
        isValid = false;
    } else {
        clearError('agreement');
    }

    return isValid;
}

/**
 * Gère la soumission du formulaire
 */
function handleSubmit(e) {
    e.preventDefault();

    // Valide le formulaire
    if (!validateForm()) {
        console.log('Formulaire invalide');
        return;
    }

    // Récupère les données
    const formData = new FormData(form);
    const data = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        workshop: formData.get('workshop'),
        level: formData.get('level'),
        paymentMethod: formData.get('paymentMethod'),
        newsletter: formData.get('newsletter') ? true : false
    };

    // Affiche les données (ou les envoie au serveur)
    console.log('Données du formulaire:', data);
    
    // Affiche le message de succès
    form.style.display = 'none';
    successMessage.classList.add('show');

    // Réinitialise le formulaire après 3 secondes
    setTimeout(() => {
        form.reset();
        form.style.display = 'flex';
        successMessage.classList.remove('show');
        updatePaymentDetails();
        updatePaymentSummary();
    }, 3000);
}

/**
 * Efface les erreurs en temps réel lors de la saisie
 */
function setupRealTimeValidation() {
    const inputs = form.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], select');
    
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            const inputId = input.id;
            
            if (inputId === 'firstName' && input.value) {
                if (validateName(input.value)) {
                    clearError(inputId);
                }
            } else if (inputId === 'lastName' && input.value) {
                if (validateName(input.value)) {
                    clearError(inputId);
                }
            } else if (inputId === 'email' && input.value) {
                if (validateEmail(input.value)) {
                    clearError(inputId);
                }
            } else if (inputId === 'phone' && input.value) {
                if (validatePhone(input.value)) {
                    clearError(inputId);
                }
            } else if (inputId === 'workshop' && input.value) {
                clearError(inputId);
            }
        });

        input.addEventListener('input', () => {
            clearError(input.id);
        });
    });
}

/**
 * Configure les événements de paiement
 */
function setupPaymentEvents() {
    // Écouteurs pour les méthodes de paiement
    paymentRadios.forEach(radio => {
        radio.addEventListener('change', updatePaymentDetails);
    });

    // Écouteurs pour la mise à jour du résumé
    workshopSelect.addEventListener('change', updatePaymentSummary);
    levelRadios.forEach(radio => {
        radio.addEventListener('change', updatePaymentSummary);
    });

    // Formatage automatique des numéros de carte
    const cardNumber = document.getElementById('cardNumber');
    if (cardNumber) {
        cardNumber.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\s/g, '');
            let formatted = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formatted;
        });
    }

    // Formatage automatique de la date d'expiration
    const cardExpiry = document.getElementById('cardExpiry');
    if (cardExpiry) {
        cardExpiry.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            e.target.value = value;
        });
    }

    // Permettre que des chiffres pour le CVC
    const cardCVC = document.getElementById('cardCVC');
    if (cardCVC) {
        cardCVC.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, '');
        });
    }
}

/**
 * Initialise l'application
 */
function init() {
    form.addEventListener('submit', handleSubmit);
    setupRealTimeValidation();
    setupPaymentEvents();
    
    // Initialisation des détails
    updatePaymentDetails();
    updatePaymentSummary();
    
    console.log('Application initialisée');
}

// Lance l'initialisation au chargement du DOM
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
