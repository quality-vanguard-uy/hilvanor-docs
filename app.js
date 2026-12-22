const SAMPLES = {
  analisis: `<span class="tok-dim">$ hv analizar @requerimiento.md</span>

# Visualización del valor de cada cuota antes de confirmar

## Criterios de aceptación
- CA1: El cliente visualiza 1, 3 y 6 cuotas sin interés en <span class="tok-warn">[PENDIENTE: P1]</span>.
- CA2: El valor se calcula sobre el monto base <span class="tok-warn">[PENDIENTE: P2]</span> con regla de redondeo <span class="tok-warn">[PENDIENTE: P3]</span>.
- CA3: Si no cumple elegibilidad, aplica comportamiento por defecto <span class="tok-warn">[PENDIENTE: P4]</span>.

## Preguntas para cliente / negocio
- P1 <span class="tok-err">[BLOQUEANTE]</span>: ¿En qué pantalla se muestra y con qué formato?
- P2 <span class="tok-err">[BLOQUEANTE]</span>: ¿Se calcula sobre subtotal o total final?

## Preguntas para equipo técnico
- P5 <span class="tok-ok">[no bloqueante]</span>: ¿Qué módulos y cobertura de tests aplican?`,

  reviewer: `<span class="tok-dim">$ hv materializar --checkpoint CP1</span>
=== Checkpoint CP1: Backend de cuotas y API tests ===
  ✓ T1 [back] implementada y verificada (node --test: PASS)
  ✓ T3 [qa]   implementada — pendiente de auditores solo lectura

Despachando auditores (solo lectura · nivel Opus)...
  <span class="tok-err">✗ auditor-tests RECHAZÓ CP1</span>
    - <span class="tok-err">[CRITICAL][test-mock]</span> qa/tests/api/cuotas.spec.js:
      El test mockea la respuesta HTTP sin ejercitar GET /cuotas.
    - <span class="tok-warn">[HIGH][caso-negativo]</span> Falta caso negativo HTTP 400 (n=4).

  <span class="tok-ok">✓ revisor-seguridad APROBÓ CP1</span> (sin secretos ni XSS/PII)

<span class="tok-warn">→ Checkpoint bloqueado (sin commit). Detalle en .hilvanor/PROGRESS.md</span>`,

  evidencia: `<span class="tok-dim">$ hv aprobar checkpoint CP1 &amp;&amp; hv pr</span>
  <span class="tok-ok">✓ back: commiteado 8f3a1c2 en hilvanor/9c41a0e2</span>
  <span class="tok-ok">✓ qa:   commiteado 4d19b7a en hilvanor/9c41a0e2</span>

## Evidencia de pruebas (Esperado vs Observado)
| CA  | Criticidad | Esperado                     | Observado            | Estado     |
| CA1 | critico/si | 1, 3 o 6 cuotas suma = total | T1/back: PASS        | <span class="tok-ok">Verificado</span> |
| CA2 | critico/si | Rechaza 4 cuotas (HTTP 400)  | T3/qa:   PASS        | <span class="tok-ok">Verificado</span> |

## Plan de rollback
- CP1 / back: <span class="tok-warn">git revert 8f3a1c29e1b04a7d...</span>
- CP1 / qa:   <span class="tok-warn">git revert 4d19b7a8c2e51f30...</span>`
};

const outputEl = document.getElementById('terminal-output');
const tabs = document.querySelectorAll('.t-tab');

function selectTab(key) {
  outputEl.innerHTML = SAMPLES[key] || '';
  tabs.forEach((t) => {
    const active = t.dataset.tab === key;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', String(active));
  });
}

tabs.forEach((btn) => btn.addEventListener('click', () => selectTab(btn.dataset.tab)));
selectTab('analisis');

document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const target = document.querySelector(btn.dataset.copy);
    if (!target) return;
    try {
      await navigator.clipboard.writeText(target.textContent.trim());
      const prev = btn.textContent;
      btn.textContent = 'Copiado ✓';
      setTimeout(() => { btn.textContent = prev; }, 1600);
    } catch {
      btn.textContent = 'Error';
    }
  });
});

// --- Billing banners (?billing=success | ?billing=cancel) y Paddle.js v2 (?_ptxn=txn_...) ---
// Pegá acá tu Client-side Token de Paddle (test_... para Sandbox o live_... para Producción).
const PADDLE_CLIENT_TOKEN = '';

function mostrarBannerBilling(tipo, mensaje) {
  const banner = document.getElementById('billing-banner');
  const text = document.getElementById('billing-banner-text');
  if (!banner || !text) return;
  banner.classList.remove('is-success', 'is-cancel');
  banner.classList.add(tipo === 'success' ? 'is-success' : 'is-cancel');
  text.textContent = mensaje;
  banner.hidden = false;
}

function limpiarQueryBilling() {
  const url = new URL(window.location.href);
  let cambio = false;
  for (const param of ['billing', '_ptxn']) {
    if (url.searchParams.has(param)) {
      url.searchParams.delete(param);
      cambio = true;
    }
  }
  if (cambio) window.history.replaceState({}, '', url.pathname + (url.search || '') + url.hash);
}

(function initBilling() {
  const closeBtn = document.getElementById('billing-banner-close');
  const banner = document.getElementById('billing-banner');
  if (closeBtn && banner) {
    closeBtn.addEventListener('click', () => { banner.hidden = true; });
  }

  const params = new URLSearchParams(window.location.search);
  const billingState = params.get('billing');
  if (billingState === 'success') {
    mostrarBannerBilling('success', 'Pago confirmado: tu QV_LICENSE_KEY ya quedó activa con el nuevo plan, sin cambiar tu configuración MCP.');
    limpiarQueryBilling();
  } else if (billingState === 'cancel') {
    mostrarBannerBilling('cancel', 'El proceso de pago fue cancelado. Tu QV_LICENSE_KEY conserva su estado actual; podés reintentarlo cuando quieras.');
    limpiarQueryBilling();
  }

  const initPaddle = () => {
    if (!PADDLE_CLIENT_TOKEN || typeof window.Paddle === 'undefined') return;
    if (PADDLE_CLIENT_TOKEN.startsWith('test_')) {
      window.Paddle.Environment.set('sandbox');
    }
    window.Paddle.Initialize({
      token: PADDLE_CLIENT_TOKEN,
      eventCallback(ev) {
        if (ev?.name === 'checkout.completed') {
          mostrarBannerBilling('success', 'Pago confirmado: tu QV_LICENSE_KEY ya quedó activa con el nuevo plan, sin cambiar tu configuración MCP.');
          limpiarQueryBilling();
        } else if (ev?.name === 'checkout.closed' && params.has('_ptxn')) {
          limpiarQueryBilling();
        }
      },
    });
  };

  if (document.readyState === 'complete') initPaddle();
  else window.addEventListener('load', initPaddle, { once: true });
})();
