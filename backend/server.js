const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();

// ===== MIDDLEWARE =====
app.use(cors());
app.use(express.json());

// ===== SERVE STATIC FILES =====
// Try multiple possible paths for frontend
const possiblePaths = [
    path.join(__dirname, '../frontend'),
    path.join(__dirname, '../../frontend'),
    path.join(__dirname, 'frontend'),
    path.join(process.cwd(), 'frontend'),
    path.join(process.cwd(), '../frontend'),
    '/app/frontend',
    '/workspace/frontend'
];

let staticPath = null;
for (const p of possiblePaths) {
    if (fs.existsSync(p)) {
        staticPath = p;
        console.log(`✅ Found frontend at: ${p}`);
        break;
    }
}

if (staticPath) {
    app.use(express.static(staticPath));
} else {
    console.log('⚠️ Frontend folder not found! Serving API only.');
}

// ===== IN-MEMORY DATABASE =====
let memoryDB = {
    places: [
        { _id: '1', name: 'بومية الحسن', type: 'repair', lat: 33.5731, lng: -7.5898, rating: 4.8, reviews: 128, address: 'شارع الحسن الثاني، الدار البيضاء', phone: '+212522123456', hours: '8ص - 8م', distance: 0.5, icon: 'fa-wrench', color: '#F26522', bg: '#FFF3E0', isOpen: true, createdAt: new Date() },
        { _id: '2', name: 'بومية الكبير', type: 'repair', lat: 33.5890, lng: -7.6100, rating: 4.5, reviews: 89, address: 'شارع محمد السادس، الدار البيضاء', phone: '+212522234567', hours: '9ص - 7م', distance: 1.2, icon: 'fa-wrench', color: '#F26522', bg: '#FFF3E0', isOpen: true, createdAt: new Date() },
        { _id: '3', name: 'محطة طوطال', type: 'gas', lat: 33.5600, lng: -7.5800, rating: 4.3, reviews: 256, address: 'شارع الحسن الثاني، الدار البيضاء', phone: '+212522345678', hours: '24/7', distance: 1.2, icon: 'fa-gas-pump', color: '#3B82F6', bg: '#EFF6FF', isOpen: true, createdAt: new Date() },
        { _id: '4', name: 'محطة شل', type: 'gas', lat: 33.5850, lng: -7.5950, rating: 4.1, reviews: 178, address: 'شارع الزرقطوني، الدار البيضاء', phone: '+212522456789', hours: '24/7', distance: 2.0, icon: 'fa-gas-pump', color: '#3B82F6', bg: '#EFF6FF', isOpen: true, createdAt: new Date() },
        { _id: '5', name: 'مول بياس الكبير', type: 'parts', lat: 33.5700, lng: -7.6000, rating: 4.6, reviews: 95, address: 'سوق الحد، الدار البيضاء', phone: '+212522567890', hours: '9ص - 8م', distance: 2.0, icon: 'fa-cogs', color: '#10B981', bg: '#ECFDF5', isOpen: true, createdAt: new Date() },
        { _id: '6', name: 'قطع غيار الدراجات', type: 'parts', lat: 33.5800, lng: -7.5700, rating: 4.2, reviews: 67, address: 'شارع الفداء، الدار البيضاء', phone: '+212522678901', hours: '8ص - 6م', distance: 0.8, icon: 'fa-cogs', color: '#10B981', bg: '#ECFDF5', isOpen: true, createdAt: new Date() },
        { _id: '7', name: 'خدمة إنقاذ سريع', type: 'rescue', lat: 33.5750, lng: -7.5850, rating: 4.9, reviews: 45, address: 'الدار البيضاء (متنقل)', phone: '+212661123456', hours: '24/7', distance: 0.3, icon: 'fa-ambulance', color: '#EF4444', bg: '#FEF2F2', isOpen: true, createdAt: new Date() },
        { _id: '8', name: 'إنقاذ الطرق', type: 'rescue', lat: 33.5900, lng: -7.6050, rating: 4.4, reviews: 32, address: 'الدار البيضاء (متنقل)', phone: '+212661234567', hours: '24/7', distance: 2.5, icon: 'fa-ambulance', color: '#EF4444', bg: '#FEF2F2', isOpen: true, createdAt: new Date() }
    ],
    messages: [],
    reviews: [
        { _id: 'r1', placeId: '1', name: 'عمر الفاسي', rating: 5, text: 'خدمة ممتازة وسريعة!', createdAt: new Date() },
        { _id: 'r2', placeId: '1', name: 'ياسين بنعلي', rating: 4, text: 'أسعار معقولة والعمال محترفين.', createdAt: new Date() }
    ],
    users: [],
    settings: {
        content: {
            hero: { title: 'موطوري', subtitle: 'رفيقك على الطريق', desc: 'أول تطبيق في المغرب يجمع كل خدمات الدراجات النارية في مكان واحد' },
            services: [
                { title: 'أقرب بومية تليصانص', desc: 'اعثر على أقرب ورشة تصليح في ثوانٍ. تقييمات حقيقية من مستخدمين آخرين.' },
                { title: 'أقرب محطة بنزين', desc: 'لا تبقى عالقاً - اعثر على الوقود القريب منك مع أسعار محدّثة.' },
                { title: 'أقرب مول بياس', desc: 'كل ما تحتاجه من قطع الغيار في مكان واحد. مقارنة الأسعار والجودة.' },
                { title: 'استشارة وإنقاذ', desc: 'طوارئ على الطريق؟ نحن معك 24/7. خدمة إنقاذ سريعة وموثوقة.' }
            ],
            about: { title: 'رحلتنا مع الدراجات النارية', text1: 'موطوري Motorii هو حلم تحول إلى واقع. بدأنا برؤية بسيطة: جعل حياة سائقي الدراجات النارية في المغرب أسهل.', text2: 'من ورش التصليح إلى محطات الوقود، من قطع الغيار إلى خدمات الإنقاذ - كل ما تحتاجه على الطريق بين يديك.' },
            testimonials: [
                { name: 'عمر الفاسي', role: 'سائق دراجة نارية - الرباط', text: 'أنقذني التطبيق أكثر من مرة! كنت عالقاً في الطريق السريع ووجدت أقرب ورشة في دقيقتين.' },
                { name: 'ياسين بنعلي', role: 'مقاول - الدار البيضاء', text: 'واجهة سهلة جداً والخريطة تعمل حتى بدون إنترنت. أفضل تطبيق استخدمته.' },
                { name: 'محمد الحسني', role: 'صاحب ورشة - مراكش', text: 'زادت إيراداتي بنسبة 40% منذ انضمامي للتطبيق!' }
            ]
        },
        colors: { primary: '#F26522', secondary: '#1A1A2E', accent: '#FFD700', bg: '#F8F9FA', text: '#1A1A2E', white: '#FFFFFF' },
        links: { appStore: '', playStore: '', whatsapp: '212600000000', social: { facebook: '', instagram: '', twitter: '', youtube: '' } },
        stats: { users: 10000, locations: 500, cities: 50, satisfaction: 98, downloads: 8150, rating: 4.8, visitsChart: [120, 190, 300, 250, 320, 280, 350] },
        settings: { maintenanceMode: false, enableCounters: true, enableAOS: true, showWhatsApp: true, metaTitle: 'موطوري Motorii - رفيقك على الطريق', metaDesc: 'أول تطبيق في المغرب يجمع كل خدمات الدراجات النارية في مكان واحد', metaKeywords: 'موطوري, Motorii, دراجات نارية, المغرب' }
    }
};

