<script setup>

</script>

<template>
    <router-view></router-view>
</template>

<style  lang="scss">
.layout{
  height: 100%;
  display: flex;
  flex-direction: column;
  .content{
    flex: 1;
    overflow-y: auto;
  }
}
</style>
