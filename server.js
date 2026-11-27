const express = require('express');
const OpenAI = require('openai');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname)));

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post('/generate', async (req, res) => {
  try {
    const { title, idea } = req.body;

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

app.listen(port, () => {
  console.log('Servidor funcionando na porta ' + port);
});
