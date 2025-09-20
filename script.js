// Google Maps initialization
let map;
let markers = [];

// Handle Google Maps API errors
window.gm_authFailure = function() {
    console.error('Google Maps authentication error - API key may be invalid or restricted');
    document.getElementById('map-error').style.display = 'block';
};

// Sample mechanic locations - in real app, this would come from a backend
const mechanicLocations = [
    { lat: 17.5500, lng: 78.5400, name: 'Dullappally Auto Repair', rating: 4.5, speciality: 'General Repairs' },
    { lat: 17.5650, lng: 78.5550, name: 'Maisammaguda Motors', rating: 4.8, speciality: 'Engine Specialist' },
    { lat: 17.5350, lng: 78.5300, name: 'Kompally Car Service', rating: 4.3, speciality: 'Quick Service' },
    { lat: 17.5580, lng: 78.5420, name: 'Highway Auto Center', rating: 4.6, speciality: 'Heavy Vehicle Repairs' },
    { lat: 17.5720, lng: 78.5480, name: 'Express Car Care', rating: 4.4, speciality: 'AC & Electrical' },
    { lat: 17.5450, lng: 78.5320, name: 'Medchal Garage', rating: 4.2, speciality: 'Body Work' },
    { lat: 17.5620, lng: 78.5380, name: 'Elite Auto Works', rating: 4.7, speciality: 'Luxury Cars' },
    { lat: 17.5380, lng: 78.5450, name: 'Budget Car Repair', rating: 4.1, speciality: 'Economical Service' }
];

// Sample electrician locations
const electricianLocations = [
    { lat: 17.5480, lng: 78.5350, name: 'Dullappally Electric Works', rating: 4.7, speciality: 'Residential Wiring' },
    { lat: 17.5680, lng: 78.5600, name: 'Maisammaguda PowerFix', rating: 4.9, speciality: 'Emergency Repairs' },
    { lat: 17.5420, lng: 78.5250, name: 'Medchal Spark Electric', rating: 4.6, speciality: 'Lighting Installation' },
    { lat: 17.5600, lng: 78.5470, name: 'Smart Home Electricians', rating: 4.8, speciality: 'Smart Systems' },
    { lat: 17.5520, lng: 78.5330, name: 'Quick Fix Electric', rating: 4.5, speciality: 'Fast Repairs' },
    { lat: 17.5750, lng: 78.5520, name: 'Industrial Electric Co', rating: 4.4, speciality: 'Commercial Wiring' },
    { lat: 17.5360, lng: 78.5380, name: 'Reliable Electric Service', rating: 4.3, speciality: 'Maintenance' },
    { lat: 17.5640, lng: 78.5420, name: 'Modern Electric Solutions', rating: 4.6, speciality: 'Panel Upgrades' }
];

