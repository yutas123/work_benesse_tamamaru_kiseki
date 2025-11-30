<script setup>
import { useAppStore } from "@/stores/useAppStore";
import LoaderIcon from "@/components/LoaderIcon.vue";
import LoaderIconDefault from "@/components/LoaderIconDefault.vue";
import { ref } from "vue";

const appStore = useAppStore();
const firstLoad = ref(true);
const handleClick = () => {
    firstLoad.value = false;
    appStore.isPrepared = true;
};
</script>

<template>
    <div class="loader" v-show="appStore.isLoading || firstLoad">
        <div class="loader__container" :class="{ 'loader__container--first': firstLoad }">
            <!-- <img src="/assets/images/common/bg.webp" alt="" /> -->
            <LoaderIcon v-show="appStore.isLoading" v-if="firstLoad" />
            <LoaderIconDefault v-show="appStore.isLoading" v-if="!firstLoad" />
            <div class="loader__button" @click="handleClick" v-if="firstLoad && !appStore.isLoading"></div>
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
        background: rgba(0, 0, 0, 0.5);
        &--first {
            display: flex;
            justify-content: flex-start;
            align-items: flex-start;    
            background: url("/assets/images/common/bg.webp") no-repeat center center / 100% 100%;
        }
    }
    &__button {
        position: absolute;
        top: calc(602 / 1280 * 100vw);
        left: calc(483 / 1280 * 100vw);
        width: calc(310 / 1280 * 100vw);
        height: calc(90 / 1280 * 100vw);
        background: url("/assets/images/common/btn_start_def.png") no-repeat center center / cover;
        &:active {
            background: url("/assets/images/common/btn_start_tap.png") no-repeat center center / cover;
        }
        @media (hover: hover) and (pointer: fine) {
            &:hover {
                background: url("/assets/images/common/btn_start_tap.png") no-repeat center center / cover;
            }
        }
        @media screen and (min-width: 1280px) {
            top: 602px;
            left: 483px;
            width: 310px;
            height: 90px;
        }
    }
}
</style>
