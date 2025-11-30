<script setup>
import { useAppStore } from "@/stores/useAppStore";
import LoaderIcon from "@/components/LoaderIcon.vue";

const appStore = useAppStore();
</script>

<template>
    <div class="loader" v-show="appStore.isLoading">
        <div class="loader__container">
            <!-- <img src="/assets/images/common/bg.webp" alt="" /> -->
            <LoaderIcon />
        </div>
    </div>
</template>

<style scoped lang="scss">
.loader {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
    &__container {
        width: 100%;
        height: 100%;
        max-width: 1280px;
        max-height: 731px;
        display: flex;
        justify-content: center;
        align-items: center;
        position: relative;
        background: url("/assets/images/common/bg.webp") no-repeat center center / 100% 100%;
        img {
            width: 100%;
            height: auto;
            max-width: 100%;
            max-height: 100%;
        }
    }
}
</style>