// ===== HELPER FUNCTIONS =====
function findPlaces(query = {}) {
    let results = [...memoryDB.places];
    if (query.type) results = results.filter(p => p.type === query.type);
    return results.sort((a, b) => b.rating - a.rating);
}

function findPlaceById(id) {
    return memoryDB.places.find(p => p._id === id) || null;
}

function addPlace(data) {
    const newPlace = { _id: String(Date.now()), ...data, createdAt: new Date() };
    memoryDB.places.push(newPlace);
    return newPlace;
}

function updatePlace(id, data) {
    const idx = memoryDB.places.findIndex(p => p._id === id);
    if (idx > -1) {
        memoryDB.places[idx] = { ...memoryDB.places[idx], ...data };
        return memoryDB.places[idx];
    }
    return null;
}

function deletePlace(id) {
    const idx = memoryDB.places.findIndex(p => p._id === id);
    if (idx > -1) {
        const deleted = memoryDB.places[idx];
        memoryDB.places.splice(idx, 1);
        return deleted;
    }
    return null;
}

// ===== EXPLICIT HTML ROUTES (Guaranteed to work) =====
function serveHtml(filename) {
    return (req, res) => {
        if (staticPath) {
            const filePath = path.join(staticPath, filename);
            if (fs.existsSync(filePath)) {
                return res.sendFile(filePath);
            }
        }
        res.status(404).send(`<h1>404 - ${filename} not found</h1><p>Static path: ${staticPath}</p>`);
    };
}

app.get('/', serveHtml('index.html'));
app.get('/index.html', serveHtml('index.html'));
app.get('/dashboard.html', serveHtml('dashboard.html'));
app.get('/app.html', serveHtml('app.html'));

// ===== API ROUTES =====

// Health Check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', mode: 'in-memory', timestamp: new Date().toISOString() });
});

// ===== PLACES =====
app.get('/api/places', (req, res) => {
    const { type } = req.query;
    const places = findPlaces(type ? { type } : {});
    res.json({ success: true, count: places.length, data: places });
});

app.get('/api/places/:id', (req, res) => {
    const place = findPlaceById(req.params.id);
    if (!place) return res.status(404).json({ success: false, error: 'Place not found' });
    const reviews = memoryDB.reviews.filter(r => r.placeId === req.params.id);
    res.json({ success: true, data: { ...place, reviews } });
});

