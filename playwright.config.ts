import { defineConfig, devices, type PlaywrightTestConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config({ path: './config/.env' });

// Activar o desactivar navegadores
const RUN_CHROMIUM = true;
const RUN_FIREFOX = false;
const RUN_WEBKIT = false;
const RUN_EDGE = false;
const RUN_MOBILE = false;


const projects: PlaywrightTestConfig['projects'] = [];

if (RUN_CHROMIUM) {
    projects.push({
        name: 'chromium',
        use: {
            ...devices['Desktop Chrome']
        }
    });
}

if (RUN_FIREFOX) {
    projects.push({
        name: 'firefox',
        use: {
            ...devices['Desktop Firefox']
        }
    });
}

if (RUN_WEBKIT) {
    projects.push({
        name: 'webkit',
        use: {
            ...devices['Desktop Safari']
        }
    });
}

if (RUN_EDGE) {
    projects.push({
        name: 'edge',
        use: {
            channel: 'msedge'
        }
    });
}

// Opción para ejecutar en dispositivo mobile
//// Para activarlo, cambiar RUN_MOBILE a true
//if (RUN_MOBILE) {
//    projects.push({
//        name: 'mobile-chrome',
//        use: {
//            ...devices['Pixel 5']
//        }
//    });
//}
//
// También podés usar otros dispositivos, por ejemplo:
//
// if (RUN_MOBILE) {
//     projects.push({
//         name: 'iphone-13',
//         use: {
//             ...devices['iPhone 13']
//         }
//     });
// }

export default defineConfig({
    testDir: './tests',

    reporter: [
        ['html', { open: 'always' }],
        ['list']
    ],

    use: {
        baseURL: process.env.BASE_URL,

        headless: false,

        screenshot: 'only-on-failure',

        video: 'retain-on-failure',

        trace: 'retain-on-failure'
    },

    projects
});