# Visual no estilo iOS

Mesma linguagem visual do TedyFlix: uma aproximação em CSS do Liquid Glass da Apple. A refração do material nativo não existe no navegador.

- **Vidro só nos controles:** botões, busca, menu, avisos e navegação do celular. Números, gráfico, chat e listas usam cartões sólidos, para facilitar a leitura.
- **Sem vidro sobre vidro:** o item ativo da navegação é apenas um preenchimento.
- **Fonte:** a do sistema nos aparelhos Apple e Inter nos demais, como no TedyFlix.
- **Paleta:** a tela inicial é a referência. Fundo grafite, verde-menta para a ação principal, o estado ao vivo e o gráfico, e lilás, azul e rosa suaves nos ícones. As cores ficam em `apps/web/style.css`.
- **Tema:** somente escuro. O fundo animado aparece só na tela inicial, para não disputar atenção com os dados.
- **Acessibilidade:** `prefers-reduced-motion` remove animações. `prefers-reduced-transparency` e `prefers-contrast: more` trocam o vidro por fundo sólido.

Referências: [Materials](https://developer.apple.com/design/human-interface-guidelines/materials), [Motion](https://developer.apple.com/design/human-interface-guidelines/motion) e [Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars).
