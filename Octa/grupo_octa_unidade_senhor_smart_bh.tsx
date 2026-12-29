import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  LayoutDashboard,
  Kanban,
  RefreshCw,
  Bell,
  Users,
  Settings,
  LogOut,
  Search,
  Filter,
  Plus,
  Smartphone,
  Laptop,
  Gamepad2,
  Cpu,
  Clock,
  AlertTriangle,
  CheckCircle2,
  MapPin,
  UserCheck,
  Shield,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  MessageCircle,
  Camera,
  FileText,
  History,
  ArrowRightLeft,
  Sun,
  Moon,
  X,
  ChevronRight,
  ChevronDown,
  Building2,
  Trash2,
  Edit3,
  Wrench,
  Package,
  DollarSign,
  RotateCcw,
  ExternalLink,
  Check,
  Info,
  Upload,
  ShieldCheck,
  User,
  Mail,
  Bot,
  Send,
  Receipt,
  TrendingUp,
  TrendingDown,
  Wallet,
  Sparkles,
  FileSpreadsheet,
  Calendar
} from 'lucide-react';

// ============================================================================
// BRAND LOGO: Stylized Tech Octopus (Grupo Octa Palette)
// Colors: Navy #0A2E5C, Blue #0077C8, Turquoise #00B4D8, Orange #F27D16
// ============================================================================
const OctaLogo = ({ size = 40, showText = true, darkMode = true, compact = false }) => (
  <div className="flex items-center gap-3 select-none">
    <div
      style={{ width: size, height: size }}
      className="relative flex-shrink-0 flex items-center justify-center rounded-xl bg-gradient-to-br from-[#061E3D] to-[#0077C8] p-1 shadow-lg border border-[#F27D16]/40"
    >
      <svg viewBox="0 0 100 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Tentacles with orange accents */}
        <path d="M28 58 C18 62, 12 72, 16 82 C19 88, 25 84, 24 78 C23 72, 28 66, 35 63" fill="none" stroke="#F27D16" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M35 62 C25 70, 26 84, 34 89 C40 92, 43 85, 39 80 C36 75, 38 69, 43 65" fill="none" stroke="#00B4D8" strokeWidth="5" strokeLinecap="round" />
        <path d="M46 65 C42 75, 44 88, 50 92 C56 88, 58 75, 54 65" fill="none" stroke="#0077C8" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M57 65 C62 69, 64 75, 61 80 C57 85, 60 92, 66 89 C74 84, 75 70, 65 62" fill="none" stroke="#00B4D8" strokeWidth="5" strokeLinecap="round" />
        <path d="M65 63 C72 66, 77 72, 76 78 C75 84, 81 88, 84 82 C88 72, 82 62, 72 58" fill="none" stroke="#F27D16" strokeWidth="4.5" strokeLinecap="round" />
        {/* Upper holding tentacles */}
        <path d="M30 48 C18 46, 14 36, 18 28" fill="none" stroke="#00B4D8" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M70 48 C82 46, 86 36, 82 28" fill="none" stroke="#00B4D8" strokeWidth="4.5" strokeLinecap="round" />
        {/* Mini icons held by tentacles */}
        <rect x="8" y="16" width="12" height="18" rx="2" fill="#061E3D" stroke="#00B4D8" strokeWidth="1.5" />
        <circle cx="14" cy="30" r="1" fill="#F27D16" />
        <rect x="76" y="16" width="18" height="12" rx="1.5" fill="#061E3D" stroke="#00B4D8" strokeWidth="1.5" />
        <line x1="74" y1="28" x2="96" y2="28" stroke="#F27D16" strokeWidth="2" strokeLinecap="round" />
        <circle cx="16" cy="84" r="5" fill="#061E3D" stroke="#F27D16" strokeWidth="1.5" />
        <circle cx="84" cy="84" r="5" fill="#061E3D" stroke="#00B4D8" strokeWidth="1.5" />
        {/* Octopus Head */}
        <path d="M28 48 C28 24, 72 24, 72 48 C72 60, 62 66, 50 66 C38 66, 28 60, 28 48 Z" fill="url(#octaHead)" stroke="#061E3D" strokeWidth="2.5" />
        {/* Eyes */}
        <path d="M36 47 C38 43, 44 43, 46 47 C44 50, 38 50, 36 47 Z" fill="#FFFFFF" />
        <circle cx="42" cy="47" r="2" fill="#061E3D" />
        <path d="M54 47 C56 43, 62 43, 64 47 C62 50, 56 50, 54 47 Z" fill="#FFFFFF" />
        <circle cx="58" cy="47" r="2" fill="#061E3D" />
        {/* Highlight */}
        <ellipse cx="44" cy="34" rx="8" ry="3.5" transform="rotate(-15 44 34)" fill="#FFFFFF" fillOpacity="0.35" />
        <defs>
          <linearGradient id="octaHead" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00B4D8" />
            <stop offset="100%" stopColor="#0077C8" />
          </linearGradient>
        </defs>
      </svg>
    </div>
    {showText && (
      <div className="flex flex-col leading-tight">
        <span className={`font-extrabold tracking-tight ${compact ? 'text-base' : 'text-lg'} text-white`}>
          GRUPO <span className="text-[#F27D16]">OCTA</span>
        </span>
        <span className="text-[11px] font-semibold tracking-wide text-[#F27D16]">
          Unidade Senhor Smart BH
        </span>
      </div>
    )}
  </div>
);

// ============================================================================
// CONSTANTS & CONFIGURATION
// ============================================================================
const STORAGE_KEY = 'grupo_octa_senhor_smart_v2_navy';

