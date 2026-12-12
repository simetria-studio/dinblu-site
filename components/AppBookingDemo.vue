<script setup>
import { BatteryFull, CalendarDays, Check, Clock3, Signal, Wifi } from '@lucide/vue'

const days = ['Seg','Ter','Qua','Qui','Sex']
const times = ['08:00','09:30','12:00','15:30','17:00','18:30']
const day = ref(1)
const time = ref('09:30')
const confirmed = ref(false)
</script>

<template>
  <div class="stage" role="group" aria-label="Simulação de reserva de aula">
    <div class="phone">
      <div class="status" aria-hidden="true">
        9:41 <i/><Signal :size="14"/><Wifi :size="14"/><BatteryFull :size="16"/>
      </div>
      <div class="screen">
        <div class="label">ESTÚDIO MOVA</div>
        <strong>Agendar aula</strong>
        <div class="class-info">
          <small>Aula em grupo</small>
          <b>Pilates</b>
          <div><Clock3 :size="14"/> 50 min · Sala 02</div>
        </div>
        <template v-if="!confirmed">
          <b>Escolha o dia</b>
          <div class="days">
            <button v-for="(name,i) in days" :key="name" :aria-pressed="day===i" @click="day=i">
              <small>{{ name }}</small>{{ 12+i }}
            </button>
          </div>
          <b>Horários disponíveis</b>
          <div class="times">
            <button v-for="hour in times" :key="hour" :aria-pressed="time===hour" @click="time=hour">{{ hour }}</button>
          </div>
        </template>
        <div v-else role="status" class="success">
          <Check :size="38"/>
          <b>Reserva simulada</b>
          <span>{{ days[day] }}, dia {{ 12+day }} às {{ time }}</span>
        </div>
        <button class="confirm" @click="confirmed=!confirmed">{{ confirmed ? 'Testar outro horário' : 'Simular reserva' }}</button>
      </div>
    </div>
    <div class="notice" aria-hidden="true">
      <CalendarDays :size="23"/>
      <div>{{ confirmed ? 'Aula reservada' : 'Sua próxima aula' }}<small>{{ days[day] }}, {{ 12+day }} · {{ time }}</small></div>
    </div>
  </div>
</template>

<style scoped>
.stage {position:relative;display:grid;place-items:center;isolation:isolate;color:#181b39}
.stage::before {content:'';position:absolute;width:min(90%,440px);aspect-ratio:1;border-radius:50%;background:linear-gradient(140deg,#c3d9ff,#b096fa);box-shadow:0 0 0 28px #c7c1ff40,0 0 0 56px #d1d4ff40;z-index:-1}
.phone {width:min(276px,100%);border-radius:38px;background:white;border:7px solid #13172c;box-shadow:0 0 0 2px #8588a5,0 22px 48px #30206538;font-size:12px}
.status,.class-info div,.notice {display:flex;align-items:center;gap:4px}
.status {position:relative;padding:11px 20px 4px;font-size:11px;font-weight:800}
.status i {position:absolute;left:50%;transform:translateX(-50%);width:72px;height:18px;border-radius:12px;background:#13172c}
.status svg:first-of-type {margin-left:auto}
.screen {padding:11px 17px 20px}
.label {font-size:9px;color:#6033c7;font-weight:800;letter-spacing:.16em}
strong {font-size:21px;letter-spacing:-.04em}
.class-info {padding:12px 16px;margin:12px 0 16px;border-radius:16px;color:white;background:radial-gradient(circle at 95% 80%,#ffffff22 0 21%,transparent 21.5% 28%,#ffffff20 28.5% 40%,transparent 40.5%),linear-gradient(115deg,#40259d,#9058f6)}
.class-info b {display:block;font-size:20px;margin-bottom:4px}
.days,.times {display:grid;gap:5px;margin:8px 0 14px;grid-template-columns:repeat(5,1fr)}
.times {grid-template-columns:repeat(3,1fr)}
button {background:#f2f4fb;border-radius:10px;padding:8px 0;font-weight:700;cursor:pointer}
button:hover {outline:2px solid #bfb0ee}
button[aria-pressed=true],.confirm {background:#6234cb;color:white}
.confirm {width:100%;padding:12px;font-size:13px;border-radius:14px}
small {display:block}
.success {height:211px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;font-size:15px}
.success svg {color:#00875e}
.notice {position:absolute;right:0;top:27%;padding:14px 18px;gap:12px;background:white;border-radius:16px;box-shadow:0 10px 40px #31266524;font-size:14px;font-weight:750;pointer-events:none}
.notice svg {color:#6234cb}
.notice small {font-weight:550;color:#56627c;margin-top:2px}
@media(max-width:1150px){.notice{display:none}}
</style>
