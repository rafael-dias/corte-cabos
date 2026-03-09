<template>
  <div class="p-6 bg-gradient-to-br from-slate-50 to-gray-300 bg-slate-50 min-h-screen text-slate-800 font-sans">
    <div class="max-w-7xl mx-auto">
      <header class="mb-8 flex justify-between items-end border-b border-slate-300 pb-4">
        <div>
          <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight">Corte de Cabos</h1>
          <p class="text-slate-500"></p>
        </div>

        <label
          class="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg cursor-pointer transition-all shadow-md font-medium text-sm">
          Carregar CSV
          <input type="file" accept=".csv" @change="handleFileUpload" class="hidden" />
        </label>
      </header>

      <div v-for="(rows, signal) in groupedData" :key="signal"
        class="mb-12 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div class="bg-slate-800 px-5 py-3 flex justify-between items-center">
          <h2
            class="text-white font-bold tracking-wide text-lg underline decoration-indigo-400 decoration-2 underline-offset-4">
            Conexão: {{ signal }}
          </h2>
          <span class="text-slate-400 text-xs uppercase font-semibold">{{ rows.length }} conexões</span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead class="bg-slate-50 border-b border-slate-200 text-[11px] uppercase text-slate-500 tracking-wider">
              <tr>
                <th class="px-4 py-3 text-center w-20">Ordem</th>
                <th class="px-4 py-3">Origem (Device/Pin)</th>
                <th class="px-4 py-3">Destino (Device/Pin)</th>
                <th class="px-4 py-3 w-28 text-indigo-600 font-bold">Comprimento</th>
                <th class="px-4 py-3 w-28 text-indigo-600 font-bold">Espessura</th>
                <th class="px-4 py-3 w-28 text-indigo-600 font-bold">Cor</th>
                <!-- <th class="px-4 py-3 w-32 text-indigo-600 font-bold">Cable</th> -->
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="(row, index) in rows" :key="index" class="group hover:bg-indigo-50/50 transition-colors">
                <td class="px-4 py-3">
                  <div class="flex items-center justify-center gap-1">
                    <button @click="moveRow(signal, index, -1)" :disabled="index === 0"
                      class="p-1 bg-white hover:bg-slate-100 rounded border border-slate-200 disabled:opacity-20 shadow-sm text-xs">
                      ▲
                    </button>
                    <button @click="moveRow(signal, index, 1)" :disabled="index === rows.length - 1"
                      class="p-1 bg-white hover:bg-slate-100 rounded border border-slate-200 disabled:opacity-20 shadow-sm text-xs">
                      ▼
                    </button>
                  </div>
                </td>

                <td class="px-4 py-3 text-sm font-medium">{{ row['From Device name'] }}{{ row['From Pin'] }}</td>
                <td class="px-4 py-3 text-sm font-medium">{{ row['To Device name'] }}{{ row['To Pin'] }}</td>

                <td class="px-2 py-2">
                  <input v-model="row.Type"
                    class="w-full px-2 py-1 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-slate-50/50 hover:bg-white transition-all" />
                </td>
                <td class="px-2 py-2">
                  <input v-model="row.Colour"
                    class="w-full px-2 py-1 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-slate-50/50 hover:bg-white transition-all" />
                </td>
                <td class="px-2 py-2">
                  <input v-model="row['Cross-sec']"
                    class="w-full px-2 py-1 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-slate-50/50 hover:bg-white transition-all" />
                </td>
                <!-- <td class="px-2 py-2">
                  <input v-model="row['Cable name']"
                    class="w-full px-2 py-1 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-slate-50/50 hover:bg-white transition-all" />
                </td> -->
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <section v-if="Object.keys(groupedData).length > 0" class="mt-16 mb-20">
        <div class="flex items-center gap-3 mb-6">
          <div class="h-8 w-2 bg-indigo-600 rounded-full"></div>
          <h2 class="text-2xl font-bold text-slate-900 italic">Lista Etiquetas</h2>
        </div>

        <div class="bg-white rounded-xl shadow-lg border-2 border-slate-200 overflow-hidden">
          <table class="w-full text-left border-collapse">
            <thead class="bg-slate-900 text-slate-100 text-xs uppercase tracking-widest">
              <tr>
                <th class="px-6 py-4">DE </th>
                <th class="px-6 py-4">PARA </th>
                <th class="px-6 py-4">Comprimento</th>
                <th class="px-6 py-4">Espessura</th>
                <th class="px-6 py-4">Cor</th>
                <!-- <th class="px-6 py-4">Cable</th> -->
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              <tr v-for="(item, idx) in summaryData" :key="idx" class="hover:bg-slate-50 transition-colors">
                <td class="px-6 py-4 font-mono text-sm text-blue-700 font-semibold uppercase"><span
                    class="inline-flex items-center rounded-md bg-blue-400/10 px-2 py-1 text-xs font-medium text-slate-800 inset-ring inset-ring-blue-400/30">{{ item.from }}</span></td>
                <td class="px-6 py-4 font-mono text-sm  text-green-700 font-semibold uppercase"><span
                    class="inline-flex items-center rounded-md bg-green-400/10 px-2 py-1 text-xs font-medium text-slate-800 inset-ring inset-ring-green-500/20">{{ item.to }}</span></td>
                <td class="px-6 py-4 text-sm text-slate-600">{{ item.type }}</td>
                <td class="px-6 py-4 text-sm text-slate-600">{{ item.colour }}</td>
                <td class="px-6 py-4 text-sm text-slate-600">{{ item.cross }}</td>
                <!-- <td class="px-6 py-4 text-sm font-bold text-slate-900 uppercase">{{ item.cable }}</td> -->
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div v-else class="text-center py-32 bg-white rounded-3xl border-2 border-dashed border-slate-200">
        <p class="text-slate-400 font-medium">Aguardando upload do arquivo dados.csv...</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import Papa from 'papaparse';

