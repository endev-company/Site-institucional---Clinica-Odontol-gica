const db = {
    tratamentos: [
        { id: 1, title: "Implantes Dentários", desc: "Recupere sua autoconfiança com implantes de titânio de alta precisão, garantindo estética e funcionalidade perfeitas, idênticas aos dentes naturais.", icon: "ph-tooth", duracao: "3 a 6 meses", preco: "Sob avaliação" },
        { id: 2, title: "Clareamento a Laser", desc: "Dentes visivelmente mais brancos em uma única sessão. Utilizamos tecnologia indolor que protege o esmalte e previne a sensibilidade.", icon: "ph-sparkle", duracao: "1 hora", preco: "A partir de R$ 800" },
        { id: 3, title: "Lentes de Contato", desc: "Facetas de porcelana ultrafinas desenhadas digitalmente para transformar o formato, tamanho e a cor do seu sorriso de forma permanente.", icon: "ph-diamond", duracao: "2 a 3 sessões", preco: "Sob consulta" },
        { id: 4, title: "Ortodontia Invisível", desc: "Alinhadores transparentes sob medida. O tratamento ortodôntico mais rápido, confortável e totalmente imperceptível do mercado.", icon: "ph-smiley", duracao: "6 a 18 meses", preco: "A partir de R$ 4.500" },
        { id: 5, title: "Harmonização Orofacial", desc: "Procedimentos estéticos seguros como Botox e preenchimento com ácido hialurônico para equilibrar, rejuvenescer e realçar os traços do seu rosto.", icon: "ph-magic-wand", duracao: "40 minutos", preco: "A partir de R$ 1.200" },
        { id: 6, title: "Clínica Geral & Prevenção", desc: "Check-ups completos com câmera intraoral, limpezas profundas (profilaxia) e restaurações estéticas para manter sua saúde bucal sempre em dia.", icon: "ph-first-aid", duracao: "45 minutos", preco: "A partir de R$ 250" }
    ],
    equipe: [
        { id: 1, nome: "Dr. Roberto Almeida", cro: "CRO-SP 12345", especialidade: "Implantodontia e Cirurgia", bio: "Com mais de 15 anos de experiência, é referência nacional em reabilitação oral e protocolos de carga imediata. Palestrante internacional." },
        { id: 2, nome: "Dra. Camila Soares", cro: "CRO-SP 54321", especialidade: "Estética e Lentes de Contato", bio: "Especialista em transformar sorrisos com facetas de porcelana e design digital do sorriso (DSD). Possui especialização na Suíça." },
        { id: 3, nome: "Dra. Mariana Costa", cro: "CRO-SP 98765", especialidade: "Ortodontia Invisível", bio: "Premiada como Top Doctor Invisalign. Focada em tratamentos ortodônticos rápidos, discretos e altamente previsíveis para adultos." }
    ],
    depoimentos: [
        { id: 1, nome: "Carlos Eduardo Silva", texto: "Fiz meu tratamento de lentes de contato com a Dra. Camila e o resultado superou todas as expectativas. Ambiente incrível, zero dor e minha autoestima está nas nuvens!", estrelas: 5 },
        { id: 2, nome: "Fernanda Lima", texto: "Sempre tive muito medo (pânico) de dentista, mas a equipe da Lumina me deixou super tranquila. O clareamento ficou perfeito e o atendimento é impecável.", estrelas: 5 },
        { id: 3, nome: "Ricardo Mendes", texto: "Coloquei dois implantes com o Dr. Roberto. A recuperação foi super rápida e o atendimento da recepção é nível hotel 5 estrelas. Recomendo de olhos fechados.", estrelas: 5 }
    ],
    faq: [
        { q: "A clínica aceita convênios?", a: "Sim, aceitamos os principais convênios premium do mercado (como Bradesco Saúde Top, SulAmérica e Omint) na modalidade de reembolso. Nossa equipe cuida de toda a papelada para você." },
        { q: "Implantes dentários doem?", a: "Absolutamente não. Utilizamos anestesia computadorizada (sem dor na picada) e oferecemos a opção de sedação consciente com óxido nitroso, onde você dorme durante o procedimento." },
        { q: "Quanto tempo dura um clareamento?", a: "O clareamento a laser no consultório dura em média 1 hora e o resultado já é visível na hora. Nós também oferecemos o kit para manutenção em casa." },
        { q: "Como funciona a primeira avaliação?", a: "Nossa primeira consulta é uma experiência imersiva. Inclui um escaneamento 3D do seu sorriso, fotografias profissionais, raio-x panorâmico digital e a criação de um plano de tratamento 100% personalizado." }
    ]
};


