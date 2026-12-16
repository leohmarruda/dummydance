# Biblioteca de passos

O botão **Library** do visualizador lista o que está em `index.json`. Para adicionar um passo:

1. Copie o `.glb` (ou `.fbx` / `.bvh`) para esta pasta.
2. Adicione uma entrada em `index.json`:

```json
[
  {
    "file": "giro-simples.glb",
    "name": "Giro simples",
    "dance": "Forró",
    "level": "Iniciante",
    "credit": "\"Título do vídeo\", de Autor — link — movimento extraído e convertido em 3D",
    "license": "CC BY"
  }
]
```

Uma entrada também pode ser só o nome do arquivo (`["passo.glb"]`), mas aí não aparece crédito nem licença. Só `file` é obrigatório no código, mas publique apenas passos com licença conferida (A6, F5): tudo que está aqui fica público.

A biblioteca não funciona abrindo o HTML direto do disco. Localmente, rode `npx serve tools` na raiz do projeto.

## Link direto

`https://<site>/?file=<id>&t=<segundos>` abre o passo direto; com `t`, abre pausado nesse instante (`?file=giro-simples&t=3.5`). Com o passo pausado, o endereço do navegador já traz o `t`. O id é o campo `id` da entrada; sem ele, é o nome do arquivo sem extensão, em minúsculas, sem acentos e com hífens (`Giro Simples.glb` → `giro-simples`). Defina `id` se quiser um link curto que não mude ao renomear o arquivo.
