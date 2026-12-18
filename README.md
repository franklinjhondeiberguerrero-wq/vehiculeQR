# vehiculeQR
Una pagina web que permite llevar el historial de cambio de diversas partes de un vehiculo el cual se apoya en QR's escaneables para ser identificados.

# Preparar entorno de pruebas
## Para Django - Crear entorno virtual e instalar dependencias 
* Windows
```
python -m venv venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

* Linux
```
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

## Para Django - Iniciar proyecto (Windows / Linux)
```
cd motoQR
python manage.py makemigrations login main
python manage.py migrate
python manage.py runserver 127.0.0.0:8000
```
Nota: La ip:port de 127.0.0.0:8000 es necesaria para consultar el QR generado en el proyecto de manera correcta

## Para Django - Crear super usuario para Django Admin
```python manage.py createsuperuser```

## Para Vite
### Para instalarlo
* Windows - Usar el instalador oficial ([Link](https://nodejs.org/en/download))

* Linux (General) - Seguir pasos de la pagina oficial segun la distribucion ([Link](https://nodejs.org/en/download))
* Linux (ArchLinux):
```sudo pacman -S nodejs npm```

### Para instalar las dependencias
```npm i react-router-dom react-hot-toast axios react-hook-form```

### Correr en modo desarrollo
```cd client/ && npm run dev```

# Modelo V

Todas sus fases tienen una contraparte que prueba a esta. La V se divide en 2 ramas, la izquierda es el ciclo de vida de desarrollo del software. La derecha es el ciclo de vida de pruebas de software (Equipo editorial de guru99. [2026]).

> *Este material solo cubre la fase de verificación, osea, la izquierda

## Fases

### ANÁLISIS DE REQUISITOS (Análisis de requisitos comerciales)

Es el inicio del proceso del modelo en V con el cual se obtienen y documentan los requisitos funcionales (Lo que ve/interactuá el usuario) y no funcionales (El sistema, base de datos, osea, cosas que no ve el usuario) (Equipo editorial de guru99. [2026] & Valera F. [2026]).

### DISEÑO DE SISTEMA

Acá se traduce lo que se necesita (requisitos) del sistema, para disenar el como se solucionara el problema. Osea la arquitectura general del sistema, que comprende a los requisitos del hardware a utilizar (potencia de computo, RAM, ROM, banda ancha), los componentes de software (tecnologías como lenguajes de programación, paquetes de Python, Linux, y demás)y la infraestructura de redes (Equipo editorial de guru99. [2026]).

### DISEÑO DE ALTO NIVEL (ArchiDiseno arquitectónico)

Se clasifican los módulos o componentes manejables en el sistema, en el que se emplean patrones de diseño en cuanto a clases (para una mejor legibilidad de código a largo plazo), así como las tecnologías a utilizar (explicado anteriormente en el diseño del sistema) (Equipo editorial de guru99. [2026] & freeCodeCamp.org. [2023]).

### DISEÑO DE BAJO NIVEL (Diseño de módulos)

En esta, se diseñan los módulos, osea, se detalla que hará cada componente en el sistema, identificándose de manera individual, su forma de actuar, y gracias a esta, se pueden reconocer dependencias en el sistema (como una función que se utiliza en mas de 1 solo modulo). Por lo tanto, en esta se realiza una documentación del diseño que varia según el proyecto a realizarán en la que se consta de diseño / diagramas detallados, diseños de la base de datos, especificaciones de API y casos de prueba unitarios completos (Equipo editorial de guru99. [2026]).

### CODIFICACIÓN

Por otro lado, en la codificación se implementan, o mejor dicho, se llevan a la realidad los diseños realizados previamente, usándose estos de guiá (evidentemente), así como considerarse estándares de codificación (como la forma de tipado `camelCase` o `snake_case`), correctas practicas de la programación (como la documentación / anotaciones en el código), y demás (Equipo editorial de guru99. [2026]).

## Bibliografía (APA 5ta Edicion)

* Equipo editorial de guru99. (2026, 10 de octubre). Modelo V en pruebas de software. Guru99. Consultado el 25 de noviembre de 2026, de https://www.guru99.com/es/v-model-software-testing.html
* freeCodeCamp.org. (2023, 13 de septiembre). Los 3 tipos de patrones de diseño que todo desarrollador debería saber (con códigos de ejemplo de cada uno) (S. Mendez, Trad.). freeCodeCamp.org. Consultado el 25 de noviembre de 2026, de https://www.freecodecamp.org/espanol/news/los-3-tipos-de-patrones-de-diseno-que-todo-desarrollador-deberia-saber-con-codigos-de-ejemplo-de-cada-uno/
* Valera F. (2026, 24 de agosto). Requisitos funcionales VS no funcionales (con ejemplos). Visure Solutions. Consultado el 25 de noviembre de 2026, de https://visuresolutions.com/es/alm-guide/functional-vs-non-functional-requirements/
