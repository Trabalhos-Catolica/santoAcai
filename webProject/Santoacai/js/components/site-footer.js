/**
 * <site-footer> — rodapé reutilizável do Santo Açaí.
 *
 * Uso:
 *   <site-footer></site-footer>
 *   <site-footer base="../"></site-footer>   <!-- páginas dentro de subpastas -->
 *
 * Atributos:
 *   base  prefixo para caminhos de imagens/links (padrão: "")
 */
class SiteFooter extends HTMLElement {
  connectedCallback() {
    const base = this.getAttribute("base") || "";
    const home = `${base}index.html`;
    const year = new Date().getFullYear();
    const WHATSAPP_URL = "https://wa.me/5547999999999"; // trocar pelo número real
    const INSTAGRAM_URL = "https://instagram.com/santoacai";

    const chevron = `<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>`;
    const icon = {
      instagram: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
      whatsapp: `<svg class="icon-fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>`,
      pin: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
      clock: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    };

    const linkItem = (label, href) => `<li><a href="${href}">${label} ${chevron}</a></li>`;

    this.innerHTML = `
      <footer class="footer">
        <div class="container footer__grid">
          <div class="footer__brand">
            <img src="${base}assets/img/logo-footer.png" alt="Santo Açaí">
            <p class="footer__slogan">Seu açaí, do seu jeito.</p>
            <p class="footer__desc">Açaí feito com carinho e entregue até você.</p>
            <div class="footer__social">
              <a href="${INSTAGRAM_URL}" target="_blank" rel="noopener" aria-label="Instagram" class="social-btn">${icon.instagram}</a>
              <a href="${WHATSAPP_URL}" target="_blank" rel="noopener" aria-label="WhatsApp" class="social-btn">${icon.whatsapp}</a>
            </div>
          </div>

          <nav class="footer__col" aria-label="Produtos">
            <h4>Produtos</h4>
            <ul>
              ${linkItem("Cardápio", `${home}#produtos`)}
              ${linkItem("Monte seu açaí", `${home}#monte`)}
              ${linkItem("Açaí", `${home}#produtos`)}
            </ul>
          </nav>

          <nav class="footer__col" aria-label="Institucional">
            <h4>Institucional</h4>
            <ul>
              ${linkItem("Sobre nós", `${home}#sobre`)}
              ${linkItem("Contato", "#")}
              ${linkItem("Perguntas frequentes", "#")}
            </ul>
          </nav>

          <div class="footer__col footer__col--contato">
            <h4>Contato</h4>
            <ul>
              <li>${icon.whatsapp}<a href="${WHATSAPP_URL}" target="_blank" rel="noopener">(47) 9 9999-9999</a></li>
              <li>${icon.instagram}<a href="${INSTAGRAM_URL}" target="_blank" rel="noopener">@santoacai</a></li>
              <li>${icon.pin}<span>Área de entrega<small>Consulte sua região</small></span></li>
              <li>${icon.clock}<span>Horário de funcionamento<small>Todos os dias, 14h às 23h</small></span></li>
            </ul>
          </div>
        </div>

        <div class="footer__bottom">
          <p>© ${year} Santo Açaí. Todos os direitos reservados.</p>
          <p><a href="#">Termos de uso</a> <span aria-hidden="true">•</span> <a href="#">Política de Privacidade</a></p>
        </div>
      </footer>
    `;
  }
}

customElements.define("site-footer", SiteFooter);