app.post('/api/places', (req, res) => {
    const place = addPlace(req.body);
    res.status(201).json({ success: true, data: place });
});

app.put('/api/places/:id', (req, res) => {
    const place = updatePlace(req.params.id, req.body);
    if (!place) return res.status(404).json({ success: false, error: 'Place not found' });
    res.json({ success: true, data: place });
});

app.delete('/api/places/:id', (req, res) => {
    const place = deletePlace(req.params.id);
    if (!place) return res.status(404).json({ success: false, error: 'Place not found' });
    res.json({ success: true, message: 'Place deleted' });
});

// ===== MESSAGES =====
app.get('/api/messages', (req, res) => {
    res.json({ success: true, count: memoryDB.messages.length, data: memoryDB.messages });
});

app.post('/api/messages', (req, res) => {
    const { name, email, phone, message } = req.body;
    if (!name || !email || !message) {
        return res.status(400).json({ success: false, error: 'Name, email and message are required' });
    }
    const msg = { _id: String(Date.now()), name, email, phone, message, read: false, createdAt: new Date() };
    memoryDB.messages.push(msg);
    res.status(201).json({ success: true, data: msg });
});

app.put('/api/messages/:id/read', (req, res) => {
    const idx = memoryDB.messages.findIndex(m => m._id === req.params.id);
    if (idx > -1) {
        memoryDB.messages[idx].read = true;
        res.json({ success: true, data: memoryDB.messages[idx] });
    } else {
        res.status(404).json({ success: false, error: 'Message not found' });
    }
});

app.delete('/api/messages/:id', (req, res) => {
    const idx = memoryDB.messages.findIndex(m => m._id === req.params.id);
    if (idx > -1) {
        memoryDB.messages.splice(idx, 1);
        res.json({ success: true, message: 'Message deleted' });
    } else {
        res.status(404).json({ success: false, error: 'Message not found' });
    }
});

// ===== REVIEWS =====
app.get('/api/places/:id/reviews', (req, res) => {
    const reviews = memoryDB.reviews.filter(r => r.placeId === req.params.id);
    res.json({ success: true, count: reviews.length, data: reviews });
});

app.post('/api/places/:id/reviews', (req, res) => {
    const { name, rating, text } = req.body;
    const review = { _id: 'r' + Date.now(), placeId: req.params.id, name, rating, text, createdAt: new Date() };
    memoryDB.reviews.push(review);

    const reviews = memoryDB.reviews.filter(r => r.placeId === req.params.id);
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    updatePlace(req.params.id, { rating: Math.round(avgRating * 10) / 10, reviews: reviews.length });

    res.status(201).json({ success: true, data: review });
});

// ===== SITE DATA (Dashboard <-> Website) =====
app.get('/api/site-data', (req, res) => {
    res.json({ success: true, data: memoryDB.settings });
});

app.put('/api/site-data', (req, res) => {
    memoryDB.settings = { ...memoryDB.settings, ...req.body, updatedAt: Date.now() };
    res.json({ success: true, data: memoryDB.settings });
});

// ===== STATS =====
app.get('/api/stats', (req, res) => {
    const recentMessages = memoryDB.messages.slice(-5).reverse();
    res.json({
        success: true,
        data: {
            places: memoryDB.places.length,
            messages: memoryDB.messages.length,
            reviews: memoryDB.reviews.length,
            users: memoryDB.users.length,
            recentMessages
        }
    });
});

// ===== USERS =====
app.post('/api/auth/register', (req, res) => {
    const { name, email, password, phone } = req.body;
    const existing = memoryDB.users.find(u => u.email === email);
    if (existing) return res.status(400).json({ success: false, error: 'Email already exists' });

    const bcrypt = require('bcryptjs');
    bcrypt.hash(password, 10).then(hashedPassword => {
        const user = { _id: String(Date.now()), name, email, phone, password: hashedPassword };
        memoryDB.users.push(user);
        res.status(201).json({ success: true, data: { id: user._id, name: user.name, email: user.email } });
    });
});

// ===== ERROR HANDLING =====
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ success: false, error: 'Something went wrong!' });
});

// ===== START SERVER =====
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log('');
    console.log('🚀 ==========================================');
    console.log('🏍️  موطوري Motorii API Server');
    console.log('============================================');
    console.log(`🌐 Server running on: http://localhost:${PORT}`);
    console.log(`📊 API Test: http://localhost:${PORT}/api/places`);
    console.log(`💾 Mode: In-Memory (No database needed!)`);
    console.log(`📁 Static path: ${staticPath || 'NOT FOUND'}`);
    console.log('============================================');
    console.log('');
    console.log('✅ Ready! Open your browser and test:');
    console.log(`   http://localhost:${PORT}/api/places`);
    console.log('');
});