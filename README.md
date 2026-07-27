# BindX Playwright Automation
Framework de automatización QA para el proyecto **BindX - Canales Digitales Corporativos**.
---
# Objetivo

Centralizar la automatización funcional, End To End y de regresión de las Historias de Usuario correspondientes al tablero **DS (Domain Security)** utilizando Playwright y el patrón **Page Object Model (POM)**.

El framework busca:

- Reducir esfuerzo manual repetitivo.
- Aumentar cobertura funcional.
- Mejorar la detección temprana de defectos.
- Facilitar regresiones.
- Permitir integración futura con pipelines CI/CD.

---

# Alcance Actual

Historias de Usuario automatizables:

- HU1 - Login.
- HU2 - Definir credenciales definitivas.
- HU3 - Vinculación MFA.
- HU4 - Visualización y aceptación de TyC.
- HU6 - Validación de segundo factor.
- HU7 - Validación de facultades para transferencias.

---

# Tecnologías Utilizadas

- Playwright
- TypeScript
- NodeJS
- Git

---

# Arquitectura

Patrón implementado:

```txt
Page Object Model (POM)
```

Objetivos:

- Reutilización de código.
- Mantenibilidad.
- Separación entre lógica de negocio y automatización.
- Facilidad de escalabilidad.

---

# Estructura del Proyecto

```txt
bindx_playwright/

├── config/
├── pages/
├── screenshots/
├── test-results/
├── tests/
│   ├── hu1_login/
│   ├── hu2_credenciales/
│   ├── hu3_mfa/
│   ├── hu4_tyc/
│   ├── hu6_otp/
│   ├── hu7_facultades/
│   ├── e2e/
│   └── regression/
├── traces/
├── videos/
├── .env
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

# Pages

La carpeta `pages` contiene los Page Objects de cada módulo.

Ejemplos:

```txt
LoginPage.ts

ChangePasswordPage.ts

MFAPage.ts

TermsAndConditionsPage.ts

OTPValidationPage.ts

DashboardPage.ts

TransferPage.ts
```

---

# Organización de Tests

## HU1

```txt
tests/hu1_login
```

Automatizaciones relacionadas al Login.

---

## HU2

```txt
tests/hu2_credenciales
```

Automatizaciones relacionadas al cambio de contraseña.



---

## HU3

```txt
tests/hu3_mfa
```

Automatizaciones relacionadas a MFA.

---

## HU4

```txt
tests/hu4_tyc
```

Automatizaciones relacionadas a TyC.

---

## HU6

```txt
tests/hu6_otp
```

Automatizaciones relacionadas a OTP.

---

## HU7

```txt
tests/hu7_facultades
```

Automatizaciones relacionadas a facultades y transferencias.

---

## E2E

```txt
tests/e2e
```

Flujos completos de negocio.

---

## Regression

```txt
tests/regression
```

Conjunto de pruebas para regresión funcional.

---

# Convenciones de Nombres

## Scripts Playwright

Formato:

```txt
HUXX_NombreFuncionalidad.spec.ts
```

Ejemplos:

```txt
HU01_Login.spec.ts

HU02_DefinirCredenciales.spec.ts

HU03_VinculacionMFA.spec.ts

HU04_AceptacionTyC.spec.ts

HU06_ValidacionOTP.spec.ts

HU07_ValidacionFacultades.spec.ts
```

---

# Ejecución de Pruebas

## Ejecutar todas las pruebas

```bash
npx playwright test
```

---

## Ejecutar una HU específica

```bash
npx playwright test tests/hu1_login
```

---

## Ejecutar un archivo específico

```bash
npx playwright test HU01_Login.spec.ts
```

---

## Modo UI

```bash
npx playwright test --ui
```

---

## Modo Debug

```bash
npx playwright test --debug
```

---

# Evidencias

Cada ejecución genera:

- Screenshots.
- Videos.
- Traces.
- Reporte HTML.
- Resultados de ejecución.

Ubicación:

```txt
screenshots/
videos/
traces/
test-results/
```

---

# Datos de Prueba

Los datos utilizados deberán provenir del documento:

```txt
SET DE DATOS PARA PROVISIÓN DE PRUEBAS
```

Evitar hardcodear:

- Usuarios.
- Contraseñas.
- URLs.
- Secrets.
- OTP.
- Datos sensibles.

Utilizar variables de entorno.

---

# Variables de Entorno

Archivo:

```txt
.env
```

Ejemplo:

```env
BASE_URL=https://qa.bindx.com

USERNAME=testuser

PASSWORD=testpassword
```

---

# MFA y OTP

La automatización de HU3 y HU6 depende de la estrategia técnica definida para ambientes QA.

Alternativas posibles:

- Acceso al Secret TOTP.
- Endpoint OTP para QA.
- Bypass controlado.
- Estrategia definida por Desarrollo y Seguridad.

Hasta contar con dicha definición, la automatización completa de MFA y OTP permanecerá condicionada a la disponibilidad del mecanismo correspondiente.

---

# Instalación

```bash
npm install
```

# Instalación de navegadores

```bash
npx playwright install
```
---

# Buenas Prácticas

- Utilizar Page Object Model.
- Evitar datos hardcodeados.
- Mantener independencia entre escenarios.
- Reutilizar componentes comunes.
- Parametrizar datos de prueba.
- Mantener trazabilidad entre HU y automatización.
- Documentar cambios relevantes.
- Mantener los Page Objects desacoplados de la lógica de prueba.

---

# Integración Futura

El framework se encuentra preparado para futura integración con:

- Azure DevOps.
- GitHub Actions.
- Jenkins.
- XRAY.
- Pipelines CI/CD.

---

# Estado Actual

✅ Framework definido.

✅ Estructura de repositorio definida.

✅ Convenciones definidas.

✅ HU cubiertas identificadas.

✅ Estrategia de automatización definida.

🟡 Implementación de scripts en progreso.

🟡 Definición MFA/OTP pendiente.

🟡 Integración CI/CD pendiente.

---

# Mantenimiento

Toda nueva automatización deberá:

- Estar asociada a una HU.
- Mantener la nomenclatura definida.
- Utilizar Page Object Model.
- Incorporar evidencias automáticas.
- Respetar los estándares QA definidos para el proyecto.

---

# Proyecto

BindX - Canales Digitales Corporativos

Tablero: DS

Versión: 1.0