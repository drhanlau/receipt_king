<template>
  <div class="min-h-screen bg-neo-bg font-sans text-neo-dark p-4 sm:p-8">
    <div class="max-w-3xl mx-auto">
      <header class="mb-8 text-center">
        <h1 class="text-4xl sm:text-6xl font-black uppercase tracking-tighter mb-2" style="text-shadow: 4px 4px 0px #2D3436;">
          Receipt King
        </h1>
        <p class="text-xl font-bold bg-neo-white inline-block px-4 py-2 border-3 border-neo-dark shadow-neo">
          Scan. Analyze. Conquer.
        </p>
      </header>

      <main class="space-y-8">
        <ReceiptUploader @analyze="handleAnalysis" />
        <AnalysisResult v-if="analysisData" :data="analysisData" />
      </main>

      <footer class="mt-12 text-center font-bold text-sm opacity-75">
        <p>&copy; {{ new Date().getFullYear() }} Receipt King. Powered by Gemini Pro.</p>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const analysisData = ref(null);

const handleAnalysis = (data: any) => {
  analysisData.value = data;
};
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;700&display=swap');

body {
  font-family: 'Space Grotesk', sans-serif;
}
</style>
