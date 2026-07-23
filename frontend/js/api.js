// ===== API CLIENT FOR MOTORII =====
// This file connects the frontend to the backend

// Change this to your backend URL after deployment
const API_BASE_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:5000/api' 
    : 'https://your-backend-url.com/api';  // ← Change after deployment

// Helper function for API calls
async function apiCall(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            ...options.headers
        },
        ...options
    };

    try {
        const response = await fetch(url, config);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Something went wrong');
        }

        return data;
    } catch (error) {
        console.error('API Error:', error);
        // Fallback to localStorage if backend is unavailable
        return { success: false, error: error.message };
    }
}

// ===== PLACES API =====

// Get all places
async function getPlaces(type = null) {
    const query = type ? `?type=${type}` : '';
    return apiCall(`/places${query}`);
}

// Get single place
async function getPlace(id) {
    return apiCall(`/places/${id}`);
}

// Create new place (Admin only)
async function createPlace(placeData) {
    return apiCall('/places', {
        method: 'POST',
        body: JSON.stringify(placeData)
    });
}

// Update place
async function updatePlace(id, placeData) {
    return apiCall(`/places/${id}`, {
        method: 'PUT',
        body: JSON.stringify(placeData)
    });
}

// Delete place
async function deletePlace(id) {
    return apiCall(`/places/${id}`, {
        method: 'DELETE'
    });
}

// ===== MESSAGES API =====

// Get all messages (Admin)
async function getMessages() {
    return apiCall('/messages');
}

// Send message from contact form
async function sendMessage(messageData) {
    return apiCall('/messages', {
        method: 'POST',
        body: JSON.stringify(messageData)
    });
}

// Mark message as read
async function markMessageRead(id) {
    return apiCall(`/messages/${id}/read`, {
        method: 'PUT'
    });
}

// Delete message
async function deleteMessage(id) {
    return apiCall(`/messages/${id}`, {
        method: 'DELETE'
    });
}

// ===== REVIEWS API =====

// Get reviews for a place
async function getReviews(placeId) {
    return apiCall(`/places/${placeId}/reviews`);
}

// Add review
async function addReview(placeId, reviewData) {
    return apiCall(`/places/${placeId}/reviews`, {
        method: 'POST',
        body: JSON.stringify(reviewData)
    });
}

// ===== SETTINGS API =====

// Get site settings
async function getSettings() {
    return apiCall('/settings');
}

// Update settings
async function updateSettings(settingsData) {
    return apiCall('/settings', {
        method: 'PUT',
        body: JSON.stringify(settingsData)
    });
}

// ===== STATS API =====

// Get dashboard stats
async function getStats() {
    return apiCall('/stats');
}

// ===== USERS API =====

// Register
async function registerUser(userData) {
    return apiCall('/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData)
    });
}

// ===== LOCALSTORAGE FALLBACK =====
// Use this when backend is not available

function saveToLocal(key, data) {
    localStorage.setItem(`motorii_${key}`, JSON.stringify(data));
}

function loadFromLocal(key) {
    const data = localStorage.getItem(`motorii_${key}`);
    return data ? JSON.parse(data) : null;
}

// ===== EXAMPLE USAGE =====

/*
// In your HTML/JS:

// Load places
const places = await getPlaces();
console.log(places.data);

// Send contact message
await sendMessage({
    name: 'أحمد',
    email: 'ahmed@email.com',
    message: 'مرحباً!'
});

// Get settings
const settings = await getSettings();
console.log(settings.data.colors.primary);

// Update settings
await updateSettings({
    heroTitle: 'موطوري الجديد',
    colors: { primary: '#FF0000' }
});
*/

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        getPlaces, getPlace, createPlace, updatePlace, deletePlace,
        getMessages, sendMessage, markMessageRead, deleteMessage,
        getReviews, addReview,
        getSettings, updateSettings,
        getStats, registerUser,
        saveToLocal, loadFromLocal
    };
}