const views = {
    home: () => `
        <section class="hero">
            <div class="container reveal">
                <h1>Odontologia de<br>Alto Padrão.</h1>
                <p>Transformamos sorrisos e vidas combinando tecnologia avançada, especialistas renomados e um atendimento humanizado em um ambiente de luxo e acolhimento.</p>
                <div style="margin-top: 30px; display: flex; gap: 20px; justify-content: center; flex-wrap: wrap;">
                    <a href="#" class="btn btn--primary" data-route="contato">Agende sua Avaliação</a>
                    <a href="#" class="btn" style="background: transparent; border: 2px solid white; color: white;" data-route="tratamentos">Conhecer Tratamentos</a>
                </div>
            </div>
        </section>

        <section class="section container">
            <h2 class="section-title reveal">Tratamentos em Destaque</h2>
            <p class="text-center reveal" style="margin-bottom: 50px; color: var(--color-text-light); font-size: 1.1rem; max-width: 600px; margin-inline: auto;">Soluções odontológicas completas para a sua saúde e estética bucal, realizadas por uma equipe multidisciplinar.</p>
            <div class="grid-cards" id="home-treatments"></div>
            <div class="text-center reveal" style="margin-top: 50px;">
                <a href="#" class="btn btn--primary" data-route="tratamentos">Ver todos os procedimentos</a>
            </div>
        </section>

        <section class="section container glass" style="margin-bottom: 80px; border-radius: 20px;">
            <h2 class="section-title reveal">Por que escolher a Lumina?</h2>
            <div class="grid-cards text-center">
                <div class="reveal">
                    <h3 class="counter" style="font-size: 3.5rem; color: var(--color-secondary);" data-target="15">0</h3>
                    <p style="font-weight: 600; font-size: 1.2rem;">Anos de Tradição</p>
                    <p style="color: var(--color-text-light); font-size: 0.9rem; margin-top: 10px;">Experiência comprovada em casos complexos de reabilitação.</p>
                </div>
                <div class="reveal">
                    <h3 class="counter" style="font-size: 3.5rem; color: var(--color-secondary);" data-target="12000">0</h3>
                    <p style="font-weight: 600; font-size: 1.2rem;">Sorrisos Transformados</p>
                    <p style="color: var(--color-text-light); font-size: 0.9rem; margin-top: 10px;">Milhares de pacientes que recuperaram a vontade de sorrir.</p>
                </div>
                <div class="reveal">
                    <h3 class="counter" style="font-size: 3.5rem; color: var(--color-secondary);" data-target="99">0</h3>
                    <p style="font-weight: 600; font-size: 1.2rem;">% de Satisfação</p>
                    <p style="color: var(--color-text-light); font-size: 0.9rem; margin-top: 10px;">Avaliação máxima no Google e fidelidade de nossos pacientes.</p>
                </div>
            </div>
        </section>

        <section class="section container">
            <h2 class="section-title reveal">O que dizem nossos pacientes</h2>
            <div class="grid-cards" id="home-testimonials"></div>
        </section>
    `,
    sobre: () => `
        <section class="section container">
            <h2 class="section-title reveal">Nossa História & Filosofia</h2>
            <div style="max-width: 850px; margin: 0 auto; font-size: 1.1rem; color: var(--color-text-light); line-height: 1.8;">
                <p class="reveal" style="margin-bottom: 25px;">A Lumina Odontologia nasceu em 2011 do sonho de transformar a experiência de ir ao dentista. Nós entendemos que o sorriso é o seu cartão de visitas e a expressão máxima da sua felicidade. Por muito tempo, a cadeira do dentista foi sinônimo de medo; nós mudamos isso transformando-a em sinônimo de bem-estar.</p>
                
                <p class="reveal" style="margin-bottom: 40px;">Nossa filosofia é baseada em três pilares fundamentais: <strong>Atendimento Humanizado</strong>, <strong>Tecnologia de Ponta</strong> e <strong>Excelência Estética</strong>. Acreditamos que cada paciente possui necessidades e anseios únicos, e dedicamos tempo para ouvir suas expectativas antes de planejar qualquer intervenção.</p>
                
                <div class="contact-grid" style="margin-top: 50px;">
                    <div class="card reveal text-center" style="border-top: 4px solid var(--color-secondary);">
                        <i class="ph ph-target" style="font-size: 2.5rem; color: var(--color-secondary); margin-bottom: 15px;"></i>
                        <h3 style="margin-bottom: 15px;">Nossa Missão</h3>
                        <p style="font-size: 1rem;">Elevar a autoestima e a qualidade de vida das pessoas através de uma odontologia de resultados, entregando sorrisos perfeitos sem dor e sem traumas.</p>
                    </div>
                    <div class="card reveal text-center" style="border-top: 4px solid var(--color-accent);">
                        <i class="ph ph-eye" style="font-size: 2.5rem; color: var(--color-accent); margin-bottom: 15px;"></i>
                        <h3 style="margin-bottom: 15px;">Nossa Visão</h3>
                        <p style="font-size: 1rem;">Ser reconhecida nacionalmente como a clínica odontológica mais inovadora e acolhedora, tornando-se referência absoluta em estética dental e reabilitação oral.</p>
                    </div>
                </div>
            </div>
        </section>

        <section class="section container glass" style="border-radius: 20px; margin-bottom: 50px;">
            <h2 class="section-title reveal">Conheça Nossos Especialistas</h2>
            <p class="text-center reveal" style="margin-bottom: 50px; color: var(--color-text-light); max-width: 600px; margin-inline: auto;">Uma equipe multidisciplinar de mestres e doutores apaixonados pelo que fazem e em constante atualização científica.</p>
            <div class="grid-cards" id="about-team"></div>
        </section>
    `,
    tratamentos: () => `
        <section class="section container">
            <h2 class="section-title reveal">Portfólio de Tratamentos</h2>
            <p class="text-center reveal" style="max-width: 750px; margin: 0 auto 60px auto; color: var(--color-text-light); font-size: 1.1rem;">Oferecemos uma gama completa de serviços odontológicos premium, utilizando materiais importados e as técnicas mais avançadas do mundo para garantir precisão e durabilidade.</p>
            <div class="grid-cards" id="all-treatments"></div>
        </section>
    `,
    galeria: () => `
        <section class="section container">
            <h2 class="section-title reveal">Nossa Estrutura</h2>
            <p class="text-center reveal" style="max-width: 700px; margin: 0 auto 50px auto; color: var(--color-text-light); font-size: 1.1rem;">Um ambiente luxuoso, aromatizado e com música ambiente, rigorosamente planejado para o seu máximo conforto, privacidade e biossegurança.</p>
            
            <div class="grid-cards">
                <div class="reveal card" style="padding: 10px; overflow: hidden;">
                    <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&w=600&q=80" alt="Recepção Moderna" style="width: 100%; height: 250px; object-fit: cover; border-radius: 4px; transition: 0.3s;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
                    
                </div>
                <div class="reveal card" style="padding: 10px; overflow: hidden;">
                    <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-4.0.3&w=600&q=80" alt="Consultório VIP" style="width: 100%; height: 250px; object-fit: cover; border-radius: 4px; transition: 0.3s;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
                    
                </div>
                <div class="reveal card" style="padding: 10px; overflow: hidden;">
                    <img src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?ixlib=rb-4.0.3&w=600&q=80" alt="Tecnologia e Equipamentos" style="width: 100%; height: 250px; object-fit: cover; border-radius: 4px; transition: 0.3s;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
                    
                </div>
            </div>
        </section>
    `,
    contato: () => `
        <section class="section container">
            <h2 class="section-title reveal">Agende sua Experiência</h2>
            <div class="contact-grid">
                <div class="reveal">
                    <h3 style="margin-bottom: 15px; font-size: 2rem;">Fale Conosco</h3>
                    <p style="color: var(--color-text-light); margin-bottom: 30px; font-size: 1.1rem;">Preencha o formulário e nossa equipe de concierge entrará em contato em até 15 minutos para entender suas necessidades e agendar seu melhor horário.</p>
                    
                    <div style="margin-bottom: 40px;">
                        <p style="margin-bottom: 15px; display: flex; align-items: center; gap: 10px;"><i class="ph ph-clock" style="color: var(--color-secondary); font-size: 1.5rem;"></i> <strong>Horário:</strong> Seg a Sex, das 08h às 20h</p>
                        <p style="margin-bottom: 15px; display: flex; align-items: center; gap: 10px;"><i class="ph ph-whatsapp-logo" style="color: var(--color-secondary); font-size: 1.5rem;"></i> <strong>WhatsApp:</strong> (11) 99999-9999</p>
                    </div>

                    <div id="faq-container"></div>
                </div>
                <form id="contact-form" class="reveal card" style="padding: 40px;">
                    <h3 style="margin-bottom: 25px; text-align: left;">Dados para Contato</h3>
                    <div class="form-group">
                        <input type="text" id="nome" class="form-control" placeholder="Seu Nome Completo">
                        <span class="error-msg">Por favor, insira um nome válido.</span>
                    </div>
                    <div class="form-group">
                        <input type="tel" id="telefone" class="form-control" placeholder="Telefone / WhatsApp">
                        <span class="error-msg">Insira um telefone válido com DDD.</span>
                    </div>
                    <div class="form-group">
                        <select id="especialidade" class="form-control">
                            <option value="">Selecione o Tratamento de Interesse</option>
                            <option value="implante">Implante Dentário</option>
                            <option value="clareamento">Clareamento a Laser</option>
                            <option value="lentes">Lentes de Contato (Facetas)</option>
                            <option value="ortodontia">Ortodontia Invisível</option>
                            <option value="outros">Avaliação Geral / Outros</option>
                        </select>
                        <span class="error-msg">Selecione uma especialidade.</span>
                    </div>
                    <div class="form-group">
                        <textarea class="form-control" rows="4" placeholder="Alguma dúvida ou observação? (Opcional)"></textarea>
                    </div>
                    <button type="submit" class="btn btn--primary" style="width: 100%; font-size: 1.1rem; padding: 15px;">Solicitar Agendamento</button>
                    <p style="text-align: center; font-size: 0.85rem; color: var(--color-text-light); margin-top: 15px;"><i class="ph ph-lock-key"></i> Seus dados estão seguros e não enviamos spam.</p>
                </form>
            </div>
        </section>
    `
};


