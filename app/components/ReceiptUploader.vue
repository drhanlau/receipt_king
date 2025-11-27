<template>
  <div class="bg-neo-white border-3 border-neo-dark shadow-neo-lg p-6 sm:p-8">
    <h2 class="text-2xl font-black uppercase mb-6 border-b-3 border-neo-dark inline-block">
      Upload Receipt
    </h2>

    <div class="space-y-6">
      <div 
        class="border-3 border-dashed border-neo-dark bg-gray-50 p-8 text-center cursor-pointer hover:bg-neo-accent transition-colors relative"
        @click="triggerFileInput"
        @dragover.prevent
        @drop.prevent="handleDrop"
      >
        <input 
          type="file" 
          ref="fileInput" 
          class="hidden" 
          accept="image/*" 
          capture="environment"
          @change="handleFileChange"
        />
        
        <div v-if="!previewUrl" class="space-y-2">
          <div class="text-4xl">📸</div>
          <p class="font-bold text-lg">Tap to snap or drop image here</p>
        </div>

        <div v-else class="relative">
          <img :src="previewUrl" alt="Receipt Preview" class="max-h-64 mx-auto border-3 border-neo-dark shadow-neo-sm" />
          <button 
            @click.stop="clearImage"
            class="absolute -top-4 -right-4 bg-neo-primary text-neo-white border-3 border-neo-dark w-8 h-8 flex items-center justify-center font-bold shadow-neo-sm hover:translate-y-1 hover:shadow-none transition-all"
          >
            X
          </button>
        </div>
      </div>

      <button 
        @click="analyzeReceipt" 
        :disabled="!selectedFile || isAnalyzing"
        class="w-full bg-neo-secondary text-neo-dark font-black text-xl py-4 border-3 border-neo-dark shadow-neo hover:-translate-y-1 hover:shadow-neo-lg active:translate-y-0 active:shadow-neo transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {{ isAnalyzing ? 'ANALYZING...' : 'ANALYZE RECEIPT' }}
      </button>
      
      <div v-if="error" class="bg-neo-primary text-white p-4 border-3 border-neo-dark shadow-neo font-bold">
        {{ error }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const emit = defineEmits(['analyze']);

const fileInput = ref<HTMLInputElement | null>(null);
const selectedFile = ref<File | null>(null);
const previewUrl = ref<string | null>(null);
const isAnalyzing = ref(false);
const error = ref<string | null>(null);

const triggerFileInput = () => {
  fileInput.value?.click();
};

const handleFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    processFile(target.files[0]);
  }
};

const handleDrop = (event: DragEvent) => {
  if (event.dataTransfer?.files && event.dataTransfer.files[0]) {
    processFile(event.dataTransfer.files[0]);
  }
};

const processFile = (file: File) => {
  if (!file.type.startsWith('image/')) {
    error.value = 'Please upload an image file.';
    return;
  }
  
  error.value = null;
  selectedFile.value = file;
  
  const reader = new FileReader();
  reader.onload = (e) => {
    previewUrl.value = e.target?.result as string;
  };
  reader.readAsDataURL(file);
};

const clearImage = () => {
  selectedFile.value = null;
  previewUrl.value = null;
  error.value = null;
  if (fileInput.value) {
    fileInput.value.value = '';
  }
};

const analyzeReceipt = async () => {
  if (!selectedFile.value) return;

  isAnalyzing.value = true;
  error.value = null;

  try {
    const formData = new FormData();
    formData.append('image', selectedFile.value);

    const data = await $fetch('/api/analyze', {
      method: 'POST',
      body: formData,
    });

    emit('analyze', data);
  } catch (err: any) {
    console.error(err);
    error.value = err.message || 'Failed to analyze receipt.';
  } finally {
    isAnalyzing.value = false;
  }
};
</script>
