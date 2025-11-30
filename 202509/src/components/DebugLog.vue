<script setup>
import { ref, watchEffect } from 'vue'
const props = defineProps({
    logs: {
        type: Array,
        default: () => []
    }
})
const showLog = ref(false)
watchEffect(() => {
    console.log(props.logs)
})
</script>
<template>
    <div
        class="debug-log"
        :style="{ height: showLog ? '30%' : '5%' }"
    >
        <div class="debug-log__container">
            <div class="debug-log__container__title">
                <p>
                    <button @click="showLog = !showLog">デバッグログ</button>
                </p>
            </div>
            <div class="debug-log__container__log" v-if="showLog">
                <p v-for="log in props.logs" :key="log">{{ log }}</p>
            </div>
        </div>
    </div>
</template>
<style scoped lang="scss">
.debug-log {
    position: fixed;
    top: 50px;
    right: 0;
    width: 30%;
    height: 5%;
    z-index: 100;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
    p{
        margin: 0;
    }
    &__container {
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.5);
        &__title {
            text-align: right;
        }
        &__log {
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
            justify-content: flex-start;
            align-items: flex-start;
            gap: 0.5em;
            p {
                color: white;
                font-size: 13px;
                line-height: 1;
            }
        }
    }
}
</style>