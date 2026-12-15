# Guía de contribución: flujo de trabajo con Git Flow

Este repositorio contiene dos proyectos:

| Carpeta       | Contenido                              |
|---------------|----------------------------------------|
| `dssd-front/` | Landing page (React + Vite + Tailwind) |
| `dssd_back/`  | API de solicitudes (Django)            |

Ambos se versionan juntos con **Git Flow**.

---

## 1. Ramas

| Rama        | Propósito                                   | Se crea desde | Se integra en      |
|-------------|---------------------------------------------|---------------|--------------------|
| `main`      | Código en producción. Cada merge lleva tag. | —             | —                  |
| `develop`   | Integración de lo próximo a publicar.       | —             | —                  |
| `feature/*` | Una funcionalidad o cambio.                 | `develop`     | `develop`          |
| `release/*` | Preparar una versión para producción.       | `develop`     | `main` y `develop` |
| `hotfix/*`  | Corrección urgente en producción.           | `main`        | `main` y `develop` |

**Reglas:**

- Nunca se hace commit directo en `main`.
- En `develop` solo entran merges de `feature/*`, `release/*` y `hotfix/*`.
- Los nombres de rama van en minúsculas y con guiones: `feature/modal-cotizacion`, `hotfix/1.1.1`.

---

## 2. Configuración inicial (una vez por equipo)

Requiere [git-flow AVH](https://github.com/petervanderdoes/gitflow-avh). Viene incluido en Git for Windows.

```bash
git flow init -d
git config gitflow.prefix.versiontag v
```

Esto configura `main` como rama de producción, `develop` como rama de integración, los prefijos `feature/`, `release/` y `hotfix/`, y los tags con el formato `v1.2.3`.

---

## 3. Flujos

### Nueva funcionalidad

```bash
git checkout develop && git pull
git flow feature start nombre-corto
# ... commits ...
git flow feature publish nombre-corto  # opcional: sube la rama para respaldo o revisión
git flow feature finish nombre-corto   # integra en develop y borra la rama
git push origin develop
```

### Publicar una versión (de develop a main)

```bash
git checkout develop && git pull
git flow release start 1.2.0
# Actualizar "version" en dssd-front/package.json y hacer commit:
#   chore(release): 1.2.0
git flow release finish -m "Release 1.2.0" 1.2.0
git push origin main develop --tags
```

`release finish` integra la rama en `main`, crea el tag `v1.2.0`, integra los cambios de vuelta en `develop` y borra la rama del release.

### Corrección urgente en producción

```bash
git checkout main && git pull
git flow hotfix start 1.2.1
# ... corrección + actualizar versión en package.json ...
git flow hotfix finish -m "Hotfix 1.2.1" 1.2.1
git push origin main develop --tags
```

---

## 4. Versionado

Se usa [SemVer](https://semver.org/lang/es/): `MAYOR.MENOR.PARCHE`.

| Cambio                                                  | Ejemplo         |
|---------------------------------------------------------|-----------------|
| **MAYOR**: cambio incompatible (API, rediseño total)    | `1.4.2 → 2.0.0` |
| **MENOR**: funcionalidad nueva compatible               | `1.4.2 → 1.5.0` |
| **PARCHE**: corrección de errores (normalmente hotfix)  | `1.4.2 → 1.4.3` |

La versión de `dssd-front/package.json` debe coincidir con el último tag.

---

## 5. Mensajes de commit

Se usa [Conventional Commits](https://www.conventionalcommits.org/es/):

```
<tipo>(<alcance opcional>): <descripción en minúsculas, en presente>
```

| Tipo       | Uso                                         |
|------------|---------------------------------------------|
| `feat`     | Funcionalidad nueva                         |
| `fix`      | Corrección de error                         |
| `style`    | Cambios visuales o de formato, sin lógica   |
| `refactor` | Reestructura de código sin cambiar comportamiento |
| `docs`     | Documentación                               |
| `chore`    | Configuración, dependencias, versiones      |

Alcances sugeridos: `front`, `back`, `form`, `modal`, `hero`, etc.

Ejemplos:

```
feat(form): agregar rangos de presupuesto mayores a $20,000
fix(modal): cerrar con la tecla Escape
chore(release): 1.1.0
```

---

## 6. Antes de integrar en develop

En `dssd-front/`:

```bash
npm run lint
npm run build
```

Ambos deben terminar sin errores.

---

## 7. Historial de versiones

| Versión | Descripción                                                      |
|---------|------------------------------------------------------------------|
| v1.0.0  | Primera versión en producción                                    |
| v1.0.1  | Hotfix: actualización de archivo base / vista de API             |
| v1.1.0  | Rediseño de la landing, nueva modal y nuevos rangos de presupuesto |
