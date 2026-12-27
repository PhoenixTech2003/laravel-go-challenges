import '../css/app.css';
import { createInertiaApp, router } from '@inertiajs/react';
import Layout from './layouts/MainLayout';

// Prefetched pages would otherwise show the old articles after a change.
router.on('start', (event) => {
    if (event.detail.visit.method !== 'get') {
        router.flushAll();
    }
});

void createInertiaApp({
    serverHead: true,
    layout: () => Layout,
    progress: {
        color: '#F53003',
    },
});