// Initialize Google Maps
function initMap() {
    try {
        // Hide error message initially
        const errorElement = document.getElementById('map-error');
        if (errorElement) {
            errorElement.style.display = 'none';
        }
        
        map = new google.maps.Map(document.getElementById('map'), {
            center: { lat: 17.5500, lng: 78.5400 },
            zoom: 13,
            styles: [
            {
                featureType: 'all',
                elementType: 'geometry',
                stylers: [{ color: '#242f3e' }]
            },
            {
                featureType: 'all',
                elementType: 'labels.text.stroke',
                stylers: [{ color: '#242f3e' }]
            },
            {
                featureType: 'all',
                elementType: 'labels.text.fill',
                stylers: [{ color: '#746855' }]
            }
        ]
        });
        
        // Determine which page we're on and add appropriate markers
        const currentPage = window.location.pathname.split('/').pop();
        if (currentPage === 'electrical.html') {
            electricianLocations.forEach(location => addMarker(location, 'electrician'));
        } else {
            mechanicLocations.forEach(location => addMarker(location, 'mechanic'));
        }

        // --- Simulate live repair members (like Rapido) ---
        // Enhanced live repair members
        const liveMembers = [
            {
                lat: 17.5450, lng: 78.5350, name: 'Repair Team 1',
                avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
                status: 'Available',
                color: 'green'
            },
            {
                lat: 17.5600, lng: 78.5500, name: 'Repair Team 2',
                avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
                status: 'Busy',
                color: 'red'
            },
            {
                lat: 17.5380, lng: 78.5280, name: 'Repair Team 3',
                avatar: 'https://randomuser.me/api/portraits/men/65.jpg',
                status: 'Available',
                color: 'green'
            },
            {
                lat: 17.5720, lng: 78.5450, name: 'Repair Team 4',
                avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
                status: 'Available',
                color: 'green'
            },
            {
                lat: 17.5550, lng: 78.5380, name: 'Repair Team 5',
                avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
                status: 'On Route',
                color: 'orange'
            },
            {
                lat: 17.5400, lng: 78.5520, name: 'Repair Team 6',
                avatar: 'https://randomuser.me/api/portraits/women/23.jpg',
                status: 'Available',
                color: 'green'
            }
        ];
        const liveMarkers = [];
        const livePaths = [];
        liveMembers.forEach(member => {
            let iconUrl;
            if (member.status === 'Available') {
                iconUrl = 'https://maps.google.com/mapfiles/ms/icons/green-dot.png';
            } else if (member.status === 'Busy') {
                iconUrl = 'https://maps.google.com/mapfiles/ms/icons/red-dot.png';
            } else if (member.status === 'On Route') {
                iconUrl = 'https://maps.google.com/mapfiles/ms/icons/orange-dot.png';
            } else {
                iconUrl = 'https://maps.google.com/mapfiles/ms/icons/blue-dot.png';
            }
            const marker = new google.maps.Marker({
                position: { lat: member.lat, lng: member.lng },
                map: map,
                title: member.name,
                icon: {
                    url: iconUrl,
                    scaledSize: new google.maps.Size(40, 40)
                },
                zIndex: 999
            });
            const infoWindow = new google.maps.InfoWindow({
                content: `
                    <div class="info-window" style="min-width:180px;display:flex;align-items:center;gap:10px;">
                        <img src="${member.avatar}" alt="avatar" style="width:48px;height:48px;border-radius:50%;border:2px solid ${member.color};">
                        <div>
                            <h3 style="margin:0;">${member.name}</h3>
                            <p style="margin:0;font-size:0.95em;">Status: <span style="color:${member.color};font-weight:bold;">${member.status}</span></p>
                        </div>
                    </div>`
            });
            marker.addListener('click', () => infoWindow.open(map, marker));
            liveMarkers.push({ marker, member, path: [{ lat: member.lat, lng: member.lng }] });
        });

        // Animate live markers and draw paths
        setInterval(() => {
            liveMarkers.forEach(obj => {
                // Move each marker randomly within a small range
                const latOffset = (Math.random() - 0.5) * 0.002;
                const lngOffset = (Math.random() - 0.5) * 0.002;
                obj.member.lat += latOffset;
                obj.member.lng += lngOffset;
                obj.marker.setPosition({ lat: obj.member.lat, lng: obj.member.lng });
                // Save path
                obj.path.push({ lat: obj.member.lat, lng: obj.member.lng });
                // Draw animated path
                if (obj.polyline) obj.polyline.setMap(null);
                obj.polyline = new google.maps.Polyline({
                    path: obj.path.slice(-20), // show last 20 points
                    geodesic: true,
                    strokeColor: obj.member.color,
                    strokeOpacity: 0.7,
                    strokeWeight: 3,
                    map: map
                });
            });
        }, 2000);
    } catch (error) {
        console.error('Error initializing map:', error);
        const errorElement = document.getElementById('map-error');
        if (errorElement) {
            errorElement.style.display = 'block';
        }
    }
}

// Add a marker to the map
function addMarker(location, type = 'mechanic') {
    const marker = new google.maps.Marker({
        position: { lat: location.lat, lng: location.lng },
        map: map,
        title: location.name,
        animation: google.maps.Animation.DROP,
        icon: type === 'electrician' ? 'https://maps.google.com/mapfiles/ms/icons/blue-dot.png' : 'https://maps.google.com/mapfiles/ms/icons/red-dot.png'
    });

    const bookingFunction = type === 'electrician' ? 'selectElectrician' : 'selectMechanic';
    
    const infoWindow = new google.maps.InfoWindow({
        content: `
            <div class="info-window">
                <h3>${location.name}</h3>
                <p>Rating: ${location.rating} ⭐</p>
                <p>Speciality: ${location.speciality}</p>
                <button onclick="${bookingFunction}('${location.name}')">Book Now</button>
            </div>
        `
    });

    marker.addListener('click', () => {
        infoWindow.open(map, marker);
    });

    markers.push(marker);
}