const KANBAN_COLUMNS = [
  { id: 'cliente_novo', title: '1. Cliente novo', color: 'bg-sky-400', badge: 'bg-sky-500/20 text-sky-200 border border-sky-400/30' },
  { id: 'fechamentos', title: '2. Fechamentos', color: 'bg-indigo-400', badge: 'bg-indigo-500/20 text-indigo-200 border border-indigo-400/30' },
  { id: 'buscando_peca', title: '3. Buscando peça', color: 'bg-amber-400', badge: 'bg-amber-500/20 text-amber-200 border border-amber-400/30' },
  { id: 'comprar_peca', title: '4. Comprar peça', color: 'bg-[#F27D16]', badge: 'bg-[#F27D16]/20 text-orange-200 border border-[#F27D16]/40' },
  { id: 'aguardando_peca', title: '5. Aguardando peça', color: 'bg-yellow-400', badge: 'bg-yellow-500/20 text-yellow-200 border border-yellow-400/30' },
  { id: 'reparo_em_fila', title: '6. Reparo em fila', color: 'bg-[#00B4D8]', badge: 'bg-[#00B4D8]/20 text-cyan-200 border border-[#00B4D8]/40' },
  { id: 'em_reparo_dia', title: '7. Em reparo no dia', color: 'bg-[#0077C8]', badge: 'bg-[#0077C8]/30 text-blue-100 border border-[#00B4D8]/40' },
  { id: 'imprevistos', title: '8. Imprevistos', color: 'bg-rose-500', badge: 'bg-rose-500/20 text-rose-200 border border-rose-400/30' },
  { id: 'aguardando_retirar', title: '9. Aguardando cliente retirar', color: 'bg-emerald-400', badge: 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30' },
  { id: 'pronto_motoboy', title: '10. Pronto para motoboy buscar', color: 'bg-teal-400', badge: 'bg-teal-500/20 text-teal-200 border border-teal-400/30' },
  { id: 'aguardando_pagamento', title: '11. Aguardando pagamento', color: 'bg-purple-400', badge: 'bg-purple-500/20 text-purple-200 border border-purple-400/30' },
  { id: 'aguardando_sem_conserto', title: '12. Aguardando retirada sem conserto', color: 'bg-slate-400', badge: 'bg-slate-500/30 text-slate-200 border border-slate-400/30' },
  { id: 'finalizadas', title: '13. Finalizadas', color: 'bg-green-500', badge: 'bg-green-500/20 text-green-200 border border-green-400/30' },
  { id: 'sem_reparo', title: '14. Sem reparo', color: 'bg-zinc-400', badge: 'bg-zinc-500/30 text-zinc-200 border border-zinc-400/30' },
  { id: 'canceladas', title: '15. Canceladas', color: 'bg-red-500', badge: 'bg-red-500/20 text-red-200 border border-red-400/30' },
];

const LOCATIONS = [
  'Recepção / Balcão',
  'Bancada 01 - Microsolda',
  'Bancada 02 - Smartphones',
  'Bancada 03 - Notebooks',
  'Bancada 04 - Videogames',
  'Armário de Peças / Espera',
  'Prateleira Pronto para Retirada',
  'URA Ademar (Externo)',
  'URA Luiz (Externo)',
  'URA Igor (Externo)',
  'URA Ninja (Externo)',
  'Entregue ao Cliente / Motoboy',
];

const INITIAL_UNITS = [
  { id: 'unit_bh_1', name: 'Unidade Senhor Smart BH', city: 'Belo Horizonte - MG', active: true, cnpj: '00.000.000/0001-00' },
];

const INITIAL_USERS = [
  { id: 'u_marcos', name: 'Marcos', role: 'admin', roleLabel: 'Administrador Geral', type: 'internal', active: true, unitId: 'unit_bh_1', email: 'marcos@grupoocta.com.br', avatarColor: 'bg-[#F27D16]' },
  { id: 'u_lucca', name: 'Lucca', role: 'manager', roleLabel: 'Gerente do Laboratório', type: 'internal', active: true, unitId: 'unit_bh_1', email: 'lucca@grupoocta.com.br', avatarColor: 'bg-[#0077C8]' },
  { id: 'u_guilherme', name: 'Guilherme', role: 'manager', roleLabel: 'Acesso Técnico Ampliado', type: 'internal', active: true, unitId: 'unit_bh_1', email: 'guilherme@grupoocta.com.br', avatarColor: 'bg-[#00B4D8]' },
  { id: 'u_gabriel', name: 'Gabriel', role: 'tech', roleLabel: 'Técnico Interno', type: 'internal', active: true, unitId: 'unit_bh_1', email: 'gabriel@grupoocta.com.br', avatarColor: 'bg-emerald-600' },
  { id: 'u_marcos_araujo', name: 'Marcos Araújo', role: 'tech', roleLabel: 'Técnico Interno', type: 'internal', active: true, unitId: 'unit_bh_1', email: 'marcos.araujo@grupoocta.com.br', avatarColor: 'bg-indigo-600' },
  { id: 'u_nicolas', name: 'Nicolas', role: 'commercial', roleLabel: 'Atendimento e Comercial', type: 'internal', active: true, unitId: 'unit_bh_1', email: 'nicolas@grupoocta.com.br', avatarColor: 'bg-[#F27D16]' },
  { id: 'u_ura_ademar', name: 'URA Ademar', role: 'ura', roleLabel: 'Prestador Externo (URA)', type: 'external', active: true, unitId: 'unit_bh_1', email: 'ademar@ura.externo', avatarColor: 'bg-amber-700' },
  { id: 'u_ura_luiz', name: 'URA Luiz', role: 'ura', roleLabel: 'Prestador Externo (URA)', type: 'external', active: true, unitId: 'unit_bh_1', email: 'luiz@ura.externo', avatarColor: 'bg-orange-700' },
  { id: 'u_ura_igor', name: 'URA Igor', role: 'ura', roleLabel: 'Prestador Externo (URA)', type: 'external', active: true, unitId: 'unit_bh_1', email: 'igor@ura.externo', avatarColor: 'bg-rose-700' },
  { id: 'u_ura_ninja', name: 'URA Ninja', role: 'ura', roleLabel: 'Prestador Externo (URA)', type: 'external', active: true, unitId: 'unit_bh_1', email: 'ninja@ura.externo', avatarColor: 'bg-slate-600' },
  { id: 'u_cliente_ana', name: 'Ana Paula Silva (Cliente)', role: 'client', roleLabel: 'Área do Cliente', type: 'client', active: true, unitId: 'unit_bh_1', email: 'ana.silva@email.com', linkedClientName: 'Ana Paula Silva', avatarColor: 'bg-teal-600' },
];

const nowIso = (offsetHours = 0) => new Date(Date.now() + offsetHours * 3600000).toISOString();
const fmtDateTime = (iso) => {
  if (!iso) return '-';
  const d = new Date(iso);
  return d.toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
};
const fmtDate = (iso) => {
  if (!iso) return '-';
  const d = new Date(iso);
  return d.toLocaleDateString('pt-BR');
};

const isOverdue = (os) => {
  if (['finalizadas', 'sem_reparo', 'canceladas'].includes(os.status)) return false;
  return new Date(os.dueDate) < new Date();
};

const INITIAL_CAMPAIGNS = [
  {
    id: 'camp_google_tela',
    name: 'Google Ads - Troca de Tela iPhone',
    channel: 'Google Ads',
    spend: 1850,
    impressions: 24300,
    clicks: 1120,
    advice: 'Maior volume de conversão. Aumentar orçamento em +20% nos horários de pico (11h às 15h) e negativar termos como "tela barata" ou "conserto grátis".',
    status: 'escalar',
  },
  {
    id: 'camp_google_placa',
    name: 'Google Ads - Notebook & Placa',
    channel: 'Google Ads',
    spend: 1200,
    impressions: 11800,
    clicks: 540,
    advice: 'Ticket médio excelente em reparos de placa. Destacar no anúncio a garantia estendida de 2 anos e diagnóstico transparente para reduzir objeções de preço.',
    status: 'otimizar',
  },
  {
    id: 'camp_meta_plotagem',
    name: 'Meta Ads - Placa / Microsolda',
    channel: 'Meta Ads',
    spend: 950,
    impressions: 38500,
    clicks: 890,
    advice: 'Custo por lead competitivo, mas muitos leads dizem "vou consultar terceiros". Ajustar script do WhatsApp reforçando 12x sem juros e 10% de desconto no Pix.',
    status: 'ajustar_script',
  },
  {
    id: 'camp_organico',
    name: 'Orgânico / WhatsApp / Indicação',
    channel: 'Orgânico',
    spend: 0,
    impressions: 4200,
    clicks: 310,
    advice: 'Maior taxa de fechamento natural. Ativar campanha de pós-venda pedindo avaliação no Google Meu Negócio e cupom de indicação.',
    status: 'manter',
  },
];

const INITIAL_LEADS = [
  {
    id: 'LD-101',
    clientName: 'Camila Rodrigues',
    phone: '31991234567',
    equipment: 'iPhone 13 Pro - Tela',
    campaignId: 'camp_google_tela',
    campaignName: 'Google Ads - Troca de Tela iPhone',
    estimatedValue: 1190,
    outcome: 'won', // pending | won | lost
    gptReason: 'Aprovou pelo desconto de 10% no Pix e garantia de 2 anos na tela.',
    gptFollowUp: 'Confirmar recebimento no balcão e gerar OS no GestFix.',
    updatedAt: nowIso(-2),
    aiAnalyzed: true,
  },
  {
    id: 'LD-102',
    clientName: 'Eduardo Santana',
    phone: '31988345678',
    equipment: 'MacBook Air M1 - Placa',
    campaignId: 'camp_google_placa',
    campaignName: 'Google Ads - Notebook & Placa',
    estimatedValue: 1650,
    outcome: 'lost',
    gptReason: 'Achou o preço alto / comparou com concorrente sem garantia estendida.',
    gptFollowUp: 'Follow-up em 48h enviando vídeo do laboratório e condição 12x sem juros.',
    updatedAt: nowIso(-3),
    aiAnalyzed: true,
  },
  {
    id: 'LD-103',
    clientName: 'Larissa Ribeiro',
    phone: '31997456789',
    equipment: 'iPhone 14 - Não liga (Microsolda)',
    campaignId: 'camp_meta_plotagem',
    campaignName: 'Meta Ads - Placa / Microsolda',
    estimatedValue: 850,
    outcome: 'pending',
    gptReason: 'Foi consultar marido/pai/chefe antes de aprovar o reparo de placa.',
    gptFollowUp: 'Follow-up em 24h reforçando segurança dos dados e diagnóstico sem compromisso.',
    updatedAt: nowIso(-1),
    aiAnalyzed: true,
  },
  {
    id: 'LD-104',
    clientName: 'Rodrigo Alencar',
    phone: '31984567890',
    equipment: 'Samsung S23 Ultra - Tela',
    campaignId: 'camp_google_tela',
    campaignName: 'Google Ads - Troca de Tela iPhone',
    estimatedValue: 1490,
    outcome: 'won',
    gptReason: 'Optou pelo reparo imediato após confirmar 12x sem juros no cartão.',
    gptFollowUp: 'Enviar link de acompanhamento da OS assim que entrar na bancada.',
    updatedAt: nowIso(-4),
    aiAnalyzed: true,
  },
  {
    id: 'LD-105',
    clientName: 'Vanessa Moura',
    phone: '31993678901',
    equipment: 'Dell G15 - Não carrega',
    campaignId: 'camp_google_placa',
    campaignName: 'Google Ads - Notebook & Placa',
    estimatedValue: 720,
    outcome: 'lost',
    gptReason: 'Sem limite no cartão / preferiu esperar virar a fatura.',
    gptFollowUp: 'Follow-up no dia 05 com oferta de 10% no Pix.',
    updatedAt: nowIso(-5),
    aiAnalyzed: true,
  },
  {
    id: 'LD-106',
    clientName: 'Henrique Bastos',
    phone: '31998789012',
    equipment: 'iPhone 12 - Troca de Bateria',
    campaignId: 'camp_organico',
    campaignName: 'Orgânico / WhatsApp / Indicação',
    estimatedValue: 380,
    outcome: 'won',
    gptReason: 'Cliente indicado por amigo; fechou imediatamente sem objeções.',
    gptFollowUp: 'Pedir avaliação 5 estrelas após entrega.',
    updatedAt: nowIso(-1),
    aiAnalyzed: true,
  },
];

const INITIAL_ORDERS = [
  {
    id: 'OS-2026-1001',
    gestfixId: 'GF-88401',
    unitId: 'unit_bh_1',
    clientName: 'Ana Paula Silva',
    clientPhone: '31999112233',
    category: 'Smartphone',
    model: 'iPhone 14 Pro 256GB',
    serial: 'F2L9X0P1Q2',
    defect: 'Tela trincada após queda e touch falhando na parte superior.',
    receivedAt: nowIso(-72),
    dueDate: nowIso(24),
    lastMovedAt: nowIso(-2),
    status: 'em_reparo_dia',
    techStatus: 'Substituição de tela em andamento',
    assigneeId: 'u_gabriel',
    location: 'Bancada 02 - Smartphones',
    nextAction: 'Concluir colagem e testar Face ID',
    budget: 1450.00,
    internalCost: 820.00,
    supplier: 'ImportTech SP',
    warrantyDays: 90,
    isWarrantyReturn: false,
    diagnosis: 'Display OLED danificado internamente. Placa lógica sem sinais de oxidação ou curto.',
    procedures: 'Desmontagem completa, remoção de vedação antiga, teste com tela nova.',
    partsNeeded: 'Display OLED iPhone 14 Pro Original China',
    testsDone: 'Touch, brilho, True Tone, câmeras e alto-falante OK.',
    notes: [
      { id: 'n1', author: 'Gabriel', date: nowIso(-10), text: 'Display retirado do estoque. Custo interno conferido.', visibility: 'internal' },
      { id: 'n2', author: 'Gabriel', date: nowIso(-2), text: 'Olá Ana! Seu iPhone já está na bancada em processo de troca da tela. Em breve enviaremos o vídeo do teste final.', visibility: 'public' },
    ],
    media: [
      { id: 'm1', author: 'Gabriel', date: nowIso(-48), type: 'image', title: 'Estado inicial da tela', url: 'https://placehold.co/600x400/0A2E5C/F27D16?text=iPhone+14+Pro+-+Entrada', visibility: 'public' },
      { id: 'm2', author: 'Gabriel', date: nowIso(-4), type: 'image', title: 'Inspeção interna placa', url: 'https://placehold.co/600x400/061E3D/00B4D8?text=Inspecao+Interna+Placa', visibility: 'internal' },
    ],
    history: [
      { id: 'h1', date: nowIso(-72), actor: 'GestFix Sync', from: '-', to: 'Recepção / Balcão', statusFrom: '-', statusTo: 'cliente_novo', note: 'OS importada automaticamente do GestFix.' },
      { id: 'h2', date: nowIso(-48), actor: 'Lucca', from: 'Recepção / Balcão', to: 'Bancada 02 - Smartphones', statusFrom: 'cliente_novo', statusTo: 'em_reparo_dia', note: 'Atribuído ao técnico Gabriel.' },
    ],
  },
  {
    id: 'OS-2026-1002',
    gestfixId: 'GF-88402',
    unitId: 'unit_bh_1',
    clientName: 'Carlos Eduardo Mendes',
    clientPhone: '31988776655',
    category: 'Notebook',
    model: 'Dell Inspiron 15 3520',
    serial: 'DL-998877',
    defect: 'Não liga, LED de carga piscando 3x âmbar.',
    receivedAt: nowIso(-120),
    dueDate: nowIso(-12),
    lastMovedAt: nowIso(-18),
    status: 'aguardando_peca',
    techStatus: 'Aguardando chegada do CI de charge',
    assigneeId: 'u_marcos_araujo',
    location: 'Armário de Peças / Espera',
    nextAction: 'Cobrar transportadora sobre o pedido #459',
    budget: 680.00,
    internalCost: 145.00,
    supplier: 'EletroParts BH',
    warrantyDays: 90,
    isWarrantyReturn: false,
    diagnosis: 'Curto na linha primária de 19V próximo ao conector DC-Jack e CI de charge em fuga.',
    procedures: 'Isolado curto na placa mãe e solicitado componente de reposição.',
    partsNeeded: 'CI de Charge BQ24780S',
    testsDone: 'Aguardando solda do novo CI para testes.',
    notes: [
      { id: 'n3', author: 'Marcos Araújo', date: nowIso(-20), text: 'Fornecedor atrasou 1 dia na entrega do CI.', visibility: 'internal' },
    ],
    media: [],
    history: [
      { id: 'h3', date: nowIso(-120), actor: 'GestFix Sync', from: '-', to: 'Recepção / Balcão', statusFrom: '-', statusTo: 'cliente_novo', note: 'OS importada.' },
      { id: 'h4', date: nowIso(-30), actor: 'Lucca', from: 'Bancada 03 - Notebooks', to: 'Armário de Peças / Espera', statusFrom: 'reparo_em_fila', statusTo: 'aguardando_peca', note: 'Movido para espera de peça.' },
    ],
  },
  {
    id: 'OS-2026-1003',
    gestfixId: 'GF-88403',
    unitId: 'unit_bh_1',
    clientName: 'Rafael Oliveira',
    clientPhone: '31995554433',
    category: 'Videogame',
    model: 'PlayStation 5 Slim',
    serial: 'PS5-77211',
    defect: 'Sem sinal de vídeo HDMI após queda.',
    receivedAt: nowIso(-96),
    dueDate: nowIso(16),
    lastMovedAt: nowIso(-6),
    status: 'reparo_em_fila',
    techStatus: 'Encaminhado para URA Ademar (HDMI)',
    assigneeId: 'u_ura_ademar',
    location: 'URA Ademar (Externo)',
    nextAction: 'URA realizar troca da porta HDMI e filtro EMI',
    budget: 520.00,
    internalCost: 220.00,
    supplier: 'URA Ademar',
    warrantyDays: 90,
    isWarrantyReturn: false,
    diagnosis: 'Porta HDMI com pinos internos amassados.',
    procedures: 'Enviado ao prestador externo URA Ademar para microsolda.',
    partsNeeded: 'Conector HDMI PS5 Slim',
    testsDone: 'Pendente.',
    notes: [
      { id: 'n4', author: 'Lucca', date: nowIso(-6), text: 'Enviado para URA Ademar via motoboy às 14h.', visibility: 'internal' },
    ],
    media: [],
    history: [
      { id: 'h5', date: nowIso(-6), actor: 'Lucca', from: 'Bancada 04 - Videogames', to: 'URA Ademar (Externo)', statusFrom: 'reparo_em_fila', statusTo: 'reparo_em_fila', note: 'Transferência para prestador externo.' },
    ],
  },
  {
    id: 'OS-2026-1004',
    gestfixId: 'GF-88404',
    unitId: 'unit_bh_1',
    clientName: 'Juliana Costa',
    clientPhone: '31992223344',
    category: 'Smartphone',
    model: 'Samsung Galaxy S23 Ultra',
    serial: 'R9X881223',
    defect: 'Bateria descarregando rapidamente.',
    receivedAt: nowIso(-48),
    dueDate: nowIso(48),
    lastMovedAt: nowIso(-1),
    status: 'aguardando_retirar',
    techStatus: 'Concluído e testado',
    assigneeId: 'u_gabriel',
    location: 'Prateleira Pronto para Retirada',
    nextAction: 'Avisar cliente no WhatsApp para retirada',
    budget: 490.00,
    internalCost: 190.00,
    supplier: 'TechCell Distribuidora',
    warrantyDays: 90,
    isWarrantyReturn: false,
    diagnosis: 'Bateria com desgaste severo (saúde abaixo de 72%).',
    procedures: 'Troca de bateria por nova com vedação original.',
    partsNeeded: 'Bateria EB-BS918ABY',
    testsDone: 'Carregamento rápido, autonomia e vedação testados.',
    notes: [
      { id: 'n5', author: 'Nicolas', date: nowIso(-1), text: 'Cliente informou que vem retirar às 17h.', visibility: 'public' },
    ],
    media: [],
    history: [
      { id: 'h6', date: nowIso(-1), actor: 'Gabriel', from: 'Bancada 02 - Smartphones', to: 'Prateleira Pronto para Retirada', statusFrom: 'em_reparo_dia', statusTo: 'aguardando_retirar', note: 'Reparo finalizado.' },
    ],
  },
  {
    id: 'OS-2026-1005',
    gestfixId: 'GF-88405',
    unitId: 'unit_bh_1',
    clientName: 'Fernanda Alves',
    clientPhone: '31981112299',
    category: 'Notebook',
    model: 'MacBook Air M1 2020',
    serial: 'C02Z9988Q',
    defect: 'Teclado não responde algumas teclas após contato com café.',
    receivedAt: nowIso(-140),
    dueDate: nowIso(-24),
    lastMovedAt: nowIso(-12),
    status: 'imprevistos',
    techStatus: 'Oxidação mais extensa que o previsto',
    assigneeId: 'u_ura_luiz',
    location: 'URA Luiz (Externo)',
    nextAction: 'Aprovar novo orçamento com a cliente',
    budget: 1850.00,
    internalCost: 900.00,
    supplier: 'AppleParts MG',
    warrantyDays: 90,
    isWarrantyReturn: false,
    diagnosis: 'Além do teclado, há oxidação no conector da bateria e trackpad.',
    procedures: 'Banho químico e diagnóstico aprofundado.',
    partsNeeded: 'Topcase + Trackpad MacBook Air M1',
    testsDone: 'Pendente aprovação.',
    notes: [],
    media: [],
    history: [],
  },
  {
    id: 'OS-2026-1006',
    gestfixId: 'GF-88406',
    unitId: 'unit_bh_1',
    clientName: 'Bruno Martins',
    clientPhone: '31997778811',
    category: 'Smartphone',
    model: 'Xiaomi Poco X5 Pro',
    serial: 'XM-554433',
    defect: 'Não carrega, conector solto.',
    receivedAt: nowIso(-10),
    dueDate: nowIso(36),
    lastMovedAt: nowIso(-10),
    status: 'cliente_novo',
    techStatus: 'Aguardando triagem inicial',
    assigneeId: 'u_lucca',
    location: 'Recepção / Balcão',
    nextAction: 'Fazer triagem e atribuir técnico',
    budget: 240.00,
    internalCost: 65.00,
    supplier: 'Interno',
    warrantyDays: 90,
    isWarrantyReturn: false,
    diagnosis: 'Aguardando análise.',
    procedures: '',
    partsNeeded: '',
    testsDone: '',
    notes: [],
    media: [],
    history: [],
  },
  {
    id: 'OS-2026-1007',
    gestfixId: 'GF-88407',
    unitId: 'unit_bh_1',
    clientName: 'Lucas Ferreira',
    clientPhone: '31984445566',
    category: 'Videogame',
    model: 'Xbox Series S',
    serial: 'XBS-112299',
    defect: 'Superaquecendo e desligando sozinho.',
    receivedAt: nowIso(-30),
    dueDate: nowIso(18),
    lastMovedAt: nowIso(-4),
    status: 'pronto_motoboy',
    techStatus: 'Limpeza e troca de pasta térmica concluídas',
    assigneeId: 'u_ura_igor',
    location: 'Prateleira Pronto para Retirada',
    nextAction: 'Solicitar motoboy para entrega',
    budget: 350.00,
    internalCost: 95.00,
    supplier: 'Interno',
    warrantyDays: 90,
    isWarrantyReturn: false,
    diagnosis: 'Dissipador obstruído por poeira e pasta térmica ressecada.',
    procedures: 'Limpeza interna completa e aplicação de pasta térmica de prata.',
    partsNeeded: 'Nenhuma',
    testsDone: 'Teste de estresse por 45min sem desligar.',
    notes: [],
    media: [],
    history: [],
  },
  {
    id: 'OS-2026-1008',
    gestfixId: 'GF-88408',
    unitId: 'unit_bh_1',
    clientName: 'Mariana Souza',
    clientPhone: '31993334477',
    category: 'Smartphone',
    model: 'iPhone 13 128GB',
    serial: 'G9L221100',
    defect: 'Retorno em garantia - microfone baixo durante ligações.',
    receivedAt: nowIso(-20),
    dueDate: nowIso(12),
    lastMovedAt: nowIso(-5),
    status: 'buscando_peca',
    techStatus: 'Garantia - buscando flex de carga',
    assigneeId: 'u_ura_ninja',
    location: 'URA Ninja (Externo)',
    nextAction: 'Confirmar disponibilidade do flex original',
    budget: 0.00,
    internalCost: 110.00,
    supplier: 'ImportTech SP',
    warrantyDays: 90,
    isWarrantyReturn: true,
    diagnosis: 'Microfone inferior com atenuação de sinal.',
    procedures: 'Em análise pela garantia.',
    partsNeeded: 'Flex de carga + microfone iPhone 13',
    testsDone: '',
    notes: [],
    media: [],
    history: [],
  },
  {
    id: 'OS-2026-1009',
    gestfixId: 'GF-88409',
    unitId: 'unit_bh_1',
    clientName: 'Pedro Henrique',
    clientPhone: '31986667788',
    category: 'Notebook',
    model: 'Lenovo IdeaPad 3',
    serial: 'LN-332211',
    defect: 'Dobradiça quebrada.',
    receivedAt: nowIso(-50),
    dueDate: nowIso(24),
    lastMovedAt: nowIso(-8),
    status: 'comprar_peca',
    techStatus: 'Orçamento aprovado, comprar tampa traseira',
    assigneeId: 'u_nicolas',
    location: 'Armário de Peças / Espera',
    nextAction: 'Efetuar compra da carcaça no fornecedor',
    budget: 590.00,
    internalCost: 230.00,
    supplier: 'Carcaças Brasil',
    warrantyDays: 90,
    isWarrantyReturn: false,
    diagnosis: 'Fixação da dobradiça esquerda rompida.',
    procedures: 'Aguardando peça nova.',
    partsNeeded: 'Tampa traseira + par de dobradiças',
    testsDone: '',
    notes: [],
    media: [],
    history: [],
  },
  {
    id: 'OS-2026-1010',
    gestfixId: 'GF-88410',
    unitId: 'unit_bh_1',
    clientName: 'Renata Lima',
    clientPhone: '31991119988',
    category: 'Smartphone',
    model: 'iPhone 12 Mini',
    serial: 'F4K889900',
    defect: 'Troca de vidro traseiro.',
    receivedAt: nowIso(-168),
    dueDate: nowIso(-72),
    lastMovedAt: nowIso(-72),
    status: 'finalizadas',
    techStatus: 'Entregue ao cliente',
    assigneeId: 'u_gabriel',
    location: 'Entregue ao Cliente / Motoboy',
    nextAction: 'Nenhuma',
    budget: 420.00,
    internalCost: 110.00,
    supplier: 'Interno',
    warrantyDays: 90,
    isWarrantyReturn: false,
    diagnosis: 'Vidro traseiro trincado.',
    procedures: 'Remoção a laser e aplicação de novo vidro traseiro.',
    partsNeeded: 'Vidro traseiro iPhone 12 Mini',
    testsDone: 'Carregamento MagSafe e câmeras OK.',
    notes: [],
    media: [],
    history: [],
  },
  {
    id: 'OS-2026-1011',
    gestfixId: 'GF-88411',
    unitId: 'unit_bh_1',
    clientName: 'Thiago Rocha',
    clientPhone: '31989990011',
    category: 'Smartphone',
    model: 'Motorola Edge 30',
    serial: 'MOT-776655',
    defect: 'Sem som no auricular.',
    receivedAt: nowIso(-60),
    dueDate: nowIso(10),
    lastMovedAt: nowIso(-3),
    status: 'aguardando_pagamento',
    techStatus: 'Pronto, aguardando confirmação PIX',
    assigneeId: 'u_nicolas',
    location: 'Prateleira Pronto para Retirada',
    nextAction: 'Confirmar pagamento e liberar retirada',
    budget: 280.00,
    internalCost: 70.00,
    supplier: 'Interno',
    warrantyDays: 90,
    isWarrantyReturn: false,
    diagnosis: 'Alto-falante auricular queimado.',
    procedures: 'Substituição concluída.',
    partsNeeded: 'Auricular Edge 30',
    testsDone: 'Áudio em ligação cristalino.',
    notes: [],
    media: [],
    history: [],
  },
  {
    id: 'OS-2026-1012',
    gestfixId: 'GF-88412',
    unitId: 'unit_bh_1',
    clientName: 'Beatriz Nunes',
    clientPhone: '31994443322',
    category: 'Notebook',
    model: 'Acer Aspire 5',
    serial: 'ACR-102030',
    defect: 'Lentidão extrema e travamentos.',
    receivedAt: nowIso(-40),
    dueDate: nowIso(30),
    lastMovedAt: nowIso(-5),
    status: 'fechamentos',
    techStatus: 'Orçamento de SSD enviado',
    assigneeId: 'u_nicolas',
    location: 'Bancada 03 - Notebooks',
    nextAction: 'Aguardar fechamento do orçamento pela cliente',
    budget: 450.00,
    internalCost: 190.00,
    supplier: 'TechParts',
    warrantyDays: 90,
    isWarrantyReturn: false,
    diagnosis: 'HD mecânico com setores defeituosos.',
    procedures: 'Orçado upgrade para SSD NVMe 512GB + backup.',
    partsNeeded: 'SSD NVMe 512GB',
    testsDone: '',
    notes: [],
    media: [],
    history: [],
  },
  {
    id: 'OS-2026-1013',
    gestfixId: 'GF-88413',
    unitId: 'unit_bh_1',
    clientName: 'Gustavo Vieira',
    clientPhone: '31982221100',
    category: 'Smartphone',
    model: 'Redmi Note 11',
    serial: 'RN11-009988',
    defect: 'Molhou na piscina, não liga.',
    receivedAt: nowIso(-200),
    dueDate: nowIso(-100),
    lastMovedAt: nowIso(-50),
    status: 'aguardando_sem_conserto',
    techStatus: 'Oxidação severa no processador',
    assigneeId: 'u_marcos_araujo',
    location: 'Prateleira Pronto para Retirada',
    nextAction: 'Cliente retirar equipamento sem conserto',
    budget: 0,
    internalCost: 0,
    supplier: '-',
    warrantyDays: 0,
    isWarrantyReturn: false,
    diagnosis: 'Curto irreversível no setor do CPU/PMIC.',
    procedures: 'Desoxidação realizada sem sucesso.',
    partsNeeded: '',
    testsDone: '',
    notes: [],
    media: [],
    history: [],
  },
  {
    id: 'OS-2026-1014',
    gestfixId: 'GF-88414',
    unitId: 'unit_bh_1',
    clientName: 'Patrícia Gomes',
    clientPhone: '31998887766',
    category: 'Videogame',
    model: 'Nintendo Switch Lite',
    serial: 'NSW-445566',
    defect: 'Drift no analógico esquerdo.',
    receivedAt: nowIso(-300),
    dueDate: nowIso(-200),
    lastMovedAt: nowIso(-190),
    status: 'sem_reparo',
    techStatus: 'Cliente não quis prosseguir',
    assigneeId: 'u_lucca',
    location: 'Entregue ao Cliente / Motoboy',
    nextAction: 'Arquivado',
    budget: 0,
    internalCost: 0,
    supplier: '-',
    warrantyDays: 0,
    isWarrantyReturn: false,
    diagnosis: 'Desgaste do módulo analógico.',
    procedures: '',
    partsNeeded: '',
    testsDone: '',
    notes: [],
    media: [],
    history: [],
  },
  {
    id: 'OS-2026-1015',
    gestfixId: 'GF-88415',
    unitId: 'unit_bh_1',
    clientName: 'Ricardo Dias',
    clientPhone: '31987776655',
    category: 'Smartphone',
    model: 'iPhone 11 64GB',
    serial: 'F11-223344',
    defect: 'Cancelado pelo cliente antes do diagnóstico.',
    receivedAt: nowIso(-240),
    dueDate: nowIso(-180),
    lastMovedAt: nowIso(-170),
    status: 'canceladas',
    techStatus: 'Cancelada',
    assigneeId: 'u_nicolas',
    location: 'Entregue ao Cliente / Motoboy',
    nextAction: 'Nenhuma',
    budget: 0,
    internalCost: 0,
    supplier: '-',
    warrantyDays: 0,
    isWarrantyReturn: false,
    diagnosis: 'Cancelado a pedido do cliente.',
    procedures: '',
    partsNeeded: '',
    testsDone: '',
    notes: [],
    media: [],
    history: [],
  },
];

const INITIAL_SYNC_LOGS = [
  { id: 'sl1', date: nowIso(-1), status: 'success', message: 'Sincronização automática concluída. 15 OSs verificadas, 0 duplicidades.', imported: 0, updated: 2, errors: 0 },
  { id: 'sl2', date: nowIso(-6), status: 'warning', message: 'Falha temporária de timeout ao consultar anexo da OS GF-88405. Tentativa reexecutada com sucesso.', imported: 1, updated: 1, errors: 1 },
  { id: 'sl3', date: nowIso(-24), status: 'success', message: 'Importação inicial de ordens de serviço via API GestFix.', imported: 14, updated: 0, errors: 0 },
];

const INITIAL_ACCOUNTING = [
  { id: 'acc_1', date: nowIso(-48), description: 'Faturamento OSs Concluídas (PIX / Cartão)', category: 'Receita Serviços', type: 'receita', amount: 14850.00, status: 'Pago', docRef: 'NF-e 2026-441' },
  { id: 'acc_2', date: nowIso(-24), description: 'Compra Lote Telas OLED & Baterias (ImportTech SP)', category: 'Fornecedores / Peças', type: 'despesa', amount: 4230.00, status: 'Pago', docRef: 'NF-e 88321' },
  { id: 'acc_3', date: nowIso(24), description: 'Guia DAS — Simples Nacional (Competência Dez)', category: 'Impostos / Simples', type: 'imposto', amount: 1840.50, status: 'Pendente', docRef: 'DAS-12/2026' },
  { id: 'acc_4', date: nowIso(-12), description: 'Repasse URA Ademar & URA Luiz (Serviços Externos)', category: 'Prestadores URAs', type: 'despesa', amount: 1620.00, status: 'Vencido', docRef: 'REC-0098' },
  { id: 'acc_5', date: nowIso(72), description: 'Faturamento Corporativo Contrato Manutenção', category: 'Contas a Receber', type: 'receita', amount: 3900.00, status: 'Pendente', docRef: 'FAT-2026-19' },
  { id: 'acc_6', date: nowIso(-72), description: 'Aluguel Unidade Senhor Smart BH + Condomínio', category: 'Despesa Fixa', type: 'despesa', amount: 3200.00, status: 'Pago', docRef: 'BOL-ALUG-12' },
];

const INITIAL_EMAIL_URGENCIES = [
  {
    id: 'em_1',
    priority: 'Crítica',
    sender: 'contabilidade@simplesbh.com.br',
    subject: 'Vencimento Guia DAS Simples Nacional - Octa Empreendimentos LTDA',
    date: nowIso(-2),
    summary: 'Guia DAS no valor de R$ 1.840,50 vence em 24 horas. Evitar multa e juros.',
    action: 'Agendar pagamento no banco e anexar comprovante na aba Contabilidade.',
    resolved: false,
  },
  {
    id: 'em_2',
    priority: 'Alta',
    sender: 'financeiro@importtechsp.com.br',
    subject: 'Boleto em aberto — Pedido #459 (CI de Charge / Displays)',
    date: nowIso(-5),
    summary: 'Fornecedor notificou que o despacho do próximo lote depende da baixa do boleto #459.',
    action: 'Confirmar quitação e responder com comprovante para liberar envio.',
    resolved: false,
  },
  {
    id: 'em_3',
    priority: 'Média',
    sender: 'juridico@shoppingbh.example.com',
    subject: 'Reajuste anual de contrato de locação — Unidade BH',
    date: nowIso(-18),
    summary: 'Notificação formal informando índice IGPM aplicável a partir do próximo ciclo.',
    action: 'Encaminhar para revisão do Marcos (Admin Geral).',
    resolved: false,
  },
];

const INITIAL_GPT_ORDERS = [
  {
    id: 'gpt_1',
    createdAt: nowIso(-3),
    author: 'Marcos',
    priority: 'Alta',
    command: 'Resumir e-mails de fornecedores desta semana e listar boletos pendentes.',
    status: 'Concluído',
    response: 'Foram identificados 2 e-mails de fornecedores: (1) ImportTech SP aguardando baixa do boleto #459 para liberar displays; (2) EletroParts BH confirmando atraso de 1 dia no CI BQ24780S.',
  },
  {
    id: 'gpt_2',
    createdAt: nowIso(-1),
    author: 'Marcos',
    priority: 'Crítica',
    command: 'Priorizar cobranças da semana e alertar vencimento do DAS.',
    status: 'Concluído',
    response: 'Prioridade #1: Guia DAS Simples Nacional (R$ 1.840,50). Prioridade #2: Repasse URA Ademar & Luiz vencido (R$ 1.620,00). Recomenda-se quitar ambos ainda hoje.',
  },
];

const INITIAL_RECEIVABLES = [
  { id: 'rec_1', osId: 'OS-2026-1001', clientName: 'Ana Paula Silva', amount: 1450.00, method: 'PIX', location: 'Unidade Senhor Smart BH (Balcão)', dueDate: nowIso(24), status: 'Pendente' },
  { id: 'rec_2', osId: 'OS-2026-1004', clientName: 'Juliana Costa', amount: 490.00, method: 'Cartão de Crédito (1x)', location: 'Unidade Senhor Smart BH (Balcão)', dueDate: nowIso(0), status: 'Recebido' },
  { id: 'rec_3', osId: 'OS-2026-1007', clientName: 'Lucas Ferreira', amount: 350.00, method: 'PIX', location: 'Motoboy / Entrega', dueDate: nowIso(18), status: 'Pendente' },
  { id: 'rec_4', osId: 'OS-2026-1011', clientName: 'Thiago Rocha', amount: 280.00, method: 'PIX', location: 'Link de Pagamento', dueDate: nowIso(10), status: 'Pendente' },
  { id: 'rec_5', osId: 'OS-2026-1012', clientName: 'Beatriz Nunes', amount: 450.00, method: 'Cartão de Crédito (3x)', location: 'Unidade Senhor Smart BH (Balcão)', dueDate: nowIso(30), status: 'Pendente' },
];

const INITIAL_PAYABLES = [
  { id: 'pay_1', description: 'Guia DAS — Simples Nacional', supplier: 'Receita Federal', amount: 1840.50, method: 'Boleto / PIX', dueDate: nowIso(24), status: 'Pendente' },
  { id: 'pay_2', description: 'Repasse URA Ademar & Luiz', supplier: 'Prestadores Externos', amount: 1620.00, method: 'PIX', dueDate: nowIso(-12), status: 'Vencido' },
  { id: 'pay_3', description: 'Lote Displays OLED (Pedido #459)', supplier: 'ImportTech SP', amount: 980.00, method: 'Boleto', dueDate: nowIso(48), status: 'Pendente' },
  { id: 'pay_4', description: 'Internet & Energia Unidade BH', supplier: 'CEMIG / Vivo', amount: 420.00, method: 'Débito Automático', dueDate: nowIso(72), status: 'Pendente' },
];

const simulateGptLeadAnalysis = (lead) => {
  const wonReasons = [
    'Aprovou pelo desconto de 10% no Pix e garantia de 2 anos.',
    'Optou pelo reparo imediato após confirmar 12x sem juros no cartão.',
    'Cliente indicado por amigo; fechou imediatamente sem objeções.',
  ];
  const lostReasons = [
    'Achou o preço alto / comparou com concorrente sem garantia.',
    'Foi consultar marido/pai/chefe antes de confirmar o reparo.',
    'Sem limite no cartão / preferiu esperar virar a fatura.',
  ];
  const pendingReasons = [
    'Em atendimento: avaliando condição de 10% no Pix vs. 12x sem juros.',
    'Aguardando confirmação do cliente após envio do orçamento.',
  ];

  if (lead.outcome === 'won') {
    return {
      gptReason: wonReasons[Math.floor(Math.random() * wonReasons.length)],
      gptFollowUp: 'Confirmar entrada do equipamento e abrir OS no GestFix.',
    };
  }
  if (lead.outcome === 'lost') {
    return {
      gptReason: lostReasons[Math.floor(Math.random() * lostReasons.length)],
      gptFollowUp: 'Follow-up em 48h reforçando garantia de 2 anos e condição 12x sem juros.',
    };
  }
  return {
    gptReason: pendingReasons[Math.floor(Math.random() * pendingReasons.length)],
    gptFollowUp: 'Follow-up em 24h perguntando se restou alguma dúvida sobre o orçamento.',
  };
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Persisted State
  const loadState = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Erro ao carregar localStorage:', e);
    }
    return null;
  };

  const initial = useMemo(() => loadState(), []);

  // Fixed Navy Brand Theme (always dark navy #0A2E5C)
  const darkMode = true;
  const [users, setUsers] = useState(initial?.users ?? INITIAL_USERS);
  const [units, setUnits] = useState(initial?.units ?? INITIAL_UNITS);
  const [orders, setOrders] = useState(initial?.orders ?? INITIAL_ORDERS);
  const [syncLogs, setSyncLogs] = useState(initial?.syncLogs ?? INITIAL_SYNC_LOGS);
  const [accounting, setAccounting] = useState(initial?.accounting ?? INITIAL_ACCOUNTING);
  const [emailUrgencies, setEmailUrgencies] = useState(initial?.emailUrgencies ?? INITIAL_EMAIL_URGENCIES);
  const [gptOrders, setGptOrders] = useState(initial?.gptOrders ?? INITIAL_GPT_ORDERS);
  const [initialCash, setInitialCash] = useState(initial?.initialCash ?? 2500.00);
  const [receivables, setReceivables] = useState(initial?.receivables ?? INITIAL_RECEIVABLES);
  const [payables, setPayables] = useState(initial?.payables ?? INITIAL_PAYABLES);
  const [currentUserId, setCurrentUserId] = useState(initial?.currentUserId ?? 'u_marcos');

  // Navigation & UI state
  const [activeTab, setActiveTab] = useState('dashboard'); // dashboard | kanban | gestfix | alerts | admin | accounting | email_gpt | client_portal
  const [selectedLeadId, setSelectedLeadId] = useState(null);
  const [showNewLeadModal, setShowNewLeadModal] = useState(false);
  const [showUserSwitcher, setShowUserSwitcher] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isGptSyncing, setIsGptSyncing] = useState(false);
  const [toast, setToast] = useState(null);
  const [lastGptSync, setLastGptSync] = useState(initial?.lastGptSync ?? nowIso(-1));
  const [gestfixConfig, setGestfixConfig] = useState({
    apiUrl: 'https://api.gestfix.com.br/v2',
    autoSync: true,
    intervalMinutes: 15,
    status: 'connected',
    lastSync: nowIso(-1),
  });

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTech, setFilterTech] = useState('all');
  const [filterUnit, setFilterUnit] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  // Save to localStorage whenever core data changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        darkMode,
        users,
        units,
        orders,
        syncLogs,
        accounting,
        emailUrgencies,
        gptOrders,
        initialCash,
        receivables,
        payables,
        currentUserId,
      }));
    } catch (e) {
      console.error('Erro ao salvar localStorage:', e);
    }
  }, [darkMode, users, units, orders, syncLogs, accounting, emailUrgencies, gptOrders, initialCash, receivables, payables, currentUserId]);
  };

  const currentUser = useMemo(
    () => users.find(u => u.id === currentUserId) || users[0],
    [users, currentUserId]
  );

  // If switching to client, force client_portal view
  useEffect(() => {
    if (currentUser?.role === 'client') {
      setActiveTab('client_portal');
    } else if (activeTab === 'client_portal') {
      setActiveTab('dashboard');
    }
  }, [currentUser?.role]);

  // ============================================================================
  // RBAC PERMISSIONS
  // ============================================================================
  const canSeeAllOrders = ['admin', 'manager', 'commercial'].includes(currentUser.role);
  const canManageUsers = currentUser.role === 'admin';
  const canTransferAny = ['admin', 'manager'].includes(currentUser.role);
  const canSeeInternalCommercial = ['admin', 'manager', 'commercial'].includes(currentUser.role);
  const canSeeExecutiveTabs = ['admin', 'manager'].includes(currentUser.role);

  const visibleOrders = useMemo(() => {
    let list = orders;
    if (currentUser.role === 'client') {
      list = orders.filter(o => o.clientName === (currentUser.linkedClientName || 'Ana Paula Silva'));
    } else if (currentUser.role === 'ura' || currentUser.role === 'tech') {
      list = orders.filter(o => o.assigneeId === currentUser.id);
    }
    return list;
  }, [orders, currentUser]);

  const filteredOrders = useMemo(() => {
    return visibleOrders.filter(o => {
      if (filterUnit !== 'all' && o.unitId !== filterUnit) return false;
      if (filterTech !== 'all' && o.assigneeId !== filterTech) return false;
      if (filterCategory !== 'all' && o.category !== filterCategory) return false;
      if (filterStatus !== 'all' && o.status !== filterStatus) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const match =
          o.id.toLowerCase().includes(q) ||
          o.clientName.toLowerCase().includes(q) ||
          o.model.toLowerCase().includes(q) ||
          (o.gestfixId && o.gestfixId.toLowerCase().includes(q));
        if (!match) return false;
      }
      return true;
    });
  }, [visibleOrders, filterUnit, filterTech, filterCategory, filterStatus, searchQuery]);

  // ============================================================================
  // LEAD CONVERSION METRICS (Real-time)
  // ============================================================================
  const leadMetrics = useMemo(() => {
    const total = leads.length;
    const won = leads.filter(l => l.outcome === 'won').length;
    const lost = leads.filter(l => l.outcome === 'lost').length;
    const pending = leads.filter(l => l.outcome === 'pending').length;
    const conversionRate = total > 0 ? ((won / total) * 100).toFixed(1) : '0.0';
    const revenue = leads.filter(l => l.outcome === 'won').reduce((sum, l) => sum + Number(l.estimatedValue || 0), 0);
    const lostReasons = leads.filter(l => l.outcome === 'lost').map(l => l.gptReason).filter(Boolean);
    return { total, won, lost, pending, conversionRate, revenue, lostReasons };
  }, [leads]);

  // ============================================================================
  // ALERTS GENERATION (Dynamic)
  // ============================================================================
  const alerts = useMemo(() => {
    const list = [];
    visibleOrders.forEach(o => {
      if (o.status === 'cliente_novo') {
        list.push({ id: `al_new_${o.id}`, type: 'new_os', severity: 'info', osId: o.id, title: 'Nova OS aguardando triagem', desc: `${o.id} — ${o.model} (${o.clientName})`, date: o.receivedAt });
      }
      if (isOverdue(o)) {
        list.push({ id: `al_ov_${o.id}`, type: 'overdue', severity: 'danger', osId: o.id, title: 'Prazo vencido!', desc: `${o.id} — ${o.model} venceu em ${fmtDate(o.dueDate)}`, date: o.dueDate });
      }
      if (o.status === 'aguardando_peca' || o.status === 'comprar_peca') {
        list.push({ id: `al_pt_${o.id}`, type: 'parts', severity: 'warning', osId: o.id, title: 'Peça pendente', desc: `${o.id} — ${o.partsNeeded || 'Verificar peça necessária'}`, date: o.lastMovedAt });
      }
      if (o.status === 'aguardando_retirar' || o.status === 'pronto_motoboy') {
        list.push({ id: `al_pk_${o.id}`, type: 'pickup', severity: 'success', osId: o.id, title: 'Retirada pendente', desc: `${o.id} — ${o.clientName} (${o.status === 'pronto_motoboy' ? 'Motoboy' : 'Balcão'})`, date: o.lastMovedAt });
      }
      if (o.isWarrantyReturn) {
        list.push({ id: `al_wr_${o.id}`, type: 'warranty', severity: 'danger', osId: o.id, title: 'Retorno em garantia', desc: `${o.id} — ${o.model} (${o.clientName})`, date: o.receivedAt });
      }
    });
    return list;
  }, [visibleOrders]);

  // ============================================================================
  // ACTIONS
  // ============================================================================
  const updateOrderStatus = (osId, newStatus) => {
    setOrders(prev => prev.map(o => {
      if (o.id !== osId) return o;
      if (o.status === newStatus) return o;
      const colFrom = KANBAN_COLUMNS.find(c => c.id === o.status)?.title || o.status;
      const colTo = KANBAN_COLUMNS.find(c => c.id === newStatus)?.title || newStatus;
      return {
        ...o,
        status: newStatus,
        lastMovedAt: nowIso(),
        history: [
          {
            id: `h_${Date.now()}`,
            date: nowIso(),
            actor: currentUser.name,
            from: o.location,
            to: o.location,
            statusFrom: colFrom,
            statusTo: colTo,
            note: `Status alterado de "${colFrom}" para "${colTo}".`,
          },
          ...o.history,
        ],
      };
    }));
    showToast(`OS ${osId} movida com sucesso.`);
  };

  const transferOrder = (osId, newAssigneeId, newLocation, noteText) => {
    const newUser = users.find(u => u.id === newAssigneeId);
    setOrders(prev => prev.map(o => {
      if (o.id !== osId) return o;
      return {
        ...o,
        assigneeId: newAssigneeId,
        location: newLocation,
        lastMovedAt: nowIso(),
        history: [
          {
            id: `h_${Date.now()}`,
            date: nowIso(),
            actor: currentUser.name,
            from: o.location,
            to: newLocation,
            statusFrom: o.status,
            statusTo: o.status,
            note: `Transferido para ${newUser?.name || newAssigneeId}. ${noteText || ''}`.trim(),
          },
          ...o.history,
        ],
      };
    }));
    showToast(`Responsável e localização atualizados para ${osId}.`);
  };

  const updateOrderFields = (osId, updates) => {
    setOrders(prev => prev.map(o => o.id === osId ? { ...o, ...updates, lastMovedAt: nowIso() } : o));
    showToast('Alterações salvas com sucesso.');
  };

  const addOrderNote = (osId, text, visibility = 'internal') => {
    if (!text.trim()) return;
    setOrders(prev => prev.map(o => {
      if (o.id !== osId) return o;
      return {
        ...o,
        notes: [
          { id: `n_${Date.now()}`, author: currentUser.name, date: nowIso(), text, visibility },
          ...o.notes,
        ],
      };
    }));
    showToast(`Anotação ${visibility === 'public' ? 'pública' : 'interna'} adicionada.`);
  };

  const toggleNoteVisibility = (osId, noteId) => {
    setOrders(prev => prev.map(o => {
      if (o.id !== osId) return o;
      return {
        ...o,
        notes: o.notes.map(n => n.id === noteId ? { ...n, visibility: n.visibility === 'public' ? 'internal' : 'public' } : n),
      };
    }));
    showToast('Visibilidade da anotação atualizada.');
  };

  const addOrderMedia = (osId, title, url, visibility = 'internal', type = 'image') => {
    setOrders(prev => prev.map(o => {
      if (o.id !== osId) return o;
      return {
        ...o,
        media: [
          { id: `m_${Date.now()}`, author: currentUser.name, date: nowIso(), type, title, url, visibility },
          ...o.media,
        ],
      };
    }));
    showToast(`Mídia adicionada como ${visibility === 'public' ? 'PÚBLICA' : 'INTERNA'}.`);
  };

  const toggleMediaVisibility = (osId, mediaId) => {
    setOrders(prev => prev.map(o => {
      if (o.id !== osId) return o;
      return {
        ...o,
        media: o.media.map(m => m.id === mediaId ? { ...m, visibility: m.visibility === 'public' ? 'internal' : 'public' } : m),
      };
    }));
    showToast('Visibilidade da mídia atualizada.');
  };

  // Lead Actions
  const handleAddLead = (leadData) => {
    const camp = campaigns.find(c => c.id === leadData.campaignId);
    const newLead = {
      id: `LD-${101 + leads.length}`,
      ...leadData,
      campaignName: camp ? camp.name : 'Orgânico / WhatsApp / Indicação',
      updatedAt: nowIso(),
      aiAnalyzed: false,
    };
    setLeads(prev => [newLead, ...prev]);
    setShowNewLeadModal(false);
    showToast(`Lead ${newLead.id} adicionado à coluna "Leads do dia".`);
  };

  const handleUpdateLead = (leadId, updates) => {
    setLeads(prev => prev.map(l => {
      if (l.id !== leadId) return l;
      const camp = updates.campaignId ? campaigns.find(c => c.id === updates.campaignId) : null;
      return {
        ...l,
        ...updates,
        campaignName: camp ? camp.name : l.campaignName,
        updatedAt: nowIso(),
      };
    }));
    showToast('Lead atualizado com sucesso.');
  };

  const handleAnalyzeLeadWithGpt = (leadId) => {
    const target = leads.find(l => l.id === leadId);
    if (!target) return;
    const analysis = simulateGptLeadAnalysis(target);
    handleUpdateLead(leadId, {
      gptReason: analysis.gptReason,
      gptFollowUp: analysis.gptFollowUp,
      aiAnalyzed: true,
    });
    showToast(`GPT analisou a conversa do lead ${leadId}!`);
  };

  const handleSyncGptCampaigns = () => {
    setIsGptSyncing(true);
    setTimeout(() => {
      setLastGptSync(nowIso());
      setCampaigns(prev => prev.map(c => {
        const cLeads = leads.filter(l => l.campaignId === c.id);
        const cWon = cLeads.filter(l => l.outcome === 'won').length;
        const cLost = cLeads.filter(l => l.outcome === 'lost').length;
        const conv = cLeads.length > 0 ? Math.round((cWon / cLeads.length) * 100) : 0;
        let advice = c.advice;
        if (c.spend === 0) {
          advice = `Conversão orgânica atual em ${conv}%. Continue pedindo avaliações no Google e oferecendo bônus de indicação.`;
        } else if (conv >= 50) {
          advice = `Performance excelente (${conv}% conv.). GPT recomenda aumentar o orçamento diário em +20% e manter oferta de 10% no Pix.`;
        } else if (cLost > cWon) {
          advice = `Atenção: ${cLost} perda(s) contra ${cWon} fechamento(s). GPT recomenda ajustar o script de contorno de objeção (12x sem juros + garantia de 2 anos).`;
        } else {
          advice = `Campanha estável (${conv}% conv.). Otimizar palavras-chave negativas e reforçar follow-up em 24h.`;
        }
        return { ...c, advice };
      }));
      setIsGptSyncing(false);
      showToast('Conciliação das campanhas atualizada pelo GPT!');
    }, 1000);
  };

  // Simulated GestFix Sync
  const handleGestFixSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      const nextNum = 1001 + orders.length;
      const newGestfixId = `GF-${88401 + orders.length}`;
      const exists = orders.some(o => o.gestfixId === newGestfixId);
      if (!exists) {
        const newOrder = {
          id: `OS-2026-${nextNum}`,
          gestfixId: newGestfixId,
          unitId: 'unit_bh_1',
          clientName: 'Marcelo Andrade',
          clientPhone: '31990001122',
          category: 'Smartphone',
          model: 'iPhone 15 128GB',
          serial: `GF-SYNC-${nextNum}`,
          defect: 'Não liga após atualização de sistema.',
          receivedAt: nowIso(),
          dueDate: nowIso(48),
          lastMovedAt: nowIso(),
          status: 'cliente_novo',
          techStatus: 'Importada do GestFix',
          assigneeId: 'u_lucca',
          location: 'Recepção / Balcão',
          nextAction: 'Realizar triagem inicial',
          budget: 0,
          internalCost: 0,
          supplier: '-',
          warrantyDays: 90,
          isWarrantyReturn: false,
          diagnosis: 'Aguardando diagnóstico técnico.',
          procedures: '',
          partsNeeded: '',
          testsDone: '',
          notes: [],
          media: [],
          history: [
            { id: `h_${Date.now()}`, date: nowIso(), actor: 'GestFix Sync', from: '-', to: 'Recepção / Balcão', statusFrom: '-', statusTo: 'cliente_novo', note: 'OS importada automaticamente via API GestFix.' },
          ],
        };
        setOrders(prev => [newOrder, ...prev]);
        setSyncLogs(prev => [
          { id: `sl_${Date.now()}`, date: nowIso(), status: 'success', message: `Sincronização concluída: 1 nova OS importada (${newOrder.id}). Nenhuma duplicidade encontrada.`, imported: 1, updated: 0, errors: 0 },
          ...prev,
        ]);
        showToast(`GestFix sincronizado! Nova OS ${newOrder.id} importada.`);
      }
      setGestfixConfig(prev => ({ ...prev, lastSync: nowIso() }));
      setIsSyncing(false);
    }, 1200);
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUsers(INITIAL_USERS);
    setUnits(INITIAL_UNITS);
    setOrders(INITIAL_ORDERS);
    setLeads(INITIAL_LEADS);
    setCampaigns(INITIAL_CAMPAIGNS);
    setSyncLogs(INITIAL_SYNC_LOGS);
    setCurrentUserId('u_marcos');
    showToast('Base de dados restaurada para o padrão inicial.', 'info');
  };

  const selectedOrder = useMemo(
    () => orders.find(o => o.id === selectedOrderId) || null,
    [orders, selectedOrderId]
  );

  const selectedLead = useMemo(
    () => leads.find(l => l.id === selectedLeadId) || null,
    [leads, selectedLeadId]
  );

  // ============================================================================
  // FIXED NAVY BRAND THEME CLASSES (#0A2E5C, #061E3D, #0D386E, #F27D16, #FFFFFF)
  // ============================================================================
  const bgMain = 'bg-[#0A2E5C] text-white';
  const cardBg = 'bg-[#0D386E] border-[#0077C8]/40 text-white';
  const panelBg = 'bg-[#061E3D] border-[#0077C8]/30 text-white';
  const inputBg = 'bg-[#061E3D] border-[#0077C8]/50 text-white placeholder-slate-400 focus:border-[#F27D16] focus:outline-none';

  const navItems = useMemo(() => {
    if (currentUser.role === 'client') {
      return [{ id: 'client_portal', label: 'Meus Equipamentos', icon: Smartphone }];
    }
    const items = [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'kanban', label: 'Kanban (15)', icon: Kanban },
      { id: 'alerts', label: 'Alertas', icon: Bell, badge: alerts.length },
    ];
    if (canSeeExecutiveTabs) {
      items.push({ id: 'accounting', label: 'Contabilidade', icon: Receipt });
      items.push({ id: 'cashflow', label: 'Contas a Pagar / Receber', icon: Wallet });
      items.push({
        id: 'email_gpt',
        label: 'Central E-mail & GPT',
        icon: Mail,
        badge: emailUrgencies.filter(e => !e.resolved).length,
      });
    }
    if (canSeeAllOrders) {
      items.push({ id: 'gestfix', label: 'Integração GestFix', icon: RefreshCw });
    }
    if (canManageUsers) {
      items.push({ id: 'admin', label: 'Equipe & Unidades', icon: Users });
    }
    return items;
  }, [currentUser.role, alerts.length, emailUrgencies, canSeeExecutiveTabs, canSeeAllOrders, canManageUsers]);
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-[100] flex items-center gap-2 px-4 py-3 rounded-xl shadow-2xl bg-[#061E3D] text-white border border-[#F27D16]">
          <CheckCircle2 className="w-5 h-5 text-[#F27D16]" />
          <span className="text-sm font-semibold">{toast.message}</span>
        </div>
      )}

      {/* TOP HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#0077C8]/40 bg-[#061E3D] shadow-lg">
        <div className="max-w-[1600px] mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <OctaLogo size={38} darkMode={true} />
            <div className="hidden lg:flex items-center gap-1 ml-4">
              {navItems.map(item => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`relative flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-bold transition-all ${
                      active
                        ? 'bg-[#F27D16] text-white shadow-md'
                        : 'text-slate-200 hover:bg-[#0D386E] hover:text-[#F27D16]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                    {item.badge > 0 && (
                      <span className={`ml-1 px-1.5 py-0.5 text-[10px] font-bold rounded-full ${active ? 'bg-[#061E3D] text-[#F27D16]' : 'bg-[#F27D16] text-white'}`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Quick Profile Switcher (RBAC Tester) */}
            <div className="relative">
              <button
                onClick={() => setShowUserSwitcher(!showUserSwitcher)}
                className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl border border-[#F27D16]/40 bg-[#0D386E] hover:bg-[#114585] transition-all text-white"
              >
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold ${currentUser.avatarColor}`}>
                  {currentUser.name.charAt(0)}
                </div>
                <div className="hidden sm:flex flex-col text-left leading-tight">
                  <span className="text-xs font-bold text-white">{currentUser.name}</span>
                  <span className="text-[10px] text-[#F27D16] font-semibold">{currentUser.roleLabel}</span>
                </div>
                <ChevronDown className="w-4 h-4 text-[#F27D16]" />
              </button>

              {showUserSwitcher && (
                <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-[#F27D16]/40 bg-[#061E3D] shadow-2xl overflow-hidden z-50">
                  <div className="px-4 py-2.5 bg-[#F27D16] text-white flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider">Trocar Perfil (RBAC)</span>
                    <button onClick={() => setShowUserSwitcher(false)}><X className="w-4 h-4" /></button>
                  </div>
                  <div className="max-h-96 overflow-y-auto p-2 space-y-1">
                    {users.filter(u => u.active).map(u => (
                      <button
                        key={u.id}
                        onClick={() => {
                          setCurrentUserId(u.id);
                          setShowUserSwitcher(false);
                          showToast(`Perfil alterado para ${u.name} (${u.roleLabel})`);
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left transition-colors ${
                          u.id === currentUserId
                            ? 'bg-[#0D386E] border border-[#F27D16]/60 text-white'
                            : 'text-slate-200 hover:bg-[#0D386E]/60'
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ${u.avatarColor}`}>
                          {u.name.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-bold truncate">{u.name}</div>
                          <div className="text-[11px] text-[#F27D16] truncate">{u.roleLabel}</div>
                        </div>
                        {u.id === currentUserId && <Check className="w-4 h-4 text-[#F27D16]" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Nav Bar */}
        <div className="lg:hidden flex items-center gap-1 overflow-x-auto px-3 py-2 border-t border-[#0077C8]/30 bg-[#061E3D]">
          {navItems.map(item => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap ${
                  active ? 'bg-[#F27D16] text-white' : 'text-slate-200 bg-[#0D386E]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
                {item.badge > 0 && <span className="px-1.5 rounded-full bg-[#061E3D] text-[#F27D16] text-[10px]">{item.badge}</span>}
              </button>
            );
          })}
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto px-4 py-6">
        {/* Global Filters Bar */}
        {['dashboard', 'kanban'].includes(activeTab) && (
          <div className={`mb-6 p-3.5 rounded-2xl border flex flex-wrap items-center gap-3 ${panelBg}`}>
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#F27D16]" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Buscar por OS, GestFix, cliente ou modelo..."
                className={`w-full pl-9 pr-3 py-2 rounded-xl border text-sm ${inputBg}`}
              />
            </div>

            {canSeeAllOrders && (
              <select
                value={filterTech}
                onChange={e => setFilterTech(e.target.value)}
                className={`px-3 py-2 rounded-xl border text-sm ${inputBg}`}
              >
                <option value="all">Todos os Técnicos / URAs</option>
                {users.filter(u => u.role !== 'client').map(u => (
                  <option key={u.id} value={u.id}>{u.name}</option>
                ))}
              </select>
            )}

            <select
              value={filterCategory}
              onChange={e => setFilterCategory(e.target.value)}
              className={`px-3 py-2 rounded-xl border text-sm ${inputBg}`}
            >
              <option value="all">Todos Equipamentos</option>
              <option value="Smartphone">Smartphones</option>
              <option value="Notebook">Notebooks</option>
              <option value="Videogame">Videogames</option>
            </select>

            <select
              value={filterUnit}
              onChange={e => setFilterUnit(e.target.value)}
              className={`px-3 py-2 rounded-xl border text-sm ${inputBg}`}
            >
              <option value="all">Todas as Unidades</option>
              {units.map(un => (
                <option key={un.id} value={un.id}>{un.name}</option>
              ))}
            </select>

            {(searchQuery || filterTech !== 'all' || filterCategory !== 'all' || filterUnit !== 'all' || filterStatus !== 'all') && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setFilterTech('all');
                  setFilterCategory('all');
                  setFilterUnit('all');
                  setFilterStatus('all');
                }}
                className="text-xs font-bold text-[#F27D16] hover:underline px-2"
              >
                Limpar filtros
              </button>
            )}
          </div>
        )}

        {/* TAB 1: DASHBOARD */}
        {activeTab === 'dashboard' && (
          <DashboardView
            orders={filteredOrders}
            users={users}
            leadMetrics={leadMetrics}
            canSeeLeads={canSeeLeadsAndCampaigns}
            cardBg={cardBg}
            panelBg={panelBg}
            onSelectOrder={setSelectedOrderId}
            onGoKanban={() => setActiveTab('kanban')}
            onGoCampaigns={() => setActiveTab('campaigns')}
          />
        )}

        {/* TAB 2: KANBAN (15 COLUMNS + LEADS DO DIA PARA NICOLAS/ADMIN) */}
        {activeTab === 'kanban' && (
          <KanbanView
            orders={filteredOrders}
            leads={leads}
            leadMetrics={leadMetrics}
            canSeeLeadsColumn={canSeeLeadsAndCampaigns}
            users={users}
            cardBg={cardBg}
            panelBg={panelBg}
            onSelectOrder={setSelectedOrderId}
            onMoveOrder={updateOrderStatus}
            onSelectLead={setSelectedLeadId}
            onOpenNewLead={() => setShowNewLeadModal(true)}
            onAnalyzeLead={handleAnalyzeLeadWithGpt}
          />
        )}

        {/* TAB 3: CAMPANHAS & IA (GPT) */}
        {activeTab === 'campaigns' && canSeeLeadsAndCampaigns && (
          <CampaignsGptView
            campaigns={campaigns}
            leads={leads}
            leadMetrics={leadMetrics}
            isGptSyncing={isGptSyncing}
            lastGptSync={lastGptSync}
            onSyncGpt={handleSyncGptCampaigns}
            cardBg={cardBg}
            panelBg={panelBg}
          />
        )}

        {/* TAB 5: ADMIN (TEAM & UNITS) */}
        {activeTab === 'admin' && canManageUsers && (
          <AdminView
            users={users}
            setUsers={setUsers}
            units={units}
            setUnits={setUnits}
            cardBg={cardBg}
            inputBg={inputBg}
            darkMode={darkMode}
            showToast={showToast}
          />
        )}

        {/* TAB: CONTABILIDADE (RESTRICTED: MARCOS / LUCCA / GUILHERME) */}
        {activeTab === 'accounting' && canSeeExecutiveTabs && (
          <AccountingView
            entries={accounting}
            setEntries={setAccounting}
            cardBg={cardBg}
            inputBg={inputBg}
            darkMode={darkMode}
            showToast={showToast}
          />
        )}

        {/* TAB: CONTAS A PAGAR / RECEBER (RESTRICTED: MARCOS / LUCCA / GUILHERME) */}
        {activeTab === 'cashflow' && canSeeExecutiveTabs && (
          <CashFlowView
            initialCash={initialCash}
            setInitialCash={setInitialCash}
            receivables={receivables}
            setReceivables={setReceivables}
            payables={payables}
            setPayables={setPayables}
            orders={orders}
            cardBg={cardBg}
            inputBg={inputBg}
            showToast={showToast}
          />
        )}

        {/* TAB: CENTRAL E-MAIL & GPT (RESTRICTED: MARCOS / LUCCA / GUILHERME) */}
        {activeTab === 'email_gpt' && canSeeExecutiveTabs && (
          <EmailGptView
            urgencies={emailUrgencies}
            setUrgencies={setEmailUrgencies}
            gptOrders={gptOrders}
            setGptOrders={setGptOrders}
            currentUser={currentUser}
            cardBg={cardBg}
            inputBg={inputBg}
            darkMode={darkMode}
            showToast={showToast}
          />
        )}

        {/* TAB 6: CLIENT PORTAL */}
        {activeTab === 'client_portal' && (
          <ClientPortalView
            orders={visibleOrders}
            clientName={currentUser.linkedClientName || 'Ana Paula Silva'}
            cardBg={cardBg}
            panelBg={panelBg}
          />
        )}
      </main>

      {/* ORDER DETAIL MODAL */}
      {selectedOrder && (
        <OrderDetailModal
          order={selectedOrder}
          users={users}
          currentUser={currentUser}
          canSeeInternalCommercial={canSeeInternalCommercial}
          canTransferAny={canTransferAny}
          cardBg={cardBg}
          panelBg={panelBg}
          inputBg={inputBg}
          onClose={() => setSelectedOrderId(null)}
          onUpdateStatus={updateOrderStatus}
          onTransfer={transferOrder}
          onUpdateFields={updateOrderFields}
          onAddNote={addOrderNote}
          onToggleNoteVisibility={toggleNoteVisibility}
          onAddMedia={addOrderMedia}
          onToggleMediaVisibility={toggleMediaVisibility}
        />
      )}

      {/* LEAD DETAIL MODAL (EDIT + GPT ANALYSIS) */}
      {selectedLead && (
        <LeadDetailModal
          lead={selectedLead}
          campaigns={campaigns}
          cardBg={cardBg}
          panelBg={panelBg}
          inputBg={inputBg}
          onClose={() => setSelectedLeadId(null)}
          onSave={(updates) => {
            handleUpdateLead(selectedLead.id, updates);
            setSelectedLeadId(null);
          }}
          onAnalyzeGpt={() => handleAnalyzeLeadWithGpt(selectedLead.id)}
        />
      )}

      {/* NEW LEAD MODAL */}
      {showNewLeadModal && (
        <NewLeadModal
          campaigns={campaigns}
          cardBg={cardBg}
          inputBg={inputBg}
          onClose={() => setShowNewLeadModal(false)}
          onCreate={handleAddLead}
        />
      )}

      {/* FOOTER */}
      <footer className={`mt-auto border-t py-4 px-4 text-center text-xs opacity-60 ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
        © {new Date().getFullYear()} Grupo Octa — Unidade Senhor Smart BH • Plataforma Operacional Integrada ao GestFix
      </footer>
    </div>
  );
}

// ============================================================================
// VIEW: CONTABILIDADE (RESTRICTED: ADMIN & GESTORES)
// ============================================================================
function AccountingView({ entries, setEntries, cardBg, inputBg, darkMode, showToast }) {
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [desc, setDesc] = useState('');
  const [category, setCategory] = useState('Receita Serviços');
  const [type, setType] = useState('receita');
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState('Pendente');
  const [docRef, setDocRef] = useState('');

  const totals = useMemo(() => {
    const receitas = entries.filter(e => e.type === 'receita').reduce((s, e) => s + Number(e.amount || 0), 0);
    const despesas = entries.filter(e => e.type === 'despesa').reduce((s, e) => s + Number(e.amount || 0), 0);
    const impostos = entries.filter(e => e.type === 'imposto').reduce((s, e) => s + Number(e.amount || 0), 0);
    const saldo = receitas - despesas - impostos;
    return { receitas, despesas, impostos, saldo };
  }, [entries]);

  const filtered = useMemo(() => {
    return entries.filter(e => {
      if (filterStatus !== 'all' && e.status !== filterStatus) return false;
      if (filterType !== 'all' && e.type !== filterType) return false;
      return true;
    });
  }, [entries, filterStatus, filterType]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!desc.trim() || !amount) return;
    const newEntry = {
      id: `acc_${Date.now()}`,
      date: nowIso(),
      description: desc.trim(),
      category,
      type,
      amount: parseFloat(amount),
      status,
      docRef: docRef.trim() || 'MANUAL',
    };
    setEntries(prev => [newEntry, ...prev]);
    setDesc('');
    setAmount('');
    setDocRef('');
    showToast('Lançamento contábil adicionado.');
  };

  const toggleStatus = (id) => {
    const order = ['Pendente', 'Pago', 'Vencido'];
    setEntries(prev => prev.map(item => {
      if (item.id !== id) return item;
      const next = order[(order.indexOf(item.status) + 1) % order.length];
      return { ...item, status: next };
    }));
    showToast('Status financeiro atualizado.');
  };

  const fmtBRL = (val) => val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold flex items-center gap-2 text-white">
            <Receipt className="w-5 h-5 text-[#F27D16]" />
            Contabilidade — Octa Empreendimentos LTDA
          </h2>
          <p className="text-xs text-[#00B4D8]">
            Unidade Senhor Smart BH • Acesso Restrito (Administrador Geral & Gestores)
          </p>
        </div>
        <button
          onClick={() => showToast('Relatório contábil exportado (simulação CSV).', 'info')}
          className="px-3.5 py-2 rounded-xl bg-[#F27D16] hover:bg-orange-600 text-white text-xs font-bold flex items-center gap-2"
        >
          <FileSpreadsheet className="w-4 h-4" />
          Exportar Resumo
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className={`p-4 rounded-2xl border ${cardBg}`}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold opacity-75">Receitas</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-400">{fmtBRL(totals.receitas)}</div>
        </div>
        <div className={`p-4 rounded-2xl border ${cardBg}`}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold opacity-75">Despesas</span>
            <TrendingDown className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-2xl font-extrabold text-rose-400">{fmtBRL(totals.despesas)}</div>
        </div>
        <div className={`p-4 rounded-2xl border ${cardBg}`}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold opacity-75">Impostos / Simples (DAS)</span>
            <Calendar className="w-4 h-4 text-[#F27D16]" />
          </div>
          <div className="text-2xl font-extrabold text-[#F27D16]">{fmtBRL(totals.impostos)}</div>
        </div>
        <div className={`p-4 rounded-2xl border ${cardBg}`}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold opacity-75">Fluxo de Caixa Líquido</span>
            <Wallet className="w-4 h-4 text-[#00B4D8]" />
          </div>
          <div className="text-2xl font-extrabold text-[#00B4D8]">{fmtBRL(totals.saldo)}</div>
        </div>
      </div>

      {/* Add Entry Form */}
      <form onSubmit={handleAdd} className={`p-4 rounded-2xl border grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end ${cardBg}`}>
        <div className="lg:col-span-2">
          <label className="block text-xs font-bold mb-1">Descrição</label>
          <input value={desc} onChange={e => setDesc(e.target.value)} placeholder="Ex: Guia DAS, Fornecedor, NF-e..." className={`w-full px-3 py-2 rounded-xl border text-sm ${inputBg}`} />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Tipo</label>
          <select value={type} onChange={e => setType(e.target.value)} className={`w-full px-3 py-2 rounded-xl border text-sm ${inputBg}`}>
            <option value="receita">Receita</option>
            <option value="despesa">Despesa</option>
            <option value="imposto">Imposto / DAS</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Valor (R$)</label>
          <input type="number" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" className={`w-full px-3 py-2 rounded-xl border text-sm ${inputBg}`} />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Status</label>
          <select value={status} onChange={e => setStatus(e.target.value)} className={`w-full px-3 py-2 rounded-xl border text-sm ${inputBg}`}>
            <option value="Pendente">Pendente</option>
            <option value="Pago">Pago</option>
            <option value="Vencido">Vencido</option>
          </select>
        </div>
        <button type="submit" className="w-full py-2 rounded-xl bg-[#0077C8] hover:bg-[#00B4D8] text-white font-bold text-sm flex items-center justify-center gap-1.5">
          <Plus className="w-4 h-4" /> Lançar
        </button>
      </form>

      {/* Filters & Table */}
      <div className={`rounded-2xl border overflow-hidden ${cardBg}`}>
        <div className="p-4 border-b border-inherit flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-bold text-sm">Lançamentos, Guias DAS/DARF e Notas Fiscais</h3>
          <div className="flex items-center gap-2">
            <select value={filterType} onChange={e => setFilterType(e.target.value)} className={`px-2.5 py-1.5 rounded-lg border text-xs ${inputBg}`}>
              <option value="all">Todos os Tipos</option>
              <option value="receita">Receitas</option>
              <option value="despesa">Despesas</option>
              <option value="imposto">Impostos</option>
            </select>
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className={`px-2.5 py-1.5 rounded-lg border text-xs ${inputBg}`}>
              <option value="all">Todos os Status</option>
              <option value="Pago">Pago</option>
              <option value="Pendente">Pendente</option>
              <option value="Vencido">Vencido</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#0A2E5C]/80 text-white text-xs">
              <tr>
                <th className="px-4 py-3">Data</th>
                <th className="px-4 py-3">Descrição</th>
                <th className="px-4 py-3">Categoria</th>
                <th className="px-4 py-3">Ref. / NF</th>
                <th className="px-4 py-3">Valor</th>
                <th className="px-4 py-3">Status (clique p/ alterar)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-inherit">
              {filtered.map(item => (
                <tr key={item.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3 text-xs whitespace-nowrap">{fmtDate(item.date)}</td>
                  <td className="px-4 py-3 font-semibold">{item.description}</td>
                  <td className="px-4 py-3 text-xs opacity-80">{item.category}</td>
                  <td className="px-4 py-3 text-xs font-mono opacity-80">{item.docRef}</td>
                  <td className={`px-4 py-3 font-bold whitespace-nowrap ${item.type === 'receita' ? 'text-emerald-400' : item.type === 'imposto' ? 'text-[#F27D16]' : 'text-rose-400'}`}>
                    {item.type === 'receita' ? '+' : '-'} {fmtBRL(Number(item.amount))}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => toggleStatus(item.id)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        item.status === 'Pago'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : item.status === 'Vencido'
                          ? 'bg-rose-500/20 text-rose-300'
                          : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      {item.status}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// VIEW: CENTRAL E-MAIL & GPT (RESTRICTED: ADMIN & GESTORES)
// ============================================================================
function EmailGptView({ urgencies, setUrgencies, gptOrders, setGptOrders, currentUser, cardBg, inputBg, showToast }) {
  const [isScanning, setIsScanning] = useState(false);
  const [command, setCommand] = useState('');
  const [priority, setPriority] = useState('Alta');

  const handleScanEmails = () => {
    setIsScanning(true);
    setTimeout(() => {
      const newMail = {
        id: `em_${Date.now()}`,
        priority: 'Crítica',
        sender: 'alerta@sefaz.mg.gov.br',
        subject: 'Prazo de conferência fiscal NF-e de saída — Dezembro',
        date: nowIso(),
        summary: 'GPT detectou aviso automático da SEFAZ solicitando conferência de 2 notas fiscais pendentes de transmissão.',
        action: 'Validar com o contador e transmitir ainda hoje.',
        resolved: false,
      };
      setUrgencies(prev => [newMail, ...prev]);
      setIsScanning(false);
      showToast('GPT leu a caixa de entrada e adicionou 1 nova urgência!');
    }, 1000);
  };

  const handleSendOrder = (e) => {
    e.preventDefault();
    if (!command.trim()) return;
    const newId = `gpt_${Date.now()}`;
    const newOrder = {
      id: newId,
      createdAt: nowIso(),
      author: currentUser.name,
      priority,
      command: command.trim(),
      status: 'Executando',
      response: 'Processando ordem com base nos e-mails e dados operacionais do Grupo Octa...',
    };
    setGptOrders(prev => [newOrder, ...prev]);
    setCommand('');
    showToast('Ordem enviada para o GPT!');

    setTimeout(() => {
      setGptOrders(prev => prev.map(item => {
        if (item.id !== newId) return item;
        return {
          ...item,
          status: 'Concluído',
          response: `Ordem concluída para ${currentUser.name}: analisados os e-mails urgentes ativos (${urgencies.filter(u => !u.resolved).length} pendentes). Recomendo priorizar o vencimento do DAS e confirmar o boleto do fornecedor ImportTech SP.`,
        };
      }));
    }, 1400);
  };

  const toggleResolved = (id) => {
    setUrgencies(prev => prev.map(u => u.id === id ? { ...u, resolved: !u.resolved } : u));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold flex items-center gap-2 text-white">
            <Mail className="w-5 h-5 text-[#F27D16]" />
            Central E-mail & GPT — Ordens Executivas
          </h2>
          <p className="text-xs text-[#00B4D8]">
            Leitura inteligente da caixa de entrada e comandos diretos do Administrador Geral (Marcos) para o GPT
          </p>
        </div>
        <button
          onClick={handleScanEmails}
          disabled={isScanning}
          className="px-4 py-2.5 rounded-xl bg-[#0077C8] hover:bg-[#00B4D8] text-white text-xs font-bold flex items-center gap-2 disabled:opacity-50"
        >
          <Sparkles className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} />
          {isScanning ? 'Lendo E-mails...' : 'Sincronizar / Ler E-mails com GPT'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Email Urgencies */}
        <div className={`p-5 rounded-2xl border space-y-4 ${cardBg}`}>
          <h3 className="font-bold text-base flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#F27D16]" />
            Urgências identificadas no E-mail ({urgencies.filter(u => !u.resolved).length} abertas)
          </h3>

          <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
            {urgencies.map(u => (
              <div
                key={u.id}
                className={`p-4 rounded-xl border transition-opacity ${u.resolved ? 'opacity-50' : ''} ${
                  u.priority === 'Crítica'
                    ? 'border-rose-500/50 bg-rose-500/10'
                    : u.priority === 'Alta'
                    ? 'border-[#F27D16]/50 bg-[#F27D16]/10'
                    : 'border-[#00B4D8]/40 bg-[#00B4D8]/10'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    u.priority === 'Crítica'
                      ? 'bg-rose-600 text-white'
                      : u.priority === 'Alta'
                      ? 'bg-[#F27D16] text-white'
                      : 'bg-[#0077C8] text-white'
                  }`}>
                    {u.priority.toUpperCase()}
                  </span>
                  <span className="text-[11px] opacity-70">{fmtDateTime(u.date)}</span>
                </div>
                <div className="font-bold text-sm mb-0.5">{u.subject}</div>
                <div className="text-[11px] opacity-75 mb-2">De: {u.sender}</div>
                <p className="text-xs mb-2">{u.summary}</p>
                <div className="text-xs font-semibold text-[#F27D16] mb-3">Ação recomendada: {u.action}</div>
                <button
                  onClick={() => toggleResolved(u.id)}
                  className="text-[11px] font-bold px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20"
                >
                  {u.resolved ? 'Reabrir Urgência' : 'Marcar como Resolvida'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Marcos Orders to GPT */}
        <div className={`p-5 rounded-2xl border space-y-4 ${cardBg}`}>
          <h3 className="font-bold text-base flex items-center gap-2">
            <Bot className="w-4 h-4 text-[#00B4D8]" />
            Comando / Ordem para o GPT
          </h3>

          <form onSubmit={handleSendOrder} className="space-y-3">
            <textarea
              rows={3}
              value={command}
              onChange={e => setCommand(e.target.value)}
              placeholder="Ex: Resumir e-mails de fornecedores, priorizar cobranças da semana, redigir resposta para boleto..."
              className={`w-full p-3 rounded-xl border text-sm ${inputBg}`}
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <select value={priority} onChange={e => setPriority(e.target.value)} className={`px-3 py-2 rounded-xl border text-xs font-bold ${inputBg}`}>
                <option value="Crítica">Prioridade: Crítica</option>
                <option value="Alta">Prioridade: Alta</option>
                <option value="Média">Prioridade: Média</option>
              </select>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#F27D16] hover:bg-orange-600 text-white text-xs font-bold flex items-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                Enviar Ordem para GPT
              </button>
            </div>
          </form>

          <div className="space-y-3 max-h-[380px] overflow-y-auto pt-2 border-t border-inherit">
            {gptOrders.map(ord => (
              <div key={ord.id} className="p-3.5 rounded-xl border border-white/15 bg-white/5 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#00B4D8]">{ord.author} • {ord.priority}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    ord.status === 'Concluído'
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : ord.status === 'Executando'
                      ? 'bg-amber-500/20 text-amber-300 animate-pulse'
                      : 'bg-slate-500/20 text-slate-300'
                  }`}>
                    {ord.status}
                  </span>
                </div>
                <div className="text-sm font-semibold">"{ord.command}"</div>
                <div className="text-xs opacity-85 bg-black/20 p-2.5 rounded-lg border border-white/10">
                  <strong>Resposta GPT:</strong> {ord.response}
                </div>
                <div className="text-[10px] opacity-60">{fmtDateTime(ord.createdAt)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// VIEW: CONTAS A PAGAR / RECEBER & CONCILIAÇÃO DE CAIXA (ADMIN & SUBGESTORES)
// ============================================================================
function CashFlowView({
  initialCash,
  setInitialCash,
  receivables,
  setReceivables,
  payables,
  setPayables,
  orders,
  cardBg,
  inputBg,
  showToast,
}) {
  // New Receivable Form State
  const [recOsId, setRecOsId] = useState(orders[0]?.id || '');
  const [recClient, setRecClient] = useState('');
  const [recAmount, setRecAmount] = useState('');
  const [recMethod, setRecMethod] = useState('PIX');
  const [recLocation, setRecLocation] = useState('Unidade Senhor Smart BH (Balcão)');
  const [recDate, setRecDate] = useState(new Date().toISOString().split('T')[0]);

  // New Payable Form State
  const [payDesc, setPayDesc] = useState('');
  const [paySupplier, setPaySupplier] = useState('');
  const [payAmount, setPayAmount] = useState('');
  const [payMethod, setPayMethod] = useState('Boleto');
  const [payDate, setPayDate] = useState(new Date().toISOString().split('T')[0]);

  const fmtBRL = (val) => Number(val || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const totalReceber = useMemo(
    () => receivables.reduce((sum, r) => sum + Number(r.amount || 0), 0),
    [receivables]
  );
  const totalPagar = useMemo(
    () => payables.reduce((sum, p) => sum + Number(p.amount || 0), 0),
    [payables]
  );
  const projectedBalance = Number(initialCash || 0) + totalReceber - totalPagar;
  const isPositive = projectedBalance >= 0;

  const handleAddReceivable = (e) => {
    e.preventDefault();
    if (!recAmount) return;
    const linkedOs = orders.find(o => o.id === recOsId);
    const newRec = {
      id: `rec_${Date.now()}`,
      osId: recOsId || 'MANUAL',
      clientName: recClient.trim() || linkedOs?.clientName || 'Cliente Balcão',
      amount: parseFloat(recAmount),
      method: recMethod,
      location: recLocation,
      dueDate: new Date(`${recDate}T12:00:00`).toISOString(),
      status: 'Pendente',
    };
    setReceivables(prev => [newRec, ...prev]);
    setRecClient('');
    setRecAmount('');
    showToast('Conta a receber registrada.');
  };

  const handleAddPayable = (e) => {
    e.preventDefault();
    if (!payDesc.trim() || !payAmount) return;
    const newPay = {
      id: `pay_${Date.now()}`,
      description: payDesc.trim(),
      supplier: paySupplier.trim() || 'Fornecedor Geral',
      amount: parseFloat(payAmount),
      method: payMethod,
      dueDate: new Date(`${payDate}T12:00:00`).toISOString(),
      status: 'Pendente',
    };
    setPayables(prev => [newPay, ...prev]);
    setPayDesc('');
    setPaySupplier('');
    setPayAmount('');
    showToast('Conta a pagar registrada.');
  };

  const toggleReceivableStatus = (id) => {
    setReceivables(prev =>
      prev.map(r => r.id === id ? { ...r, status: r.status === 'Recebido' ? 'Pendente' : 'Recebido' } : r)
    );
    showToast('Status do recebimento atualizado.');
  };

  const togglePayableStatus = (id) => {
    const order = ['Pendente', 'Pago', 'Vencido'];
    setPayables(prev =>
      prev.map(p => {
        if (p.id !== id) return p;
        const next = order[(order.indexOf(p.status) + 1) % order.length];
        return { ...p, status: next };
      })
    );
    showToast('Status do pagamento atualizado.');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold flex items-center gap-2 text-white">
            <Wallet className="w-5 h-5 text-[#F27D16]" />
            Contas a Pagar / Receber & Conciliação de Caixa
          </h2>
          <p className="text-xs text-[#00B4D8]">
            Acesso restrito: Administrador Geral (Marcos) e Subgestores (Lucca e Guilherme)
          </p>
        </div>

        {/* Caixa Inicial Input */}
        <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#061E3D] border border-[#F27D16]/50">
          <label className="text-xs font-bold text-[#F27D16] whitespace-nowrap">Caixa Inicial (R$):</label>
          <input
            type="number"
            step="0.01"
            value={initialCash}
            onChange={e => setInitialCash(parseFloat(e.target.value) || 0)}
            className="w-32 px-2.5 py-1.5 rounded-lg bg-[#0D386E] border border-[#0077C8]/50 text-white font-extrabold text-sm focus:border-[#F27D16] focus:outline-none"
          />
        </div>
      </div>

      {/* Balance Projection Banner */}
      <div
        className={`p-5 rounded-2xl border-2 flex flex-wrap items-center justify-between gap-4 transition-colors ${
          isPositive
            ? 'bg-emerald-500/15 border-emerald-400 text-emerald-100'
            : 'bg-rose-500/15 border-rose-500 text-rose-100'
        }`}
      >
        <div className="flex items-center gap-3">
          {isPositive ? (
            <CheckCircle2 className="w-9 h-9 text-emerald-400 flex-shrink-0" />
          ) : (
            <AlertTriangle className="w-9 h-9 text-rose-400 flex-shrink-0" />
          )}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider opacity-85">
              {isPositive ? 'BALANÇO OK — CAIXA SOBRANDO' : 'ATENÇÃO — CAIXA FALTANDO'}
            </div>
            <div className="text-sm opacity-90">
              {isPositive
                ? 'Os recebimentos somados ao caixa inicial cobrem todas as contas a pagar.'
                : 'O valor projetado está abaixo do necessário para quitar todas as contas a pagar.'}
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs font-bold uppercase opacity-75">Saldo Final Projetado</div>
          <div className={`text-3xl font-extrabold ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
            {fmtBRL(projectedBalance)}
          </div>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className={`p-4 rounded-2xl border ${cardBg}`}>
          <div className="text-xs font-bold opacity-75 mb-1">Caixa Inicial</div>
          <div className="text-2xl font-extrabold text-[#00B4D8]">{fmtBRL(initialCash)}</div>
        </div>
        <div className={`p-4 rounded-2xl border ${cardBg}`}>
          <div className="text-xs font-bold opacity-75 mb-1">Total a Receber</div>
          <div className="text-2xl font-extrabold text-emerald-400">+ {fmtBRL(totalReceber)}</div>
        </div>
        <div className={`p-4 rounded-2xl border ${cardBg}`}>
          <div className="text-xs font-bold opacity-75 mb-1">Total a Pagar</div>
          <div className="text-2xl font-extrabold text-rose-400">- {fmtBRL(totalPagar)}</div>
        </div>
        <div className={`p-4 rounded-2xl border ${cardBg}`}>
          <div className="text-xs font-bold opacity-75 mb-1">Resultado (Sobra / Falta)</div>
          <div className={`text-2xl font-extrabold ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
            {fmtBRL(projectedBalance)}
          </div>
        </div>
      </div>

      {/* Two Columns: Contas a Receber & Contas a Pagar */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* CONTAS A RECEBER */}
        <div className={`rounded-2xl border overflow-hidden ${cardBg}`}>
          <div className="p-4 border-b border-inherit flex items-center justify-between">
            <h3 className="font-bold text-base flex items-center gap-2 text-emerald-400">
              <TrendingUp className="w-4 h-4" />
              Contas a Receber ({receivables.length})
            </h3>
          </div>

          <form onSubmit={handleAddReceivable} className="p-4 border-b border-inherit bg-[#061E3D]/60 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <select value={recOsId} onChange={e => setRecOsId(e.target.value)} className={`px-3 py-2 rounded-xl border text-xs ${inputBg}`}>
              <option value="MANUAL">Sem OS (Manual)</option>
              {orders.map(o => (
                <option key={o.id} value={o.id}>{o.id} — {o.clientName}</option>
              ))}
            </select>
            <input value={recClient} onChange={e => setRecClient(e.target.value)} placeholder="Cliente (opcional)" className={`px-3 py-2 rounded-xl border text-xs ${inputBg}`} />
            <input type="number" step="0.01" value={recAmount} onChange={e => setRecAmount(e.target.value)} placeholder="Valor R$" className={`px-3 py-2 rounded-xl border text-xs ${inputBg}`} />
            <select value={recMethod} onChange={e => setRecMethod(e.target.value)} className={`px-3 py-2 rounded-xl border text-xs ${inputBg}`}>
              <option>PIX</option>
              <option>Dinheiro</option>
              <option>Cartão de Crédito (1x)</option>
              <option>Cartão de Crédito (3x)</option>
              <option>Cartão de Débito</option>
              <option>Transferência</option>
            </select>
            <input value={recLocation} onChange={e => setRecLocation(e.target.value)} placeholder="Local (Ex: Balcão, Motoboy)" className={`px-3 py-2 rounded-xl border text-xs ${inputBg}`} />
            <div className="flex gap-2">
              <input type="date" value={recDate} onChange={e => setRecDate(e.target.value)} className={`flex-1 px-3 py-2 rounded-xl border text-xs ${inputBg}`} />
              <button type="submit" className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1">
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
          </form>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#0A2E5C]/80 text-white">
                <tr>
                  <th className="px-3 py-2.5">OS / Cliente</th>
                  <th className="px-3 py-2.5">Forma / Local</th>
                  <th className="px-3 py-2.5">Data</th>
                  <th className="px-3 py-2.5">Valor</th>
                  <th className="px-3 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-inherit">
                {receivables.map(r => (
                  <tr key={r.id} className="hover:bg-white/5">
                    <td className="px-3 py-2.5">
                      <div className="font-bold text-[#00B4D8]">{r.osId}</div>
                      <div className="opacity-80">{r.clientName}</div>
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="font-semibold">{r.method}</div>
                      <div className="opacity-70">{r.location}</div>
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap">{fmtDate(r.dueDate)}</td>
                    <td className="px-3 py-2.5 font-bold text-emerald-400 whitespace-nowrap">{fmtBRL(r.amount)}</td>
                    <td className="px-3 py-2.5">
                      <button
                        onClick={() => toggleReceivableStatus(r.id)}
                        className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                          r.status === 'Recebido' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                        }`}
                      >
                        {r.status}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* CONTAS A PAGAR */}
        <div className={`rounded-2xl border overflow-hidden ${cardBg}`}>
          <div className="p-4 border-b border-inherit flex items-center justify-between">
            <h3 className="font-bold text-base flex items-center gap-2 text-rose-400">
              <TrendingDown className="w-4 h-4" />
              Contas a Pagar ({payables.length})
            </h3>
          </div>

          <form onSubmit={handleAddPayable} className="p-4 border-b border-inherit bg-[#061E3D]/60 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input value={payDesc} onChange={e => setPayDesc(e.target.value)} placeholder="Descrição da conta" className={`px-3 py-2 rounded-xl border text-xs ${inputBg}`} />
            <input value={paySupplier} onChange={e => setPaySupplier(e.target.value)} placeholder="Fornecedor / Destino" className={`px-3 py-2 rounded-xl border text-xs ${inputBg}`} />
            <input type="number" step="0.01" value={payAmount} onChange={e => setPayAmount(e.target.value)} placeholder="Valor R$" className={`px-3 py-2 rounded-xl border text-xs ${inputBg}`} />
            <select value={payMethod} onChange={e => setPayMethod(e.target.value)} className={`px-3 py-2 rounded-xl border text-xs ${inputBg}`}>
              <option>Boleto</option>
              <option>PIX</option>
              <option>Débito Automático</option>
              <option>Cartão Corporativo</option>
              <option>Transferência</option>
            </select>
            <div className="sm:col-span-2 flex gap-2">
              <input type="date" value={payDate} onChange={e => setPayDate(e.target.value)} className={`flex-1 px-3 py-2 rounded-xl border text-xs ${inputBg}`} />
              <button type="submit" className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center gap-1">
                <Plus className="w-3.5 h-3.5" /> Add Conta
              </button>
            </div>
          </form>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#0A2E5C]/80 text-white">
                <tr>
                  <th className="px-3 py-2.5">Descrição / Fornecedor</th>
                  <th className="px-3 py-2.5">Forma</th>
                  <th className="px-3 py-2.5">Vencimento</th>
                  <th className="px-3 py-2.5">Valor</th>
                  <th className="px-3 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-inherit">
                {payables.map(p => (
                  <tr key={p.id} className="hover:bg-white/5">
                    <td className="px-3 py-2.5">
                      <div className="font-bold text-white">{p.description}</div>
                      <div className="opacity-70">{p.supplier}</div>
                    </td>
                    <td className="px-3 py-2.5">{p.method}</td>
                    <td className="px-3 py-2.5 whitespace-nowrap">{fmtDate(p.dueDate)}</td>
                    <td className="px-3 py-2.5 font-bold text-rose-400 whitespace-nowrap">{fmtBRL(p.amount)}</td>
                    <td className="px-3 py-2.5">
                      <button
                        onClick={() => togglePayableStatus(p.id)}
                        className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                          p.status === 'Pago'
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : p.status === 'Vencido'
                            ? 'bg-rose-500/20 text-rose-300'
                            : 'bg-amber-500/20 text-amber-300'
                        }`}
                      >
                        {p.status}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}