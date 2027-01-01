# Calculadora de créditos

Simula un crédito en quetzales y comprueba cuánto pagarías al mes, cuánto se iría a intereses y cómo bajaría tu saldo. La interfaz se adapta a teléfonos y computadoras, y los cálculos se ejecutan en el navegador.

## Cómo usarla

1. Ingresa el **monto en quetzales**, la **tasa nominal anual en porcentaje** y el **plazo en meses**.
2. Alterna entre **Cuota fija** y **Cuota variable**. Los resultados se actualizan al cambiar los datos.
3. Abre **Ver tabla de pagos** para revisar la cuota, el capital, el interés y el saldo de cada mes.

| Modalidad | Cómo se calcula | Qué muestra el resumen |
| --- | --- | --- |
| Cuota fija | La cuota mensual se mantiene. Al bajar el saldo, disminuye el interés de cada pago y aumenta el abono a capital. | Cuota mensual, intereses totales y total a pagar. |
| Cuota variable | El abono mensual a capital se mantiene. Como el interés sobre el saldo baja, también baja la cuota. | Primera y última cuota, intereses totales y total a pagar. |

## Ejemplo

Con **Q50,000**, una tasa nominal anual de **14 %** y **36 meses** de plazo, la cuota fija resulta en **Q1,708.88** y los intereses totales suman **Q11,519.73**. Con cuota variable, la primera cuota es de **Q1,972.22**, la última de **Q1,405.09** y los intereses suman **Q10,791.67**.

## Supuestos del cálculo

- El interés de cada mes se calcula sobre el saldo al inicio de ese mes. La tasa mensual es la tasa nominal anual dividida entre 12.
- La tasa se mantiene durante todo el plazo. Se admite una tasa de 0 % y plazos de 1 a 600 meses.
- Los cálculos conservan su precisión interna y los importes se muestran redondeados a centavos.
- La simulación excluye seguros, comisiones y otros cargos. Una cotización puede variar según las condiciones del prestamista.

## Ejecutarla localmente

Descarga el repositorio y abre `index.html` en un navegador. Mantén juntos todos los archivos. El proyecto usa HTML, CSS y JavaScript y funciona sin instalar dependencias ni iniciar sesión.

| Archivo | Función |
| --- | --- |
| `index.html` | Formulario, resumen y tabla de pagos |
| `calculadora.js` | Validación, cálculo de cuotas y actualización de resultados |
| `styles.css` | Diseño adaptable de la interfaz |
| `tokens.css` | Colores y tipografía |
| Archivos SVG, WOFF2 y OFL | Monograma, fuentes locales y sus licencias |

La identidad visual y el monograma provienen del sistema visual de RO. Las fuentes Plus Jakarta Sans y JetBrains Mono se incluyen para que la calculadora funcione sin conexión.