// Form validation and submission
function validateForm(formId) {
    const form = document.getElementById(formId);
    const inputs = form.querySelectorAll('input, select, textarea');
    let isValid = true;

    inputs.forEach(input => {
        // Remove any existing error messages first
        const existingError = input.nextElementSibling;
        if (existingError?.classList.contains('error-message')) {
            existingError.remove();
        }
        
        input.classList.remove('error');
        
        // Required field validation
        if (input.required && !input.value) {
            isValid = false;
            input.classList.add('error');
            addErrorMessage(input, 'This field is required');
        }
        
        // Email validation
        if (input.type === 'email' && input.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                isValid = false;
                input.classList.add('error');
                addErrorMessage(input, 'Please enter a valid email address');
            }
        }
        
        // Phone validation
        if (input.type === 'tel' && input.value) {
            const phoneRegex = /^[0-9\-\+\s\(\)]{10,15}$/;
            if (!phoneRegex.test(input.value)) {
                isValid = false;
                input.classList.add('error');
                addErrorMessage(input, 'Please enter a valid phone number');
            }
        }
        
        // Date validation - ensure date is not in the past
        if (input.type === 'date' && input.value) {
            const selectedDate = new Date(input.value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (selectedDate < today) {
                isValid = false;
                input.classList.add('error');
                addErrorMessage(input, 'Please select a future date');
            }
        }
    });

    return isValid;
}

// Helper function to add error messages
function addErrorMessage(input, message) {
    const errorMsg = document.createElement('span');
    errorMsg.className = 'error-message';
    errorMsg.textContent = message;
    input.parentNode.insertBefore(errorMsg, input.nextSibling);
}

// Handle form submission
function handleSubmit(event, formId) {
    event.preventDefault();
    if (validateForm(formId)) {
        const form = document.getElementById(formId);
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="loading"></span> Processing...';

        // Simulate API call
        setTimeout(() => {
            // Only show booking confirmation for booking forms
            if (formId === 'mechanic-booking' || formId === 'electrical-booking') {
                createBookingConfirmation(data, formId);
            }
            // Reset form and button
            form.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
        }, 1500);
    }
}

