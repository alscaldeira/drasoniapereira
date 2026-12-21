# Dra. Sônia Pereira

Site estático em HTML, CSS e JavaScript puros, sem build nem dependências.

## Estrutura

```
index.html            Início
servicos/index.html   Serviços
sobre/index.html      Sobre
contato/index.html    Contato
css/style.css         Estilos
js/main.js            Menu, carrosséis, animações e filtro de serviços
assets/               Fontes e imagens
```

## Rodar localmente

```bash
python3 -m http.server 3000
```

Abra http://localhost:3000. O deploy no GitHub Pages é feito pelo workflow em `.github/workflows/deploy.yml` a cada push na `main`.
