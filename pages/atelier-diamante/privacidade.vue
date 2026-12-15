<script setup>
definePageMeta({ layout: false })

useSeoMeta({
  title: 'Política de Privacidade – Atelier Diamante',
  description: 'Saiba como o Atelier Diamante armazena seu progresso, utiliza o Google AdMob e trata os dados dos usuários.',
})
</script>

<template>
  <main>
    <div class="identity">
      <img src="/images/logo.png" alt="Dinblu" width="112">
      <span>Atelier Diamante</span>
    </div>
    <article>
      <h1>Política de privacidade</h1>
      <p class="updated">Última atualização em <time datetime="2026-12-15">15/12/2026</time></p>

      <p>
        Esta Política de Privacidade descreve como o aplicativo <strong>Atelier Diamante</strong>
        (pacote com.aistudio.atelierdiamante.kxvqzm) trata as informações dos usuários.
        Ao instalar ou utilizar o aplicativo, você concorda com os termos descritos abaixo.
      </p>

      <h2>1. Coleta de Dados Pessoais</h2>
      <p>
        O Atelier Diamante não exige cadastro, login ou criação de conta e <strong>não coleta diretamente</strong>
        dados pessoais identificáveis (como nome, e-mail, telefone, endereço, fotos ou localização precisa).
      </p>

      <h2>2. Armazenamento Local no Dispositivo</h2>
      <p>
        O progresso das pinturas, o saldo de dicas, as obras Premium desbloqueadas e as preferências de áudio
        são salvos <strong>exclusivamente de forma local</strong> no seu dispositivo. Esses dados não são
        enviados a servidores próprios do desenvolvedor e podem ser removidos a qualquer momento limpando
        os dados do aplicativo nas configurações do Android ou desinstalando o app.
      </p>

      <h2>3. Anúncios e Serviços de Terceiros (Google AdMob)</h2>
      <p>
        O aplicativo utiliza o <strong>Google AdMob</strong> (Google LLC) para exibir banners e anúncios
        recompensados opcionais (para liberar dicas extras ou desbloquear obras Premium).
      </p>
      <p>
        Para exibir anúncios relevantes, medir desempenho e prevenir fraudes, o Google AdMob pode coletar
        automaticamente informações técnicas do dispositivo, tais como:
      </p>
      <ul>
        <li>Identificador de publicidade do Android (Advertising ID);</li>
        <li>Endereço IP e localização aproximada derivada do IP;</li>
        <li>Informações do dispositivo (modelo, versão do sistema operacional, idioma);</li>
        <li>Dados de interação com anúncios e diagnósticos de desempenho.</li>
      </ul>
      <p>O tratamento desses dados segue as políticas do Google:</p>
      <ul>
        <li><a href="https://policies.google.com/privacy">Política de Privacidade do Google</a></li>
        <li><a href="https://policies.google.com/technologies/partner-sites">Como o Google usa informações de sites ou apps</a></li>
      </ul>
      <p>
        Você pode redefinir ou desativar a personalização de anúncios a qualquer momento nas configurações
        do seu aparelho em: <strong>Configurações &gt; Google &gt; Anúncios</strong>.
      </p>

      <h2>4. Permissões do Aplicativo</h2>
      <p>
        O Atelier Diamante solicita apenas permissões básicas de acesso à internet (INTERNET e ACCESS_NETWORK_STATE),
        usadas exclusivamente para carregar anúncios. O aplicativo não acessa câmera, microfone, contatos,
        GPS ou arquivos pessoais do aparelho.
      </p>

      <h2>5. Privacidade de Crianças</h2>
      <p>
        O aplicativo não coleta intencionalmente dados pessoais de crianças menores de 13 anos (ou idade mínima
        aplicável segundo a legislação local, incluindo a LGPD). Caso você seja pai, mãe ou responsável e acredite
        que informações tenham sido fornecidas indevidamente, entre em contato pelo e-mail abaixo.
      </p>

      <h2>6. Seus Direitos (LGPD)</h2>
      <p>
        Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode exercer seus
        direitos de acesso, esclarecimento ou eliminação de dados:
      </p>
      <ul>
        <li><strong>Dados locais do jogo:</strong> podem ser apagados diretamente nas configurações do Android ou desinstalando o aplicativo.</li>
        <li><strong>Dados de publicidade:</strong> podem ser gerenciados diretamente pelas configurações de anúncios do Android e da sua Conta Google.</li>
      </ul>

      <h2>7. Alterações nesta Política</h2>
      <p>
        Esta Política de Privacidade pode ser atualizada periodicamente para refletir melhorias no aplicativo
        ou exigências legais. A versão mais recente estará sempre disponível nesta página.
      </p>

      <h2>8. Contato</h2>
      <p>Em caso de dúvidas sobre esta Política de Privacidade, entre em contato:</p>
      <ul>
        <li>Desenvolvedor: Dinblu</li>
        <li>E-mail: <a href="mailto:contato@dinblu.com.br">contato@dinblu.com.br</a></li>
      </ul>
    </article>
  </main>
</template>

<style scoped>
@font-face {
  font-family: 'DM Sans Variable';
  src: url('/fonts/atelier-diamante/dm-sans.woff2') format('woff2');
  font-weight: 100 1000;
  font-display: swap;
}
@font-face {
  font-family: 'Manrope Variable';
  src: url('/fonts/atelier-diamante/manrope.woff2') format('woff2');
  font-weight: 200 800;
  font-display: swap;
}
main {
  min-height: 100vh;
  color-scheme: light;
  background: #f7f9fc;
  color: #334155;
  font: 14.175px/1.65 'DM Sans Variable', system-ui, sans-serif;
  padding: clamp(24px, 5vw, 48px) 16px;
  overflow-wrap: anywhere;
}
.identity, article { max-width: 752px; margin-inline: auto; }
.identity {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 20px;
  min-height: 45px;
  font: 800 18px/1.2 'Manrope Variable', system-ui, sans-serif;
  letter-spacing: -0.03em;
}
.identity img { width: clamp(84px, 22vw, 112px); }
.identity span { border-left: 1px solid #cbd5e1; padding-left: 14px; }
article {
  background: #fff;
  border: 1px solid #dce4ed;
  border-radius: 8px;
  padding: clamp(20px, 5vw, 46px);
}
h1, h2 {
  font-family: 'Manrope Variable', system-ui, sans-serif;
  color: #0f2138;
  letter-spacing: -0.02em;
}
h1 {
  font-size: clamp(26px, 5vw, 35.775px);
  line-height: 1.12;
  letter-spacing: -0.03em;
  font-weight: 800;
  margin-bottom: 16px;
}
.updated { color: #52657b; font-size: 12.15px; margin-bottom: 16px; }
h2 {
  margin: 24px 0 8px;
  padding-top: 20px;
  border-top: 1px solid #e2e8f0;
  font-size: 16.2px;
  line-height: 1.3;
  font-weight: 700;
}
p + p, ul, ul + p { margin-top: 10px; }
ul { list-style: disc; padding-left: 20px; }
li + li { margin-top: 8px; }
a { color: #0049af; text-decoration: underline; text-underline-offset: 3px; }
a:hover { color: #00347d; }
@media (min-width: 640px) {
  p, li { text-align: justify; }
}
</style>