// Create booking confirmation
function createBookingConfirmation(data, formId) {
    // Prevent duplicate modals
    if (document.querySelector('.modal-overlay') || document.querySelector('.booking-confirmation')) {
        document.querySelectorAll('.modal-overlay, .booking-confirmation').forEach(el => el.remove());
    }

    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    document.body.appendChild(overlay);

    // Create confirmation element
    const confirmationEl = document.createElement('div');
    confirmationEl.className = 'booking-confirmation';

    // Determine service type based on form ID
    const serviceType = formId === 'mechanic-booking' ? 'Mechanic' : 'Electrician';

    // Format date and time
    const bookingDate = new Date(data.date + 'T' + data.time);
    const formattedDate = bookingDate.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    const formattedTime = bookingDate.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });

    // Get service name based on value
    let serviceName = data.service;
    if (formId === 'mechanic-booking') {
        switch(data.service) {
            case 'engine': serviceName = 'Engine Diagnostics'; break;
            case 'brake': serviceName = 'Brake Services'; break;
            case 'oil': serviceName = 'Oil Change'; break;
            case 'tire': serviceName = 'Tire Services'; break;
        }
    } else {
        switch(data.service) {
            case 'wiring': serviceName = 'Wiring Installation'; break;
            case 'circuit': serviceName = 'Circuit Repairs'; break;
            case 'lighting': serviceName = 'Lighting Setup'; break;
            case 'emergency': serviceName = 'Emergency Services'; break;
        }
    }

    // Create confirmation content
    confirmationEl.innerHTML = `
        <div class="confirmation-header">
            <h3>Booking Confirmed!</h3>
            <p>Your ${serviceType} appointment has been scheduled.</p>
        </div>
        <div class="confirmation-details">
            <p><strong>Service:</strong> ${serviceName}</p>
            <p><strong>Date & Time:</strong> ${formattedDate} at ${formattedTime}</p>
            <p><strong>Provider:</strong> ${data.mechanic || serviceType}</p>
            <p><strong>Booking Reference:</strong> #${generateBookingReference()}</p>
        </div>
        <p class="confirmation-message">We've sent a confirmation email to ${data.email}. Our team will contact you shortly to confirm your appointment.</p>
        <button class="btn close-confirmation">Close</button>
    `;

    // Add to page
    document.body.appendChild(confirmationEl);

    // Close function (idempotent)
    let closed = false;
    const closeModal = () => {
        if (closed) return;
        closed = true;
        confirmationEl.classList.add('fade-out');
        overlay.classList.add('fade-out');
        setTimeout(() => {
            if (document.body.contains(confirmationEl)) {
                document.body.removeChild(confirmationEl);
            }
            if (document.body.contains(overlay)) {
                document.body.removeChild(overlay);
            }
        }, 300);
    };

    // Add close button functionality
    confirmationEl.querySelector('.close-confirmation').addEventListener('click', closeModal);

    // Close on overlay click
    overlay.addEventListener('click', closeModal);

    // Auto close after 10 seconds
    setTimeout(closeModal, 10000);
}

// Generate a random booking reference
function generateBookingReference() {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
}