class DentalApp {
    constructor() {
        this.appRoot = document.getElementById('app-root');
        this.loader = document.getElementById('loader');
        this.init();
    }

    async init() {
        this.initTheme();
        await this.navigate('home');

        document.body.addEventListener('click', (e) => {
            const link = e.target.closest('[data-route]');
            if (link) {
                e.preventDefault();
                this.navigate(link.dataset.route);
                this.updateActiveNav(link.dataset.route);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });

        window.addEventListener('scroll', () => this.handleScroll());
        document.getElementById('back-to-top').addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        setTimeout(() => {
            this.loader.style.opacity = '0';
            setTimeout(() => this.loader.style.display = 'none', 500);
        }, 1200);
    }

    async navigate(route) {
        if (!views[route]) return;
        
        this.appRoot.style.opacity = '0.5';
        await new Promise(r => setTimeout(r, 200)); 
        
        this.appRoot.innerHTML = views[route]();
        this.appRoot.style.opacity = '1';

      
        if (route === 'home' || route === 'tratamentos') this.renderTreatments(route);
        if (route === 'home') {
            this.initCounters();
            this.renderExtras();
        }
        if (route === 'sobre') this.renderExtras();
        if (route === 'contato') {
            this.renderFAQ();
            this.initFormValidation();
        }

        this.initScrollObserver();
    }

    updateActiveNav(route) {
        document.querySelectorAll('.header__link').forEach(link => {
            link.classList.remove('active');
            if(link.dataset.route === route) link.classList.add('active');
        });
    }

    renderTreatments(route) {
        const containerId = route === 'home' ? 'home-treatments' : 'all-treatments';
        const container = document.getElementById(containerId);
        if (!container) return;

        const data = route === 'home' ? db.tratamentos.slice(0, 3) : db.tratamentos;

        container.innerHTML = data.map(t => `
            <div class="card reveal" style="display: flex; flex-direction: column; height: 100%;">
                <i class="ph ${t.icon}" style="font-size: 3.5rem; color: var(--color-secondary); margin-bottom: 20px;"></i>
                <h3 style="margin-bottom: 15px;">${t.title}</h3>
                <p style="color: var(--color-text-light); margin-bottom: 25px; flex-grow: 1;">${t.desc}</p>
                
                ${route === 'tratamentos' ? `
                    <div style="border-top: 1px solid var(--color-border); padding-top: 20px; text-align: left; font-size: 0.95rem;">
                        <p style="margin-bottom: 8px;"><strong style="color: var(--color-primary);"><i class="ph ph-clock"></i> Duração:</strong> ${t.duracao}</p>
                        <p><strong style="color: var(--color-primary);"><i class="ph ph-currency-dollar"></i> Investimento:</strong> ${t.preco}</p>
                    </div>
                ` : ''}
            </div>
        `).join('');
    }

    renderExtras() {
  
        const testContainer = document.getElementById('home-testimonials');
        if (testContainer) {
            testContainer.innerHTML = db.depoimentos.map(d => `
                <div class="card reveal" style="text-align: left; border-left: 4px solid var(--color-accent);">
                    <div style="color: var(--color-accent); margin-bottom: 15px; font-size: 1.2rem;">
                        ${'<i class="ph-fill ph-star"></i>'.repeat(d.estrelas)}
                    </div>
                    <p style="font-style: italic; color: var(--color-text-light); margin-bottom: 20px; font-size: 1.05rem;">"${d.texto}"</p>
                    <h4 style="font-size: 1rem; color: var(--color-primary);">- ${d.nome}</h4>
                </div>
            `).join('');
        }

        const teamContainer = document.getElementById('about-team');
        if (teamContainer) {
            teamContainer.innerHTML = db.equipe.map(e => `
                <div class="card reveal">
                    <div style="width: 100px; height: 100px; border-radius: 50%; background: linear-gradient(135deg, var(--color-primary), var(--color-secondary)); margin: 0 auto 20px; display: flex; align-items: center; justify-content: center; color: white; font-size: 2.5rem; box-shadow: var(--shadow-sm);">
                        <i class="ph ph-user"></i>
                    </div>
                    <h3 style="margin-bottom: 5px;">${e.nome}</h3>
                    <p style="font-size: 0.85rem; color: var(--color-accent); font-weight: 600; margin-bottom: 15px; text-transform: uppercase; letter-spacing: 1px;">${e.especialidade} <br><span style="color: var(--color-text-light); font-weight: normal; text-transform: none; letter-spacing: 0;">${e.cro}</span></p>
                    <p style="font-size: 0.95rem; color: var(--color-text-light); line-height: 1.6;">${e.bio}</p>
                </div>
            `).join('');
        }
    }

    renderFAQ() {
        const container = document.getElementById('faq-container');
        if (!container) return;

        container.innerHTML = '<h3 style="margin-bottom: 20px; font-size: 1.5rem;">Dúvidas Frequentes</h3>' + db.faq.map(f => `
            <div class="faq-item">
                <div class="faq-question">
                    <span>${f.q}</span>
                    <i class="ph ph-caret-down"></i>
                </div>
                <div class="faq-answer"><p>${f.a}</p></div>
            </div>
        `).join('');

        container.querySelectorAll('.faq-item').forEach(item => {
            item.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
                if (!isActive) item.classList.add('active');
            });
        });
    }

    initFormValidation() {
        const form = document.getElementById('contact-form');
        if(!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            const nome = document.getElementById('nome');
            const telefone = document.getElementById('telefone');
            const especialidade = document.getElementById('especialidade');

            if(nome.value.trim().length < 3) {
                nome.parentElement.classList.add('invalid');
                isValid = false;
            } else {
                nome.parentElement.classList.remove('invalid');
            }

            if(telefone.value.trim().length < 10) {
                telefone.parentElement.classList.add('invalid');
                isValid = false;
            } else {
                telefone.parentElement.classList.remove('invalid');
            }

            if(especialidade.value === "") {
                especialidade.parentElement.classList.add('invalid');
                isValid = false;
            } else {
                especialidade.parentElement.classList.remove('invalid');
            }

            if(isValid) {
                const btn = form.querySelector('button');
                const originalText = btn.innerHTML;
                btn.innerHTML = '<i class="ph ph-spinner ph-spin"></i> Processando...';
                
                setTimeout(() => {
                    btn.innerHTML = '<i class="ph ph-check-circle"></i> Agendamento Solicitado!';
                    btn.style.backgroundColor = 'var(--color-success)';
                    form.reset();
                    
                    setTimeout(() => {
                        btn.innerHTML = originalText;
                        btn.style.backgroundColor = '';
                    }, 4000);
                }, 1500);
            }
        });

        form.querySelectorAll('.form-control').forEach(input => {
            input.addEventListener('input', () => input.parentElement.classList.remove('invalid'));
        });
    }

    initScrollObserver() {
        const reveals = document.querySelectorAll('.reveal');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

        reveals.forEach(reveal => observer.observe(reveal));
    }

    initCounters() {
        const counters = document.querySelectorAll('.counter');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = +entry.target.dataset.target;
                    let count = 0;
                    const updateCount = () => {
                        const increment = target / 40;
                        if(count < target) {
                            count += increment;
                            entry.target.innerText = Math.ceil(count);
                            requestAnimationFrame(updateCount);
                        } else {
                           
                            let sufixo = "";
                            if (target === 99) sufixo = "%";       
                            else if (target === 12000) sufixo = "";
                            else if (target === 15) sufixo = "";    
                            
                            entry.target.innerText = target + sufixo;
                        }
                    };
                    updateCount();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => observer.observe(counter));
    }

    initTheme() {
        const toggleBtn = document.getElementById('theme-toggle');
        const savedTheme = localStorage.getItem('lumina-theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        
        toggleBtn.innerHTML = savedTheme === 'dark' ? '<i class="ph ph-sun"></i>' : '<i class="ph ph-moon"></i>';

        toggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('lumina-theme', newTheme);
            toggleBtn.innerHTML = newTheme === 'dark' ? '<i class="ph ph-sun"></i>' : '<i class="ph ph-moon"></i>';
        });
    }

    handleScroll() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        document.getElementById('scroll-progress').style.width = scrolled + "%";

        const header = document.getElementById('header');
        const backToTop = document.getElementById('back-to-top');
        
        if (winScroll > 50) {
            header.style.padding = "5px 0";
            backToTop.classList.add('visible');
        } else {
            header.style.padding = "15px 0";
            backToTop.classList.remove('visible');
        }
    }
}

const app = new DentalApp();