const groupedData = ref({});

groupedData.value = { "#1": [{ "Signal": "#1", "From Device name": "-Q3", "From Pin": ":2", "To Device name": "-X2", "To Pin": ":9", "Wire/Core Number": "#1", "Type": "300", "Colour": "2mm", "Cross-sec": "azul", "Cable name": "" }, { "Signal": "#1", "From Device name": "-X2", "From Pin": ":9", "To Device name": "-B0.1", "To Pin": ":31", "Wire/Core Number": "#1", "Type": "250", "Colour": "2.5mm", "Cross-sec": "preto", "Cable name": "" }, { "Signal": "#1", "From Device name": "-B0", "From Pin": ":22", "To Device name": "-B0.1", "To Pin": ":21", "Wire/Core Number": "#1", "Type": "500", "Colour": "3mm", "Cross-sec": "vermelho", "Cable name": "" }, { "Signal": "#1", "From Device name": "-A3", "From Pin": ":1", "To Device name": "-U2", "To Pin": ":L", "Wire/Core Number": "#1", "Type": "200", "Colour": "5mm", "Cross-sec": "vermelho", "Cable name": "" }], "#2": [{ "Signal": "#2", "From Device name": "-B0", "From Pin": ":32", "To Device name": "-X2", "To Pin": ":11", "Wire/Core Number": "#2", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }, { "Signal": "#2", "From Device name": "-X2", "From Pin": ":11", "To Device name": "-B0.1", "To Pin": ":10", "Wire/Core Number": "#3", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }], "#3": [{ "Signal": "#3", "From Device name": "-B0.1", "From Pin": ":22", "To Device name": "-U1", "To Pin": ":6", "Wire/Core Number": "#3", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }, { "Signal": "#3", "From Device name": "-X2", "From Pin": ":10", "To Device name": "-X2", "To Pin": ":12", "Wire/Core Number": "#4", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }], "#4": [{ "Signal": "#4", "From Device name": "-B0.1", "From Pin": ":32", "To Device name": "-X2", "To Pin": ":12", "Wire/Core Number": "#4", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }, { "Signal": "#4", "From Device name": "-A4", "From Pin": ":10", "To Device name": "", "To Pin": "", "Wire/Core Number": "", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }, { "Signal": "#4", "From Device name": "-X2", "From Pin": ":12", "To Device name": "-A4", "To Pin": ":11", "Wire/Core Number": "#5", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }, { "Signal": "#4", "From Device name": "-U1", "From Pin": ":5", "To Device name": "-B1", "To Pin": ":13", "Wire/Core Number": "#6", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }], "#5": [{ "Signal": "#5", "From Device name": "-B1", "From Pin": ":14", "To Device name": "-X2", "To Pin": ":12", "Wire/Core Number": "#6", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }], "#6": [{ "Signal": "#6", "From Device name": "-P1", "From Pin": ":13", "To Device name": "-A4", "To Pin": ":14", "Wire/Core Number": "#7", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }, { "Signal": "#6", "From Device name": "-X2", "From Pin": ":14", "To Device name": "-A4", "To Pin": ":13", "Wire/Core Number": "#7", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }], "#7": [{ "Signal": "#7", "From Device name": "-S1", "From Pin": ":13", "To Device name": "-A6", "To Pin": ":0", "Wire/Core Number": "#8", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }, { "Signal": "#7", "From Device name": "-X2", "From Pin": ":14", "To Device name": "-A5", "To Pin": ":B", "Wire/Core Number": "#12", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }], "#8": [{ "Signal": "#8", "From Device name": "-QM1", "From Pin": ":14", "To Device name": "-X2", "To Pin": ":15", "Wire/Core Number": "#12", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }], "#12": [{ "Signal": "#12", "From Device name": "-X2", "From Pin": ":15", "To Device name": "-H2", "To Pin": ":X1", "Wire/Core Number": "#13", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }, { "Signal": "#12", "From Device name": "-S2", "From Pin": ":2(S)", "To Device name": "-B1", "To Pin": ":14", "Wire/Core Number": "#14", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }], "#13": [{ "Signal": "#13", "From Device name": "-A4", "From Pin": ":Q0", "To Device name": "-KA1", "To Pin": ":A1", "Wire/Core Number": "#15", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }], "#14": [{ "Signal": "#14", "From Device name": "-A4", "From Pin": ":Q1", "To Device name": "-Y1", "To Pin": ":+", "Wire/Core Number": "#20", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }], "#15": [{ "Signal": "#15", "From Device name": "-A4", "From Pin": ":Q2", "To Device name": "", "To Pin": "", "Wire/Core Number": "", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }], "#20": [{ "Signal": "#20", "From Device name": "-KA1", "From Pin": ":14", "To Device name": "", "To Pin": "", "Wire/Core Number": "", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }], "#L1": [{ "Signal": "#L1", "From Device name": "-X1", "From Pin": ":1", "To Device name": "-Q0", "To Pin": ":3", "Wire/Core Number": "#L2", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }, { "Signal": "#L1", "From Device name": "-Q0", "From Pin": ":1", "To Device name": "-Q0", "To Pin": ":5", "Wire/Core Number": "#L3", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }, { "Signal": "#L1", "From Device name": "-Q1", "From Pin": ":1", "To Device name": "", "To Pin": "", "Wire/Core Number": "", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }], "#L2": [{ "Signal": "#L2", "From Device name": "-X1", "From Pin": ":2", "To Device name": "", "To Pin": "", "Wire/Core Number": "", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }], "#L3": [{ "Signal": "#L3", "From Device name": "-X1", "From Pin": ":3", "To Device name": "", "To Pin": "", "Wire/Core Number": "", "Type": "", "Colour": "", "Cross-sec": "", "Cable name": "" }] }