// UI Enhancements
document.addEventListener('DOMContentLoaded', () => {

    // Add smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Add form submission handlers
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => handleSubmit(e, form.id));
        // Add real-time validation
        setupRealTimeValidation(form);
    });

    // Add animation classes to elements
    const animatedElements = document.querySelectorAll('.service-card, .why-choose-item');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    });
    animatedElements.forEach(element => observer.observe(element));

    // Set minimum date for date inputs to today
    const dateInputs = document.querySelectorAll('input[type="date"]');
    const today = new Date().toISOString().split('T')[0];
    dateInputs.forEach(input => {
        input.min = today;
    });

    // --- Enhanced Chatbot logic ---
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotContainer = document.getElementById('chatbot-container');
    const chatbotClose = document.getElementById('chatbot-close');
    const chatbotForm = document.getElementById('chatbot-form');
    const chatbotInput = document.getElementById('chatbot-input');
    const chatbotMessages = document.getElementById('chatbot-messages');

    let chatbotOpen = false;

    function openChatbot() {
        chatbotContainer.classList.remove('chatbot-hidden', 'chatbot-closing');
        chatbotOpen = true;
        setTimeout(() => {
            chatbotInput.focus();
        }, 300);
        // Add initial message if no messages exist
        if (chatbotMessages.children.length === 0) {
            appendMessage('Hello! How can I help you with your home service needs today? 👋', 'bot');
        }
    }

    function closeChatbot() {
        chatbotContainer.classList.add('chatbot-closing');
        chatbotOpen = false;
        setTimeout(() => {
            chatbotContainer.classList.add('chatbot-hidden');
            chatbotContainer.classList.remove('chatbot-closing');
        }, 300);
    }

    if (chatbotToggle && chatbotContainer) {
        chatbotToggle.addEventListener('click', () => {
            if (chatbotOpen) {
                closeChatbot();
            } else {
                openChatbot();
            }
        });
    }
    
    if (chatbotClose && chatbotContainer) {
        chatbotClose.addEventListener('click', closeChatbot);
    }

    // Close chatbot when clicking outside
    document.addEventListener('click', (e) => {
        if (chatbotOpen && !chatbotContainer.contains(e.target) && !chatbotToggle.contains(e.target)) {
            closeChatbot();
        }
    });

    // Handle escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && chatbotOpen) {
            closeChatbot();
        }
    });

    // Chatbot Q&A logic
    // Chatbot state for booking
    let bookingState = null;
    let bookingData = {};

    const chatbotAnswers = [
        {
            keywords: ['about', 'company', 'who are you', 'what is this'],
            answer: 'We are Home Services, your trusted partner for mechanic and electrical repairs. Our certified professionals provide fast, reliable, and quality service for your home and vehicle.'
        },
        {
            keywords: ['hours', 'open', 'close', 'working time', 'timing'],
            answer: 'Our services are available 7 days a week, from 8:00 AM to 8:00 PM. Emergency services are available 24/7.'
        },
        {
            keywords: ['guarantee', 'warranty', 'assurance'],
            answer: 'Yes, we offer a satisfaction guarantee and warranty on all our repairs. If you have any issues, just contact us and we will make it right.'
        },
        {
            keywords: ['payment', 'pay', 'card', 'cash', 'online'],
            answer: 'We accept payments via cash, credit/debit cards, and secure online payment methods.'
        },
        {
            keywords: ['location', 'area', 'city', 'where do you serve'],
            answer: 'We currently serve the New York City area and nearby neighborhoods.'
        },
        {
            keywords: ['safety', 'covid', 'precaution', 'clean'],
            answer: 'Our team follows strict safety and hygiene protocols, including masks, sanitization, and contactless service options.'
        },
        {
            keywords: ['how long', 'duration', 'time taken', 'service time'],
            answer: 'Most repairs are completed within 1-2 hours. Some complex jobs may take longer, but we always keep you informed.'
        },
        {
            keywords: ['service', 'offer', 'provide', 'what can you do', 'available'],
            answer: 'We offer a wide range of services:\n- Electrical: Residential wiring, circuit repairs, lighting installation, emergency repairs.\n- Mechanic: Engine diagnostics, brake services, oil change, tire services, and more.\nLet me know if you want details about a specific service!'
        },
        {
            keywords: ['book', 'appointment', 'how to book', 'schedule'],
            answer: '__BOOKING_START__'
        },
        {
            keywords: ['contact', 'email', 'phone', 'reach'],
            answer: 'You can contact us by filling out the booking form, using this chat, or emailing support@homeservices.com. We respond quickly to all inquiries!'
        },
        {
            keywords: ['location', 'where', 'nearby', 'find'],
            answer: 'We serve the New York City area. Use the map to find providers near you, or tell me your location and I can help you find the closest service.'
        },
        {
            keywords: ['price', 'cost', 'charge', 'how much'],
            answer: 'Our prices depend on the service type. For example:\n- Electrical wiring: from ₹8,300\n- Circuit repairs: from ₹6,640\n- Lighting installation: from ₹4,980\n- Engine diagnostics: from ₹4,150\n- Brake services: from ₹6,640\n- Oil change: from ₹3,320\n- Tire services: from ₹2,490\nFor an exact quote, please specify your service.'
        },
        {
            keywords: ['emergency', 'urgent', 'asap'],
            answer: 'We offer 24/7 emergency repair services for both electrical and mechanic issues. Use the chat to book an emergency visit or select "Emergency Services" in the booking form.'
        },
        {
            keywords: ['thank', 'thanks', 'thank you'],
            answer: 'You’re welcome! If you have more questions, feel free to ask.'
        },
        {
            keywords: ['hi', 'hello', 'hey'],
            answer: 'Hello! How can I assist you with your home or vehicle service needs today?'
        }
    ];

    function getChatbotAnswer(question) {
        const q = question.toLowerCase();
        for (const item of chatbotAnswers) {
            if (item.keywords.some(kw => q.includes(kw))) {
                return item.answer;
            }
        }
        return 'Sorry, I didn’t understand that. Please ask about our services, booking, or contact info!';
    }

    function appendMessage(text, sender = 'user') {
        const msg = document.createElement('div');
        msg.className = `chatbot-message chatbot-message-${sender}`;
        
        // Handle line breaks in bot messages
        if (sender === 'bot' && text.includes('\n')) {
            msg.innerHTML = text.replace(/\n/g, '<br>');
        } else {
            msg.textContent = text;
        }
        
        chatbotMessages.appendChild(msg);
        
        // Smooth scroll to bottom
        setTimeout(() => {
            chatbotMessages.scrollTo({
                top: chatbotMessages.scrollHeight,
                behavior: 'smooth'
            });
        }, 50);
        
        // Add typing indicator for bot messages
        if (sender === 'bot') {
            msg.style.opacity = '0';
            setTimeout(() => {
                msg.style.opacity = '1';
            }, 100);
        }
    }

    function startBookingFlow() {
        bookingState = 'service';
        bookingData = {};
        appendMessage('Great! What type of service do you need? (Electrical, Mechanic, Emergency)', 'bot');
    }

    function handleBookingStep(input) {
        if (bookingState === 'service') {
            const val = input.toLowerCase();
            if (val.includes('electric')) {
                bookingData.serviceType = 'Electrical';
                bookingState = 'service-detail';
                appendMessage('What electrical service do you need? (Wiring, Circuit Repairs, Lighting, Emergency)', 'bot');
            } else if (val.includes('mechanic')) {
                bookingData.serviceType = 'Mechanic';
                bookingState = 'service-detail';
                appendMessage('What mechanic service do you need? (Engine Diagnostics, Brake Services, Oil Change, Tire Services)', 'bot');
            } else if (val.includes('emergency')) {
                bookingData.serviceType = 'Emergency';
                bookingState = 'date';
                appendMessage('Please provide your preferred date for the service (YYYY-MM-DD):', 'bot');
            } else {
                appendMessage('Please specify "Electrical", "Mechanic", or "Emergency".', 'bot');
            }
        } else if (bookingState === 'service-detail') {
            bookingData.serviceDetail = input;
            bookingState = 'date';
            appendMessage('Please provide your preferred date for the service (YYYY-MM-DD):', 'bot');
        } else if (bookingState === 'date') {
            // Basic date validation
            if (!/^\d{4}-\d{2}-\d{2}$/.test(input)) {
                appendMessage('Please enter the date in YYYY-MM-DD format.', 'bot');
                return;
            }
            bookingData.date = input;
            bookingState = 'time';
            appendMessage('At what time? (e.g., 14:00)', 'bot');
        } else if (bookingState === 'time') {
            // Basic time validation
            if (!/^([01]?\d|2[0-3]):[0-5]\d$/.test(input)) {
                appendMessage('Please enter the time in HH:MM (24-hour) format.', 'bot');
                return;
            }
            bookingData.time = input;
            bookingState = 'name';
            appendMessage('Please provide your name:', 'bot');
        } else if (bookingState === 'name') {
            bookingData.name = input;
            bookingState = 'email';
            appendMessage('Please provide your email address:', 'bot');
        } else if (bookingState === 'email') {
            if (!/^.+@.+\..+$/.test(input)) {
                appendMessage('Please enter a valid email address.', 'bot');
                return;
            }
            bookingData.email = input;
            bookingState = 'phone';
            appendMessage('Please provide your phone number:', 'bot');
        } else if (bookingState === 'phone') {
            if (!/^[0-9\-\+\s\(\)]{10,15}$/.test(input)) {
                appendMessage('Please enter a valid phone number.', 'bot');
                return;
            }
            bookingData.phone = input;
            bookingState = 'confirm';
            // Show summary
            let summary = `Booking Summary:\nService: ${bookingData.serviceType}`;
            if (bookingData.serviceDetail) summary += ` - ${bookingData.serviceDetail}`;
            summary += `
Date: ${bookingData.date}
Time: ${bookingData.time}
Name: ${bookingData.name}
Email: ${bookingData.email}
Phone: ${bookingData.phone}`;
            appendMessage(summary, 'bot');
            appendMessage('Type "confirm" to submit your booking or "cancel" to abort.', 'bot');
        } else if (bookingState === 'confirm') {
            if (input.toLowerCase() === 'confirm') {
                appendMessage('Thank you! Your booking has been received. We will contact you soon to confirm your appointment.', 'bot');
                bookingState = null;
                bookingData = {};
            } else if (input.toLowerCase() === 'cancel') {
                appendMessage('Booking cancelled. If you need anything else, just ask!', 'bot');
                bookingState = null;
                bookingData = {};
            } else {
                appendMessage('Please type "confirm" to submit or "cancel" to abort.', 'bot');
            }
        }
    }

    if (chatbotForm) {
        chatbotForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const userInput = chatbotInput.value.trim();
            if (!userInput) return;
            
            // Add user message
            appendMessage(userInput, 'user');
            
            // Clear input immediately
            chatbotInput.value = '';
            
            // Show typing indicator
            const typingIndicator = document.createElement('div');
            typingIndicator.className = 'chatbot-message chatbot-message-bot typing-indicator';
            typingIndicator.innerHTML = '<span></span><span></span><span></span>';
            typingIndicator.id = 'typing-indicator';
            chatbotMessages.appendChild(typingIndicator);
            
            // Scroll to show typing indicator
            setTimeout(() => {
                chatbotMessages.scrollTo({
                    top: chatbotMessages.scrollHeight,
                    behavior: 'smooth'
                });
            }, 50);

            // Handle response after delay
            setTimeout(() => {
                // Remove typing indicator
                const indicator = document.getElementById('typing-indicator');
                if (indicator) {
                    indicator.remove();
                }
                
                // If in booking flow, handle step
                if (bookingState) {
                    handleBookingStep(userInput);
                    return;
                }

                // Otherwise, normal Q&A
                const answer = getChatbotAnswer(userInput);
                if (answer === '__BOOKING_START__') {
                    startBookingFlow();
                } else {
                    appendMessage(answer, 'bot');
                }
            }, Math.random() * 1000 + 500); // Random delay between 500-1500ms
        });
        
        // Auto-resize input on mobile
        chatbotInput.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = Math.min(this.scrollHeight, 120) + 'px';
        });
    }
});

