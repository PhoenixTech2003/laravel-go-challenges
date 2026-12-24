import '../css/app.css';
import { createInertiaApp } from '@inertiajs/react';
import Layout from './layouts/MainLayout';

void createInertiaApp({
    serverHead: true,
    layout: () => Layout,
    progress: {
        color: '#F53003',
    },
});
