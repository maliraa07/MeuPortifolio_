# Publicar no GitHub Pages (MeuPortifolio_)

## 1. Repositório correto

O site deve estar na **raiz** do repositório [MeuPortifolio_](https://github.com/maliraa07/MeuPortifolio_):

```
MeuPortifolio_/
├── index.html
├── css/
├── js/
├── img/
└── assets/
```

## 2. Ajustar o remote (uma vez)

No PowerShell, na pasta do projeto:

```powershell
git remote set-url origin https://github.com/maliraa07/MeuPortifolio_.git
git remote -v
```

## 3. Enviar alterações

```powershell
git add .
git commit -m "Atualiza portfólio: foto, i18n, Horizon em destaque e otimizações"
git push origin main
```

## 4. GitHub Pages

Repositório **MeuPortifolio_** → Settings → Pages → Branch `main`, pasta `/ (root)`.

URL: https://maliraa07.github.io/MeuPortifolio_/