// Setup real-time form validation
function setupRealTimeValidation(form) {
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        // Validate on blur
        input.addEventListener('blur', () => {
            validateInput(input);
        });
        
        // For select elements, validate on change
        if (input.tagName === 'SELECT') {
            input.addEventListener('change', () => {
                validateInput(input);
            });
        }
        
        // For text inputs, validate after typing stops
        if (input.type === 'text' || input.type === 'email' || input.type === 'tel' || input.tagName === 'TEXTAREA') {
            let typingTimer;
            input.addEventListener('input', () => {
                clearTimeout(typingTimer);
                typingTimer = setTimeout(() => {
                    validateInput(input);
                }, 500);
            });
        }
    });
}

// Validate a single input
function validateInput(input) {
    // Remove any existing error messages
    const existingError = input.nextElementSibling;
    if (existingError?.classList.contains('error-message')) {
        existingError.remove();
    }
    
    input.classList.remove('error');
    
    // Required field validation
    if (input.required && !input.value) {
        input.classList.add('error');
        addErrorMessage(input, 'This field is required');
        return false;
    }
    
    // Email validation
    if (input.type === 'email' && input.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(input.value)) {
            input.classList.add('error');
            addErrorMessage(input, 'Please enter a valid email address');
            return false;
        }
    }
    
    // Phone validation
    if (input.type === 'tel' && input.value) {
        const phoneRegex = /^[0-9\-\+\s\(\)]{10,15}$/;
        if (!phoneRegex.test(input.value)) {
            input.classList.add('error');
            addErrorMessage(input, 'Please enter a valid phone number');
            return false;
        }
    }
    
    // Date validation - ensure date is not in the past
    if (input.type === 'date' && input.value) {
        const selectedDate = new Date(input.value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            input.classList.add('error');
            addErrorMessage(input, 'Please select a future date');
            return false;
        }
    }
    
    return true;
}

// Select mechanic from map
function selectMechanic(mechanicName) {
    const mechanicSelect = document.querySelector('select[name="mechanic"]');
    if (mechanicSelect) {
        mechanicSelect.value = mechanicName;
        document.querySelector('#booking-section').scrollIntoView({ behavior: 'smooth' });
    }
}

// Select electrician from map
function selectElectrician(electricianName) {
    // In a real app, you would have a dropdown for electricians
    // For now, we'll just scroll to the booking section
    document.querySelector('#booking-section').scrollIntoView({ behavior: 'smooth' });
    // Display a message about the selected electrician
    alert(`You selected ${electricianName}. Please complete the booking form below.`);
}