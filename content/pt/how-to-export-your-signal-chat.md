---
title: "Como exportar uma conversa do Signal"
description: "Guarda as conversas do Signal no iPhone, Android ou computador e abre o ficheiro para analisar uma conversa."
---

O Signal exporta de uma vez todas as conversas disponíveis no dispositivo. O ficheiro fica sem encriptação. Mantém o original privado mesmo que o comprimas ou exportes sem multimédia: `main.jsonl` pode conter várias conversas.

## [No iPhone]{#iphone}

1. No Signal, toca na tua fotografia de perfil e abre **Definições → Conversas → Exportar conversas**.
2. Confirma com Face ID, Touch ID ou o código do dispositivo.
3. Escolhe se queres incluir ficheiros multimédia e seleciona uma pasta na app **Ficheiros**, por exemplo **No meu iPhone**.
4. Quando a exportação terminar, abre a pasta `signal-export-` na app **Ficheiros**.

## [No Android]{#android}

1. No Signal, toca na tua fotografia de perfil e abre **Definições → Conversas → Exportar histórico de conversas**.
2. Desbloqueia o dispositivo e escolhe se queres incluir ficheiros multimédia.
3. Escolhe uma pasta, por exemplo **Transferências**, e autoriza o acesso do Signal.
4. Quando terminar, procura a pasta `signal-export-` no gestor de ficheiros.

## [No computador]{#computer}

No Signal Desktop, abre **Definições → Conversas → Exportar histórico de conversas**. Escolhe se queres incluir multimédia e guarda a exportação numa pasta local. A pasta contém as conversas disponíveis nesse computador.

## [Abre aqui a exportação]{#open}

- **Só texto**. Abre `main.jsonl`.
- **Com fotografias e áudio**. Comprime toda a pasta `signal-export-`, mantendo a subpasta `files/`, e abre o ZIP.

Escolhe uma conversa na lista. A escolha limita a análise; o ficheiro original ainda contém as outras conversas. O navegador lê o ficheiro no teu dispositivo. Se escolheres a IA na nuvem, é enviado um excerto anonimizado da conversa selecionada.

## [Guardar uma conversa do Signal em PDF]{#pdf}

A exportação do Signal é um ficheiro de dados com todas as tuas conversas. O PDF contém apenas a conversa que escolheres, por isso é também a melhor forma de partilhar uma só conversa.

1. Exporta a partir do Signal, com multimédia se o PDF deve mostrar as fotografias. Depois comprime a pasta inteira ou usa apenas `main.jsonl` para o texto.
2. Abre o ficheiro na [ferramenta de PDF](/pt/tools/whatsapp-to-pdf/) e escolhe a conversa.
3. Escolhe um estilo e guarda ou imprime o PDF.

A pré-visualização com as primeiras 100 mensagens é grátis e o PDF completo é uma compra única. É criado no teu navegador, por isso as tuas mensagens não são enviadas para nenhum servidor. Para um advogado ou tribunal, usa o [PDF de prova judicial](/pt/tools/court-evidence/): linhas numeradas, horas exatas e uma impressão digital da tua exportação.

## [O que podes fazer com a conversa]{#next}

Consulta as estatísticas, faz uma pergunta à IA ou cria um [PDF da conversa](/pt/tools/whatsapp-to-pdf/) para a guardar separadamente. Com Pro podes [transcrever mensagens de voz](/pt/tools/voice-message-transcription/) se incluíres o áudio. O modelo é descarregado na primeira utilização e a transcrição é feita no navegador.

## [Se algo falhar]{#troubleshooting}

- **A opção de exportar não aparece**. Atualiza o Signal e volta a verificar o menu **Conversas**.
- **O ficheiro não abre**. Seleciona `main.jsonl` ou o ZIP completo. `metadata.json` apenas descreve a exportação.
- **Faltam fotografias ou mensagens**. O Signal inclui os ficheiros descarregados no dispositivo e exclui mensagens expiradas. Abre a conversa, deixa carregar os ficheiros e volta a exportar.

Para transferir as conversas para outro telemóvel, usa a função de transferência ou cópia de segurança do Signal. A exportação JSON não pode ser restaurada no Signal.
