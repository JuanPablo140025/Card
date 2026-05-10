class KanbanCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }

    static get observedAttributes() {
        return ["titulo", "responsable", "prioridad"];
    }

    connectedCallback() {
        this.render();
    }

    attributeChangedCallback() {
        if (this.shadowRoot) {
            this.render();
        }
    }

    render() {
        let titulo = this.getAttribute("titulo") || "Sin título";
        let responsable = this.getAttribute("responsable") || "Sin asignar";
        let prioridad = this.getAttribute("prioridad") || "baja";

        let colorPrioridad = "#3fb950";
        let etiqueta = "Baja";

        if (prioridad === "media") {
            colorPrioridad = "#d29922";
            etiqueta = "Media";
        }

        if (prioridad === "alta") {
            colorPrioridad = "#f85149";
            etiqueta = "Alta";
        }

        const palabras = responsable.split(" ");
        const iniciales =
            (palabras[0]?.[0] || "") +
            (palabras[1]?.[0] || "");

        this.shadowRoot.innerHTML = `
            <style>
                *{
                    box-sizing:border-box;
                    font-family:'Outfit', sans-serif;
                }

                .card{
                    background:#0e1117;
                    border:1px solid #30363d;
                    border-left:4px solid ${colorPrioridad};
                    border-radius:12px;
                    padding:16px;
                    transition:.2s;
                    cursor:grab;
                }

                .card:hover{
                    transform:translateY(-2px);
                    box-shadow:0 10px 20px rgba(0,0,0,.25);
                }

                .top{
                    display:flex;
                    justify-content:space-between;
                    align-items:flex-start;
                    gap:10px;
                }

                .titulo{
                    color:#e6edf3;
                    font-size:15px;
                    font-weight:600;
                    line-height:1.4;
                    flex:1;
                }

                .eliminar{
                    background:none;
                    border:none;
                    color:#8b949e;
                    cursor:pointer;
                    font-size:18px;
                    transition:.2s;
                }

                .eliminar:hover{
                    color:#f85149;
                    transform:scale(1.15);
                }

                .footer{
                    margin-top:16px;
                    display:flex;
                    justify-content:space-between;
                    align-items:center;
                    gap:10px;
                }

                .responsable-grupo{
                    display:flex;
                    align-items:center;
                    gap:10px;
                }

                .avatar{
                    width:34px;
                    height:34px;
                    border-radius:50%;
                    background:linear-gradient(135deg,#58a6ff,#1f6feb);
                    color:white;
                    font-size:12px;
                    font-weight:700;
                    display:flex;
                    align-items:center;
                    justify-content:center;
                    flex-shrink:0;
                }

                .nombre{
                    color:#8b949e;
                    font-size:13px;
                }

                .badge{
                    background:${colorPrioridad}22;
                    color:${colorPrioridad};
                    padding:5px 10px;
                    border-radius:999px;
                    font-size:12px;
                    font-weight:700;
                }
            </style>

            <div class="card">
                <div class="top">
                    <p class="titulo">${titulo}</p>
                    <button class="eliminar">✕</button>
                </div>

                <div class="footer">
                    <div class="responsable-grupo">
                        <div class="avatar">${iniciales.toUpperCase()}</div>
                        <span class="nombre">${responsable}</span>
                    </div>

                    <span class="badge">${etiqueta}</span>
                </div>
            </div>
        `;

        this.shadowRoot.querySelector(".eliminar").addEventListener("click", () => {
            const confirmar = confirm("¿Eliminar esta tarjeta?");
            if (!confirmar) return;

            this.remove();

            this.dispatchEvent(
                new CustomEvent("tarjeta-eliminada", {
                    bubbles: true,
                    composed: true
                })
            );
        });
    }
}

customElements.define("kanban-card", KanbanCard);