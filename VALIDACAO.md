# Atualização profissional — dezembro de 2026

## Alterações

- Header: oito âncoras; menu compacto até 1279px; identificação acessível, estado expandido e fechamento por Escape.
- Hero, Sobre e rodapé: posicionamento Senior Full Stack Developer | Tech Lead, mais de 11 anos, modalidade remota, PJ/CLT e acesso aos projetos.
- Experiência: sete cargos e períodos preservados; descrições revisadas conforme o briefing; removida a métrica de 40% sem comprovação.
- Habilidades: categorias e badges, sem percentuais; distinção entre experiência corporativa e projetos próprios; liderança e idiomas.
- Projetos: Finan Control e Studio Diego Sousa, com imagens oficiais locais em WebP. Nenhuma funcionalidade de importação em desenvolvimento foi anunciada.
- Formação: somente Sistemas de Informação e Técnico em Informática; curso de IA removido. O antigo snapshot público index_old.html agora redireciona para a página atual.
- Recomendações: textos, autores, cargos e links preservados. Setup: foto e especificações preservadas.
- Contato: apresentação revisada, validação nativa dos campos obrigatórios, estado de carregamento, erro offline e restauração ao voltar à página. FormSubmit, CAPTCHA, campos de configuração e redirecionamento continuam com o mesmo fluxo nativo; não foi trocado por AJAX.
- SEO: metadados no HTML, canonical, Open Graph, Twitter, JSON-LD Person/WebSite, robots.txt e sitemap.xml. Página de agradecimento atualizada e marcada noindex.
- Acessibilidade: foco visível, link de pular conteúdo, rótulos de botões, navegação por teclado e respeito a movimento reduzido. Copyright automático.

## Arquivos

- index.html, index_old.html, obrigado.html
- style.css, script.js
- imagens/finan-control.webp, imagens/studio-diego-sousa.webp
- robots.txt, sitemap.xml

## Validações executadas

- Chromium/Playwright: 360, 390, 430, 768, 1024, 1280, 1440 e 1920px, em temas claro e escuro. Nenhum overflow horizontal nessas 16 combinações; navegação desktop dentro da largura disponível.
- Menu mobile, Escape, fechamento ao selecionar seção, foco na âncora, alternância e persistência do tema, preferência de movimento reduzido.
- Formulário: campos vazios bloqueados; erro offline; botão desabilitado e estado de carregamento; POST e redirecionamento simulados para obrigado.html. Nenhuma mensagem real enviada.
- Nenhum erro de JavaScript nas jornadas testadas; `node --check script.js` e `node --check scripthead.js` aprovados.
- Conferência visual de capturas desktop/mobile, cards e tema escuro. Os recursos originais do Tailwind CDN e Google Fonts foram baixados e servidos por interceptação apenas no teste, devido à conectividade do navegador; não foram substituídos no site.
- Comparação com a versão anterior: conteúdo dos depoimentos e do setup, sete intervalos de experiência, links dos PDFs e endpoint do formulário preservados.
- Âncoras válidas, imagens e PDFs locais existentes, um H1 na página principal e JSON-LD válido. `git diff --check` aprovado.
- URLs públicas do site profissional, Finan Control e Studio acessíveis por HTTP. Links de redes sociais preservados; acesso autenticado a perfis de terceiros não foi testado.
- O projeto é estático, sem package.json ou etapa de build. A validação foi feita servindo seus arquivos diretamente.

## Fontes e pendências

- URL do Finan Control confirmada em `DiegoDavies/financontrolapp`, arquivos src/lib/seoConfig.js e src/components/LandingPage.jsx: https://financontrol.app/site.
- Logotipo Finan Control obtido da imagem usada na landing oficial. Logotipo Studio obtido do campo logoMenu de SiteSettings do próprio Studio.
- Conteúdo técnico e idiomas seguem o briefing fornecido pelo proprietário; não foram inferidas certificações, métricas ou novas competências.
- PDF do currículo permanece intacto e deve ser atualizado separadamente em arquivos/Curriculo.pdf. A carta de recomendação permanece intacta.
- Recebimento real de e-mail e CAPTCHA do provedor exigem uma conferência manual após a publicação; o teste local interceptou o POST para não enviar mensagens.
- Tailwind via CDN foi preservado. Sua disponibilidade e a do Google Fonts continuam dependentes dos respectivos provedores.
