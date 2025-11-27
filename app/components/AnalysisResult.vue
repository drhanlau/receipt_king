<template>
  <div class="bg-neo-accent border-3 border-neo-dark shadow-neo-lg p-6 sm:p-8 animate-fade-in">
    <h2 class="text-2xl font-black uppercase mb-6 border-b-3 border-neo-dark inline-block">
      Receipt Analysis
    </h2>

    <div class="space-y-4 font-mono">
      <div class="flex justify-between items-center border-b-3 border-neo-dark pb-2">
        <span class="font-bold">Merchant:</span>
        <span class="text-lg">{{ data.merchantName || 'Unknown' }}</span>
      </div>
      
      <div class="flex justify-between items-center border-b-3 border-neo-dark pb-2">
        <span class="font-bold">Date:</span>
        <span>{{ data.date || 'Unknown' }}</span>
      </div>

      <div class="py-4">
        <h3 class="font-bold mb-2 uppercase">Items:</h3>
        <ul class="space-y-2">
          <li v-for="(item, index) in data.items" :key="index" class="flex justify-between border-b border-neo-dark border-dashed pb-1">
            <span>{{ item.description }}</span>
            <span class="font-bold">{{ formatCurrency(item.amount) }}</span>
          </li>
        </ul>
      </div>

      <div class="flex justify-between items-center border-t-3 border-neo-dark pt-4 text-xl font-black bg-neo-white p-2 border-3 shadow-neo-sm">
        <span>TOTAL:</span>
        <span>{{ formatCurrency(data.totalAmount) }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  data: {
    merchantName?: string;
    date?: string;
    totalAmount?: string;
    items: Array<{ description: string; amount: string }>;
  }
}>();

const formatCurrency = (value: string | number | undefined) => {
  if (!value) return '0.00';
  // Remove currency symbols and other non-numeric chars except dot and minus
  const num = typeof value === 'string' ? parseFloat(value.replace(/[^0-9.-]+/g, '')) : value;
  return isNaN(num) ? value : num.toFixed(2);
};
</script>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.5s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
