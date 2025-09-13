<template>
  <div class="no-empty">
    <svg class="icon" aria-hidden="true">
      <use xlink:href="#icon-meiyoushuju"></use>
    </svg>
    <div class="text">空空如也</div>
  </div>
</template>

<script setup>

const props = defineProps({
  title: {
    type: String,
    default: '空空如也'
  }
})
</script>

<style lang="scss" scoped>
.no-empty {
  height: 100%;
  display: flex;
  flex-flow: column;
  align-items: center;
  justify-content: center;

  .icon {
    width: 100px;
    height: 100px;
    color: #ccc;
  }

  .text {
    font-size: 16px;
    color: #ccc;
    margin-top: 10px;
  }
}
</style>