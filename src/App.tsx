/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  TrendingUp, 
  Layers, 
  Zap, 
  Target, 
  Store, 
  Users, 
  Briefcase,
  ChevronRight,
  Info
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Legend as RechartsLegend, 
  Tooltip as RechartsTooltip,
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis
} from 'recharts';
import { cn } from '@/src/lib/utils';

const TRIAD_DATA = [
  { name: 'Parceria Estratégica', value: 65, color: '#4f46e5' },
  { name: 'Vantagem Financeira', value: 25, color: '#94a3b8' },
  { name: 'Estreitamento de Laços', value: 10, color: '#06b6d4' },
];

const POWER_DATA = [
  { subject: 'Capital Disponível', arezzo: 90, soma: 60, fullMark: 100 },
  { subject: 'Tempo/Urgência', arezzo: 30, soma: 90, fullMark: 100 },
  { subject: 'Informação', arezzo: 95, soma: 70, fullMark: 100 },
  { subject: 'BATNA', arezzo: 80, soma: 50, fullMark: 100 },
  { subject: 'Escala de Mercado', arezzo: 85, soma: 80, fullMark: 100 },
];

const NavItem = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a 
    href={href} 
    className="text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors"
  >
    {children}
  </a>
);

const StatCard = ({ title, value, label, colorClass }: { title: string; value: string; label: string; colorClass: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={cn("p-8 rounded-2xl text-white", colorClass)}
  >
    <span className="block text-3xl font-bold mb-1">{value}</span>
    <span className="text-white/70 text-sm">{label}</span>
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">A</div>
            <span className="font-bold text-gray-900 tracking-tight">AREZZO&CO + GRUPO SOMA</span>
          </div>
          <div className="hidden md:flex space-x-6">
            <NavItem href="#triade">Tríade</NavItem>
            <NavItem href="#ativos">Ativos</NavItem>
            <NavItem href="#poder">Poder</NavItem>
            <NavItem href="#zopa">ZOPA</NavItem>
          </div>
        </div>
      </nav>

      {/* Hero Header */}
      <header className="py-16 px-4 max-w-7xl mx-auto border-b border-gray-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 opacity-10 blur-3xl">
          <div className="w-[500px] h-[500px] bg-indigo-600 rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-6 mb-8">
              <img 
                src="https://logodownload.org/wp-content/uploads/2021/04/arezzo-co-logo.png" 
                alt="Arezzo&Co" 
                className="h-12 object-contain hover:scale-105 transition-all"
                referrerPolicy="no-referrer"
              />
              <div className="h-8 w-px bg-gray-200"></div>
              <img 
                src="https://logodownload.org/wp-content/uploads/2021/04/grupo-soma-logo.png" 
                alt="Grupo Soma" 
                className="h-12 object-contain hover:scale-105 transition-all"
                referrerPolicy="no-referrer"
              />
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              O "Big Bang" da <span className="text-indigo-600">Moda Brasileira</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Análise técnica da fusão entre <strong>Arezzo&Co</strong> e <strong>Grupo Soma</strong>. Uma jornada de negociação que uniu 34 marcas e R$ 12 bilhões em receita anual.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2">
                <TrendingUp className="w-4 h-4" /> 54% Arezzo&Co
              </div>
              <div className="bg-cyan-50 text-cyan-700 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2">
                <Layers className="w-4 h-4" /> 46% Grupo Soma
              </div>
            </div>
          </motion.div>
          
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="absolute -inset-4 bg-gradient-to-tr from-indigo-500/20 to-cyan-500/20 blur-2xl rounded-3xl -z-10"
            ></motion.div>
            <div className="grid grid-cols-2 gap-4">
              <StatCard title="Receita" value="R$ 12Bi" label="Receita Bruta" colorClass="bg-gray-900 shadow-2xl shadow-black/20" />
              <StatCard title="Marcas" value="34" label="Marcas Ativas" colorClass="bg-indigo-600 shadow-2xl shadow-indigo-600/20" />
              <StatCard title="Lojas" value="2.057" label="Lojas Totais" colorClass="bg-indigo-500 shadow-2xl shadow-indigo-500/20" />
              <StatCard title="Multimarcas" value="21K" label="Multimarcas" colorClass="bg-gray-800 shadow-2xl shadow-black/20" />
            </div>
            <motion.img 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=800&auto=format&fit=crop" 
              alt="Arezzo & Soma Fashion" 
              className="mt-8 rounded-2xl w-full h-48 object-cover shadow-xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-20 space-y-32">
        
        {/* Brands Showcase */}
        <section className="scroll-mt-24 relative">
          <div className="absolute inset-0 -z-10 opacity-10">
            <img 
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1920&auto=format&fit=crop" 
              alt="Arezzo & Soma Retail" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="text-center mb-12">
            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-2">Portfólio de Elite</h2>
            <h3 className="text-3xl font-bold mb-4">Marcas que Definem o Mercado</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: 'Arezzo', img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=400&auto=format&fit=crop' },
              { name: 'Schutz', img: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=400&auto=format&fit=crop' },
              { name: 'Anacapri', img: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=400&auto=format&fit=crop' },
              { name: 'Reserva', img: 'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?q=80&w=400&auto=format&fit=crop' },
              { name: 'Hering', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=400&auto=format&fit=crop' },
              { name: 'Farm', img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=400&auto=format&fit=crop' },
              { name: 'Animale', img: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=400&auto=format&fit=crop' },
              { name: 'Cris Barros', img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=400&auto=format&fit=crop' },
              { name: 'Vans', img: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=400&auto=format&fit=crop' },
              { name: 'Baw', img: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=400&auto=format&fit=crop' },
              { name: 'Alexandre Birman', img: 'https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?q=80&w=400&auto=format&fit=crop' },
              { name: 'Dzarm', img: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=400&auto=format&fit=crop' },
            ].map((brand) => (
              <motion.div 
                key={brand.name}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/80 backdrop-blur-sm border border-gray-100 p-2 rounded-xl flex flex-col items-center justify-center gap-2 grayscale hover:grayscale-0 transition-all shadow-sm hover:shadow-md overflow-hidden"
              >
                <img src={brand.img} alt={brand.name} className="h-24 w-full object-cover rounded-lg" referrerPolicy="no-referrer" />
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">{brand.name}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Section 1: Triad */}
        <section id="triade" className="scroll-mt-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">1. Identificação da Tríade de Postura</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">Esta seção analisa as motivações centrais das partes. A fusão foi impulsionada por sinergia e visão de longo prazo, colocando a parceria estratégica no centro do acordo.</p>
          </div>
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2 space-y-6">
              <p className="text-gray-600 leading-relaxed">
                Analisando as declarações dos CEOs e o desfecho da operação, identificamos que a <strong>Parceria Estratégica</strong> foi o pilar dominante. O acordo "a preço de tela", sem prêmio de controle, reflete uma visão de valor futuro sobre o ganho imediato.
              </p>
              <div className="space-y-4">
                {TRIAD_DATA.map((item) => (
                  <motion.div 
                    key={item.name}
                    whileHover={{ x: 10 }}
                    className={cn(
                      "p-4 border-l-4 rounded bg-opacity-50",
                      item.name === 'Parceria Estratégica' ? "bg-indigo-50 border-indigo-600" :
                      item.name === 'Vantagem Financeira' ? "bg-slate-50 border-slate-400" :
                      "bg-cyan-50 border-cyan-500"
                    )}
                  >
                    <h4 className="font-bold text-gray-900">{item.name} ({item.value}%)</h4>
                    <p className="text-sm text-gray-600">
                      {item.name === 'Parceria Estratégica' && "Foco em sinergias industriais (R$ 4,5 bilhões) e complementaridade de portfólio."}
                      {item.name === 'Vantagem Financeira' && "Mitigação da MP 1185 e desalavancagem necessária do Grupo Soma."}
                      {item.name === 'Estreitamento de Laços' && "Relacionamento histórico entre as famílias Birman e Jereissati."}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="md:w-1/2 h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={TRIAD_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {TRIAD_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                  <RechartsLegend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* Section 2: Assets */}
        <section id="ativos" className="scroll-mt-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">2. Tangíveis e Intangíveis</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">A troca na mesa de negociação envolveu ativos físicos e capitais simbólicos profundos que sustentam o valuation da nova companhia.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Tangible Assets */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="glass-card p-8 rounded-2xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 text-6xl font-bold group-hover:opacity-10 transition-opacity">T</div>
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mr-3 text-sm">01</span>
                Itens Tangíveis
              </h3>
              <div className="space-y-6">
                {[
                  { title: "Parque Industrial Hering", desc: "Capacidade produtiva de malharia para internalização da produção da Reserva e redução de custos." },
                  { title: "Relação de Troca Acionária", desc: "Divisão consolidada via troca de ações (all-stock deal) sem desembolso de caixa imediato." },
                  { title: "Rede de Lojas (2.000+)", desc: "Poder de barganha imobiliário em shoppings e centros comerciais." }
                ].map((item, i) => (
                  <div key={i} className="border-b border-gray-100 pb-4 last:border-0">
                    <span className="font-semibold block text-gray-900">{item.title}</span>
                    <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
                  </div>
                ))}
              </div>
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Hering_Blumenau.jpg/1200px-Hering_Blumenau.jpg" 
                alt="Industrial Brazil - Hering" 
                className="mt-8 rounded-xl w-full h-48 object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Intangible Assets */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="glass-card p-8 rounded-2xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 text-6xl font-bold group-hover:opacity-10 transition-opacity">I</div>
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mr-3 text-sm">02</span>
                Itens Intangíveis
              </h3>
              <div className="space-y-6">
                {[
                  { title: "A 'LVMH Brasileira'", desc: "Poder reputacional e atratividade para marcas internacionais e investidores institucionais." },
                  { title: "Expertise de Marca (Brand Equity)", desc: "Domínio da Arezzo em calçados e do Soma em vestuário de alto padrão." },
                  { title: "Cultura de Execução", desc: "O histórico de M&A agressivo da Arezzo somado ao design criativo do Soma." }
                ].map((item, i) => (
                  <div key={i} className="border-b border-gray-100 pb-4 last:border-0">
                    <span className="font-semibold block text-gray-900">{item.title}</span>
                    <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
                  </div>
                ))}
              </div>
              <img 
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop" 
                alt="Brazil Runway - Fashion Week" 
                className="mt-8 rounded-xl w-full h-48 object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </section>

        {/* Section 3: Power Variables */}
        <section id="poder" className="scroll-mt-24">
          <div className="bg-gray-900 rounded-3xl p-10 md:p-16 text-white overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold mb-4">3. As Variáveis de Poder</h2>
                  <p className="text-gray-400">Neste gráfico radar, comparamos as forças das duas holdings no momento do fechamento. A Arezzo detinha maior poder de informação e capital, enquanto o Soma sofria pressão do tempo.</p>
                </div>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0">
                      <Info className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                      <h4 className="text-indigo-400 font-bold uppercase text-xs tracking-widest mb-1">Informação</h4>
                      <p className="text-gray-300 text-sm">A Arezzo possuía diagnósticos operacionais superiores, sabendo exatamente onde a Hering precisava de melhoria.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0">
                      <Zap className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                      <h4 className="text-indigo-400 font-bold uppercase text-xs tracking-widest mb-1">Tempo (Pressão)</h4>
                      <p className="text-gray-300 text-sm">O Grupo Soma precisava de uma solução estratégica rápida para lidar com o endividamento e mudanças tributárias (MP 1185).</p>
                    </div>
                  </div>
                </div>
                <div className="pt-6 border-t border-white/10">
                  <span className="text-indigo-200 font-semibold block italic">
                    "A Arezzo agiu como a incorporadora jurídica, refletindo sua posição de balanço mais robusta."
                  </span>
                </div>
              </div>
              <div className="bg-white/5 rounded-2xl p-6 h-[450px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={POWER_DATA}>
                    <PolarGrid stroke="#4a5568" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#cbd5e1', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar
                      name="Arezzo&Co"
                      dataKey="arezzo"
                      stroke="#818cf8"
                      fill="#818cf8"
                      fillOpacity={0.6}
                    />
                    <Radar
                      name="Grupo Soma"
                      dataKey="soma"
                      stroke="#ffffff"
                      fill="#ffffff"
                      fillOpacity={0.2}
                    />
                    <RechartsLegend />
                    <RechartsTooltip contentStyle={{ backgroundColor: '#1a202c', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: ZOPA */}
        <section id="zopa" className="scroll-mt-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">4. Estimativa da ZOPA e Ponto de Recuo</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Entenda a Zona de Possível Acordo. O desafio foi encontrar uma relação de troca que não diluísse demais a Arezzo, mas que desse valor justo aos ativos do Soma.</p>
          </div>

          <div className="max-w-4xl mx-auto bg-white border border-gray-100 p-8 rounded-3xl shadow-sm">
            <div className="relative h-32 mb-12 flex items-center">
              <div className="absolute inset-x-0 h-1 bg-gray-100 rounded-full"></div>
              
              {/* ZOPA Range */}
              <div className="absolute left-[30%] right-[30%] h-6 bg-indigo-500/10 border-x-2 border-indigo-500 flex items-center justify-center">
                <span className="absolute -top-8 text-[10px] font-bold text-indigo-600 uppercase tracking-widest">ZOPA (Troca Acionária)</span>
              </div>

              {/* Points */}
              <div className="absolute left-0 flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-gray-300 mb-2"></div>
                <span className="text-[10px] font-bold text-gray-500 uppercase text-center">Valuation<br/>Piso</span>
              </div>
              
              <div className="absolute left-[30%] flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-indigo-600 mb-2"></div>
                <span className="text-[10px] font-bold text-indigo-600 uppercase text-center">Início<br/>Acordo</span>
              </div>

              <div className="absolute right-[30%] flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-indigo-600 mb-2"></div>
                <span className="text-[10px] font-bold text-indigo-600 uppercase text-center">Fim<br/>Acordo</span>
              </div>

              <div className="absolute right-0 flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-red-500 mb-2"></div>
                <span className="text-[10px] font-bold text-red-500 uppercase text-center">Ponto de<br/>Recuo</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="p-6 bg-gray-50 rounded-2xl border border-gray-100"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Target className="w-5 h-5 text-gray-400" />
                  <strong className="text-gray-900">Limite da Arezzo (Recuo)</strong>
                </div>
                <p className="text-gray-600 leading-relaxed">Não aceitar uma fusão de iguais (50/50). A Arezzo exigia o controle operacional e jurídico (54%).</p>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="p-6 bg-indigo-50 rounded-2xl border border-indigo-100"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Briefcase className="w-5 h-5 text-indigo-600" />
                  <strong className="text-indigo-900">Acordo Final</strong>
                </div>
                <p className="text-indigo-800 leading-relaxed">0,12 ações Arezzo por 1 Soma. Um equilíbrio que refletiu o valor de mercado de ambas sem ágio excessivo.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Call to Action / Summary */}
        <section className="bg-indigo-600 rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-6">Conclusão Estratégica</h2>
          <p className="text-indigo-100 max-w-2xl mx-auto mb-8 text-lg">
            A criação da Azzas 2154 não é apenas uma fusão de números, mas uma consolidação de ecossistemas. O sucesso dependerá da integração das culturas e da captura das sinergias industriais projetadas.
          </p>
          <div className="flex justify-center gap-8 flex-wrap">
            <div className="flex items-center gap-2">
              <Store className="w-5 h-5 text-indigo-300" />
              <span>2.000+ Lojas</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-300" />
              <span>Liderança Consolidada</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-indigo-300" />
              <span>R$ 4.5Bi Sinergias</span>
            </div>
          </div>
        </section>

      </main>

      <footer className="bg-gray-50 border-t border-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center text-white text-xs font-bold">A</div>
            <span className="font-bold text-gray-900 tracking-tight">AREZZO&CO + GRUPO SOMA</span>
          </div>
          <p className="text-gray-400 text-sm mb-2">Análise baseada em Fatos Relevantes e Dados Públicos de Mercado (CVM).</p>
          <p className="text-gray-300 text-xs">© 2024 Azzas 2154 - Estudo de Caso de Negociação</p>
        </div>
      </footer>
    </div>
  );
}
