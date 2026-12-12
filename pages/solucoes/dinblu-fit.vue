<script setup>
import { ArrowRight, ArrowUpRight, CalendarCheck, Check, ChevronLeft, Medal, Users, Wallet } from '@lucide/vue'
import { fitUrl } from '~/solutions'

useSeoMeta({
  title: 'DinbluFit | Gestão de academias e escolas de artes marciais',
  description: 'Conheça o DinbluFit. Organize turmas, chamadas e mensalidades, acompanhe exames de faixa e disponibilize certificados aos alunos.',
  ogImage: '/images/fit-karate.jpg'
})

const contact = { path: '/contato', query: { solucao: 'DinbluFit' } }
const profiles = [
  {
    name: 'Gestão', icon: Wallet, title: 'Da matrícula ao recibo',
    text: 'Cadastre os alunos, distribua as vagas das turmas e confira quais mensalidades ainda estão em aberto.',
    tasks: ['Organizar matrículas por turma', 'Conferir pagamentos e pendências', 'Emitir recibos']
  },
  {
    name: 'Professor', icon: CalendarCheck, title: 'A chamada e a evolução da turma',
    text: 'Consulte as turmas sob sua responsabilidade e registre a presença dos alunos a cada aula.',
    tasks: ['Consultar as turmas', 'Fazer a chamada', 'Acompanhar avaliações de graduação']
  },
  {
    name: 'Aluno', icon: Medal, title: 'Uma trajetória que o aluno pode consultar',
    text: 'O aluno acompanha a própria frequência e encontra as graduações conquistadas ao longo dos treinos.',
    tasks: ['Consultar presenças', 'Rever o histórico de faixas', 'Acessar certificados liberados']
  },
  {
    name: 'Associação', icon: Users, title: 'Exames de faixa organizados',
    text: 'A associação acompanha as inscrições e as avaliações de cada exame até a liberação dos certificados.',
    tasks: ['Organizar os exames', 'Definir os avaliadores', 'Liberar os certificados após o encerramento']
  }
]
const active = ref(0)
const profile = computed(() => profiles[active.value])
</script>

<template>
  <main class="inside fit">
    <section class="wash">
      <div class="wrap split">
        <div>
          <NuxtLink class="backlink" to="/solucoes"><ChevronLeft :size="16"/> Todas as soluções</NuxtLink>
          <img class="logo" src="/images/dinblu-fit.png" alt="DinbluFit">
          <h1>Mais tempo para <span>seus alunos.</span></h1>
          <p>Gerencie sua academia ou escola de artes marciais com o DinbluFit. Organize turmas, presenças, mensalidades e exames de faixa em um só lugar.</p>
          <div class="choices">
            <NuxtLink class="action" :to="contact">Solicitar demonstração <ArrowRight :size="18"/></NuxtLink>
            <a class="outline-link" :href="fitUrl">Acessar DinbluFit <ArrowUpRight :size="17"/></a>
          </div>
        </div>
        <div class="scene">
          <img src="/images/fit-karate.jpg" alt="Praticante de karatê treinando na praia ao pôr do sol" fetchpriority="high">
          <div class="badge"><Medal :size="30"/><div>Graduação<small>Histórico de faixas e certificados</small></div></div>
        </div>
      </div>
    </section>

    <div class="wrap">
      <section class="block-space">
        <div class="eyebrow">Conheça os perfis</div>
        <h2>Quem usa o DinbluFit?</h2>
        <div class="profiles" role="group" aria-label="Escolha um perfil">
          <button v-for="(item, i) in profiles" :key="item.name" :aria-pressed="active === i" @click="active = i">
            <component :is="item.icon" :size="20"/> {{ item.name }}
          </button>
        </div>
        <div class="example" aria-live="polite">
          <div><h3>{{ profile.title }}</h3><p>{{ profile.text }}</p></div>
          <ul>
            <li v-for="task in profile.tasks" :key="task"><Check :size="18"/> {{ task }}</li>
          </ul>
        </div>
      </section>

      <section class="journey">
        <img src="/images/fit-equipe.jpg" alt="Equipe da academia consultando um notebook" loading="lazy">
        <div>
          <div class="eyebrow">Artes marciais</div>
          <h2>Do primeiro treino à troca de faixa</h2>
          <ol>
            <li><h3>Matrícula e presença</h3><p>A academia vincula o aluno à turma. A cada treino, o professor registra a chamada.</p></li>
            <li><h3>Exame de graduação</h3><p>A associação organiza o exame e os avaliadores registram o desempenho dos participantes.</p></li>
            <li><h3>Certificado do aluno</h3><p>Com as avaliações concluídas e o exame encerrado, a associação libera os certificados para consulta no perfil do aluno.</p></li>
          </ol>
        </div>
      </section>

      <section class="banner">
        <div><h2>Quer ver o DinbluFit em ação?</h2><p>Conte como sua academia funciona e peça uma demonstração à equipe.</p></div>
        <NuxtLink :to="contact" class="action">Falar com a equipe <ArrowRight :size="18"/></NuxtLink>
        <a class="outline-link" :href="fitUrl">Já sou cliente <ArrowUpRight :size="17"/></a>
      </section>
    </div>
  </main>
</template>

<style scoped>
.fit {--tone:#004490}
.fit .wash {background:linear-gradient(115deg,#f1f7ff 20%,#fff7ec)}
.logo {width:165px;margin-bottom:22px}
.scene {position:relative}
.scene img,.journey img {width:100%;object-fit:cover;border-radius:24px}
.scene img {aspect-ratio:1.28;object-position:47% center}
.badge {position:absolute;bottom:7%;left:-5%;display:flex;align-items:center;gap:13px;padding:16px 20px;border-radius:16px;background:#fffffff5;box-shadow:0 12px 40px #27150b26;font-weight:750}
.badge svg {color:#e65b00}
.badge small {display:block;font-weight:500;color:#485975;font-size:12px}
.profiles {display:flex;gap:12px;margin:28px 0 16px}
.profiles button {display:flex;align-items:center;justify-content:center;gap:10px;border:1px solid #cfdeef;border-radius:12px;padding:14px 20px;font-weight:700;cursor:pointer}
.profiles button:hover {border-color:var(--blue)}
.profiles button[aria-pressed=true] {background:#074ea9;color:white;border-color:#074ea9}
.example,.journey {display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:8%}
.example {padding:40px;background:#f2f7ff;border-radius:20px}
.example h3,.journey h3 {margin:0}
.example li {display:flex;align-items:center;gap:12px;font-weight:600;font-size:15px;padding:8px 0}
.example li svg {color:#007964;flex:none}
.journey {grid-template-columns:2fr 3fr;margin-top:78px}
.journey img {height:100%;max-height:510px;object-position:center 25%}
.journey ol {counter-reset:step}
.journey li {counter-increment:step;position:relative;padding-left:55px;margin-top:26px}
.journey li::before {content:counter(step);position:absolute;left:0;top:0;display:grid;place-items:center;width:38px;height:38px;border-radius:50%;color:#ac4100;background:#fff0df;font-weight:750}
.journey p {margin-top:7px}
@media(max-width:900px){
  .fit .wrap {max-width:660px}
  .badge {left:4%;padding:12px 14px;font-size:14px}
  .profiles {display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .profiles button {padding:12px 5px;font-size:14px;gap:6px}
  .example,.journey {grid-template-columns:1fr;gap:20px}
  .example {padding:22px}
  .journey {margin-top:45px}
  .journey img {height:290px}
  .scene img {aspect-ratio:1.4}
}
</style>