const handleFileUpload = (event) => {
  const file = event.target.files[0];
  if (!file) return;

  Papa.parse(file, {
    header: true,
    skipEmptyLines: true,
    complete: (results) => {
      const data = results.data;
      const groups = {};
      data.forEach(row => {
        const signal = row.Signal || 'N/A';
        if (!groups[signal]) groups[signal] = [];
        groups[signal].push(row);
      });
      groupedData.value = ref({})
      groupedData.value = groups;
    },
    error: (err) => alert("Erro ao ler CSV: " + err.message)
  });
};

const moveRow = (signal, index, direction) => {
  const targetIndex = index + direction;
  const list = groupedData.value[signal];
  if (targetIndex < 0 || targetIndex >= list.length) return;

  // Troca de posição reativa
  const rowToMove = list.splice(index, 1)[0];
  list.splice(targetIndex, 0, rowToMove);
};

const summaryData = computed(() => {
  const summary = [];
  Object.keys(groupedData.value).forEach(signal => {
    groupedData.value[signal].forEach(row => {
      summary.push({
        // Formato pedido: Signal-Device:Pin
        from: `${row.Signal}${row['From Device name']}${row['From Pin']}`,
        // Formato pedido: Wire-Device:Pin (usa Signal se Wire Number estiver vazio)
        to: `${row['Wire/Core Number'] || row.Signal}${row['To Device name']}${row['To Pin']}`,
        type: row.Type,
        colour: row.Colour,
        cross: row['Cross-sec'],
        cable: row['Cable name']
      });
    });
  });
  return summary;
});
</script>