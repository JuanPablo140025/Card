class KanbanColumn extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }

    static get observedAttributes() {
        return ["titulo", "color"];
    }

    connectedCallback() {
        this.render();
    }

    attributeChangedCallback() {
        this.render();
    }

    render() {
        const titulo = this.getAttribute("titulo") || "Columna";
        const color = this.getAttribute("color") || "#8b949e";

        // contar tarjetas reales
        const tarjetas = [...this.children].filter(
            el => el.tagName.toLowerCase() === "kanban-card"
        );

        const total = tarjetas.length;

        // si no hay tarjetas mostrar mensaje
        const contenido = total === 0
            ? `
                <div class="vacio">
                    <div class="icono">✓</div>
                    <p>Todo al día</p>
                    <span>No hay tareas aquí</span>
                </div>
              `
            : `<slot></slot>`;

        this.shadowRoot.innerHTML = `
            <style>
                :host{
                    display:block;
                }

                .columna{
                    background:#161b22;
                    border:1px solid #30363d;
                    border-radius:16px;
                    padding:16px;
                    min-height:520px;
                }

                .columna-header{
                    display:flex;
                    justify-content:space-between;
                    align-items:center;
                    margin-bottom:18px;
                    padding-bottom:12px;
                    border-bottom:2px solid ${color};
                }

                .columna-titulo{
                    font-size:16px;
                    font-weight:700;
                    color:#e6edf3;
                }

                .columna-contador{
                    font-size:14px;
                    font-weight:800;
                    color:${color};
                }

                .columna-body{
                    display:flex;
                    flex-direction:column;
                    gap:12px;
                    min-height:420px;
                }

                .vacio{
                    flex:1;
                    display:flex;
                    flex-direction:column;
                    justify-content:center;
                    align-items:center;
                    text-align:center;
                    color:#8b949e;
                    gap:8px;
                    min-height:380px;
                }

                .icono{
                    width:60px;
                    height:60px;
                    border-radius:50%;
                    background:#0e1117;
                    border:1px solid #30363d;
                    display:flex;
                    align-items:center;
                    justify-content:center;
                    font-size:28px;
                    color:#3fb950;
                }

                .vacio p{
                    font-size:18px;
                    font-weight:700;
                    color:#e6edf3;
                }

                .vacio span{
                    font-size:14px;
                    color:#8b949e;
                }

                ::slotted(button){
                    margin-top:6px;
                }
            </style>

            <div class="columna">
                <div class="columna-header">
                    <span class="columna-titulo">${titulo}</span>
                    <span class="columna-contador">${total}</span>
                </div>

                <div class="columna-body">
                    ${contenido}
                </div>
            </div>
        `;
    }
}

customElements.define("kanban-column", KanbanColumn);