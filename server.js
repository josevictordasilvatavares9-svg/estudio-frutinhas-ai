
const express = require('express');
const OpenAI = require('openai');
const path = require('path');

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

app.post('/generate', async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        error: 'Chave da OpenAI ainda não configurada.'
      });
    }

    const { title, idea } = req.body || {};

    if (!title || !idea) {
      return res.status(400).json({
        error: 'Informe o título e a ideia.'
      });
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const response = await client.responses.create({
      model: 'gpt-4.1-mini',
      input: `Crie uma novelinha de frutas com EXATAMENTE 10 cenas em português brasileiro.

Título: ${title}
Ideia: ${idea}

Para cada cena entregue:
1. Descrição, ações e diálogos.
2. Prompt para imagem vertical 9:16.
3. Prompt de animação para Google Flow usando "Animate this image only".
4. SSML separado, com vozes em português brasileiro.

Use ação dinâmica, estilo cinematográfico TikTok.
Preserve a consistência dos personagens, roupas e cenários.
Crie exatamente 10 cenas completas.`
    });

    res.json({ output: response.output_text });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: 'Erro ao gerar a história.'
    });
  }
});

const port = process.env.PORT || 3000;

app.listen(port, '0.0.0.0', () => {
  console.log('Servidor funcionando na porta ' + port);
});
