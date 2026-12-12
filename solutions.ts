import {
  LayoutDashboard, Dumbbell, Utensils, Store, PawPrint, Stethoscope,
  Sprout, Scissors, Wallet, Globe, Smartphone, CodeXml
} from '@lucide/vue'

export const fitUrl = 'https://fit.dinblu.com.br/'
export const clientUrl = 'https://gestao.dinblu.com.br/user/login/'

export const solutions = [
  { name: 'Dinblu Web', icon: LayoutDashboard, color: '#1261ee', to: '/solucoes/dinblu-web',
    description: 'Controle vendas, estoque e financeiro em um só sistema.' },
  { name: 'DinbluFit', icon: Dumbbell, color: '#00885f', to: '/solucoes/dinblu-fit',
    description: 'Gerencie alunos, turmas e mensalidades da sua academia.' },
  { name: 'Dinblu Food', icon: Utensils, color: '#e96212', to: '/solucoes/dinblu-food',
    description: 'Organize mesas, pedidos e entregas do seu restaurante.' },
  { name: 'Dinblu Shop', icon: Store, color: '#8040d9', to: '/solucoes/dinblu-shop',
    description: 'Conecte sua loja virtual ao estoque e às vendas do balcão.' },
  { name: 'Dinblu Pet', icon: PawPrint, color: '#ce397a', to: '/solucoes/dinblu-pet',
    description: 'Agende serviços e acompanhe o histórico de cada pet.' },
  { name: 'Dinblu Clínica', icon: Stethoscope, color: '#00859a', to: '/solucoes/dinblu-clinica',
    description: 'Organize consultas, prontuários e a rotina da sua clínica.' },
  { name: 'Dinblu Agro', icon: Sprout, color: '#46832c', to: '/solucoes/dinblu-agro',
    description: 'Acompanhe a produção, os custos e os insumos no campo.' },
  { name: 'Dinblu Salão', icon: Scissors, color: '#bf5085', to: '/solucoes/dinblu-salao',
    description: 'Cuide da agenda, dos clientes e das comissões do salão.' },
  { name: 'Dinblu Finanças', icon: Wallet, color: '#08816b', to: '/solucoes/dinblu-financas',
    description: 'Controle gastos, planeje metas e projete seu saldo por 12 meses.' },
  { name: 'Sites', icon: Globe, color: '#1261ee', to: '/solucoes/desenvolvimento-sites',
    description: 'Mostre seu trabalho e receba pedidos de orçamento pelo site.' },
  { name: 'Aplicativos', icon: Smartphone, color: '#8040d9', to: '/solucoes/aplicativos-mobile',
    description: 'Facilite pedidos e reservas com um app para Android e iOS.' },
  { name: 'Sistemas sob medida', icon: CodeXml, color: '#1466aa', to: '/solucoes/desenvolvimentos',
    description: 'Conecte setores e evite digitar os mesmos dados duas vezes.' }
]
