Crie a tela  do projeto **Kyvora** mantendo a identidade visual do sistema.

[NOME DA TELA]
[DETALHES DA TELA]

## Descrição do Aplicativo
Plataforma web com IA generativa para monitoramento preventivo de ativos de TI e gestão de patrimônio educacional, prevendo falhas por telemetria e avaliando capacidade de máquinas para perfis como Design Gráfico e Desenvolvimento de Software.

## Escopo do Produto
O Problema: Em ambientes de TI e suporte técnico, a falta de monitoramento contínuo e a incapacidade de prever falhas em ativos de hardware e software resultam em interrupções não planejadas, perda de dados e elevados custos de manutenção corretiva. Gestores de unidade educacional não sabem se o computador está operante ou não; não tem fácil acesso as informações de performance dos computadores.  

## A Solução 
O Kyvora é uma plataforma web para gestão e monitoramento preventivo de ativos de TI. O sistema consolida dados de telemetria simulados (como temperatura, uso de CPU e saúde de disco) e utiliza Inteligência Artificial generativa para analisar padrões de desgaste, prevendo falhas operacionais e sugerindo planos de ação corretivos e preventivos estruturados.
Gestores de Unidade Educacional: acompanhamento de patrimônios (computadores) operantes e não operantes; acompanhamento de manutenções realizadas; descrição da capacidade do computador para atender usuários específicos - o computador atende os profissionais de Design Gráfico, atende os profissionais de Desenvolvimento de Softwares?

Mantenha a identidade visual do sistema.

### Stack e Arquivos Obrigatórios
- **Framework:** Bootstrap **v5.0.2** (use as classes e o grid do Bootstrap 5.0.2 — atenção: não use classes ou sintaxe introduzidas no Bootstrap 5.1+, 5.2+ ou 5.3+, como `text-bg-*`, `row-gap-*`, `gap-*` em flex/grid onde não existia no 5.0, ou data attributes alterados).
- **Estilos:** Código em arquivo **CSS externo** (ex: `css/style.css`), utilizando obrigatoriamente as variáveis CSS `:root` abaixo e complementando/sobrescrevendo o Bootstrap quando necessário.
- **Comportamento:** Código em arquivo **JavaScript externo** (ex: `js/script.js`), sem `<script>` inline no HTML.

### Paleta de Cores e Variáveis CSS (`:root`)
```css
:root {
  /* Cores Principais */
  --bg-primary: #1B2A3E;
  --brand-primary: #22364E;
  --brand-hover: #162436;
  --accent-link: #1D63B8;

  /* Superfícies e Bordas */
  --surface-card: #FFFFFF;
  --border-input: #D9D9D9;
  --border-focus: #1D63B8;

  /* Tipografia */
  --text-heading: #22364E;
  --text-label: #333333;
  --text-placeholder: #8C8C8C;
  --text-on-dark: #FFFFFF;

  /* Sombras */
  --shadow-card: 0 10px 25px rgba(0, 0, 0, 0.25);
}

kyvora
├── menugestor.html
├── css/
│   └── style.css
│   └── bootstrap.min.css
└── js/
│    └── script.js
│    └── bootstrap.bundle.min.js
├── img/
└── doc/