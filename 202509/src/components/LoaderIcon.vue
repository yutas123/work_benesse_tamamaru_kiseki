<script setup>
const baseURL = import.meta.env.VITE_APP_BASE_URL;
</script>
<template>
    <!-- <svg
        width="40"
        height="22"
        viewBox="0 0 40 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <g filter="url(#filter1_d_2007_1494)">
            <path
                d="M8 6.576C8 5.12 9.176 4 10.576 4C12.004 4 13.18 5.12 13.18 6.576C13.18 8.004 12.004 9.152 10.576 9.152C9.148 9.152 8 8.004 8 6.576Z"
                fill="white"
            />
        </g>
        <g filter="url(#filter2_d_2007_1494)">
            <path
                d="M17 6.576C17 5.12 18.176 4 19.576 4C21.004 4 22.18 5.12 22.18 6.576C22.18 8.004 21.004 9.152 19.576 9.152C18.148 9.152 17 8.004 17 6.576Z"
                fill="white"
            />
        </g>
        <g filter="url(#filter0_d_2007_1494)">
            <path
                d="M26 6.576C26 5.12 27.176 4 28.576 4C30.004 4 31.18 5.12 31.18 6.576C31.18 8.004 30.004 9.152 28.576 9.152C27.148 9.152 26 8.004 26 6.576Z"
                fill="white"
            />
        </g>
        <defs>
            <filter
                id="filter0_d_2007_1494"
                x="18"
                y="0"
                width="21.1799"
                height="21.1519"
                filterUnits="userSpaceOnUse"
                color-interpolation-filters="sRGB"
            >
                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                <feColorMatrix
                    in="SourceAlpha"
                    type="matrix"
                    values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                    result="hardAlpha"
                />
                <feOffset dy="4" />
                <feGaussianBlur stdDeviation="4" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix
                    type="matrix"
                    values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                />
                <feBlend
                    mode="normal"
                    in2="BackgroundImageFix"
                    result="effect1_dropShadow_2007_1494"
                />
                <feBlend
                    mode="normal"
                    in="SourceGraphic"
                    in2="effect1_dropShadow_2007_1494"
                    result="shape"
                />
            </filter>
            <filter
                id="filter1_d_2007_1494"
                x="0"
                y="0"
                width="21.1799"
                height="21.1519"
                filterUnits="userSpaceOnUse"
                color-interpolation-filters="sRGB"
            >
                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                <feColorMatrix
                    in="SourceAlpha"
                    type="matrix"
                    values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                    result="hardAlpha"
                />
                <feOffset dy="4" />
                <feGaussianBlur stdDeviation="4" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix
                    type="matrix"
                    values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                />
                <feBlend
                    mode="normal"
                    in2="BackgroundImageFix"
                    result="effect1_dropShadow_2007_1494"
                />
                <feBlend
                    mode="normal"
                    in="SourceGraphic"
                    in2="effect1_dropShadow_2007_1494"
                    result="shape"
                />
            </filter>
            <filter
                id="filter2_d_2007_1494"
                x="9"
                y="0"
                width="21.1799"
                height="21.1519"
                filterUnits="userSpaceOnUse"
                color-interpolation-filters="sRGB"
            >
                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                <feColorMatrix
                    in="SourceAlpha"
                    type="matrix"
                    values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                    result="hardAlpha"
                />
                <feOffset dy="4" />
                <feGaussianBlur stdDeviation="4" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix
                    type="matrix"
                    values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                />
                <feBlend
                    mode="normal"
                    in2="BackgroundImageFix"
                    result="effect1_dropShadow_2007_1494"
                />
                <feBlend
                    mode="normal"
                    in="SourceGraphic"
                    in2="effect1_dropShadow_2007_1494"
                    result="shape"
                />
            </filter>
        </defs>
    </svg> -->
    <!-- <img src="/assets/images/common/loading.png" alt="loading" /> -->
     <div class="loading-container">
        <img :src="`${baseURL}assets/images/common/loading_1.png`" alt="loading" class="loading-1" />
        <img :src="`${baseURL}assets/images/common/loading_2.png`" alt="loading" class="loading-2" />
        <img :src="`${baseURL}assets/images/common/loading_3.png`" alt="loading" class="loading-3" />
        <img :src="`${baseURL}assets/images/common/loading_4.png`" alt="loading" class="loading-4" />
        <img :src="`${baseURL}assets/images/common/loading_5.png`" alt="loading" class="loading-5" />
        <img :src="`${baseURL}assets/images/common/loading_6.png`" alt="loading" class="loading-6" />
        <img :src="`${baseURL}assets/images/common/loading_7.png`" alt="loading" class="loading-7" />
        <img :src="`${baseURL}assets/images/common/loading_8.png`" alt="loading" class="loading-8" />
    </div>
</template>

<style scoped lang="scss">
.loading-container {
    position: relative;
    width: calc(136 / 1280 * 100vw);
    height: calc(31 / 1280 * 100vw);
    max-width: 136px;
    max-height: 31px;
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    align-content: flex-end;
    align-items: center;
    top: calc(469 / 1280 * 100vw);
    left: calc(582 / 1280 * 100vw);
    position: absolute;
    z-index: 1;
    @media screen and (min-width: 1280px) {
      width: 136px;
      height: 31px;
      top: 469px;
      left: 582px;
    }
    
    img {
        width: auto;
        height: 100%;
        max-width: 100%;
        max-height: 100%;
        filter: drop-shadow(0px 0px 4px rgba(24, 8, 1, 1));
        transform: translateY(0);
    }
    --delay: 0.1s;
    .loading-1 { animation: bounce 0.8s infinite ease-in-out var(--delay); }
    .loading-2 { animation: bounce 0.8s infinite ease-in-out calc(var(--delay) * 2); }
    .loading-3 { animation: bounce 0.8s infinite ease-in-out calc(var(--delay) * 3); }
    .loading-4 { animation: bounce 0.8s infinite ease-in-out calc(var(--delay) * 4); }
    .loading-5 { animation: bounce 0.8s infinite ease-in-out calc(var(--delay) * 5); }
    .loading-6 { animation: bounce 0.8s infinite ease-in-out calc(var(--delay) * 6); }
    .loading-7 { animation: bounce 0.8s infinite ease-in-out calc(var(--delay) * 7); }
    .loading-8 { animation: bounce 0.8s infinite ease-in-out calc(var(--delay) * 8); }
}

@keyframes bounce {
    0% {
        transform: translateY(0);
    }
    20% {
        transform: translateY(-5px);
    }
    40% {
        transform: translateY(0);
    }
    60% {
        transform: translateY(0);
    }
    80% {
        transform: translateY(0);
    }
    100% {
        transform: translateY(0);
    }
}

svg {
    width: 3.125%;
    height: 3.01%;
    z-index: 1;
    transform: translate(55.7vw, 39.7vw);
    g {
        path {
            opacity: 0;
        }
        &:nth-child(1) {
            path {
                animation: l1 2s infinite linear;
            }
        }
        &:nth-child(2) {
            path {
                animation: l2 2s infinite linear;
            }
        }
        &:nth-child(3) {
            path {
                animation: l3 2s infinite linear;
            }
        }
    }
}
@keyframes bling {
    0% {
        opacity: 0;
    }
    16.67% {
        opacity: 0;
    }
    33.33% {
        opacity: 1;
    }
    50% {
        opacity: 1;
    }
    66.67% {
        opacity: 0;
    }
    83.33% {
        opacity: 0;
    }
    100% {
        opacity: 0;
    }
}
@keyframes l1 {
    0% {
        opacity: 1;
    }
    16.67% {
        opacity: 1;
    }
    33.33% {
        opacity: 0;
    }
    50% {
        opacity: 0;
    }
    66.67% {
        opacity: 0;
    }
    83.33% {
        opacity: 0;
    }
    100% {
        opacity: 0;
    }
}
@keyframes l2 {
    0% {
        opacity: 0;
    }
    16.67% {
        opacity: 0;
    }
    33.33% {
        opacity: 1;
    }
    50% {
        opacity: 1;
    }
    66.67% {
        opacity: 0;
    }
    83.33% {
        opacity: 0;
    }
    100% {
        opacity: 0;
    }
}
@keyframes l3 {
    0% {
        opacity: 0;
    }
    16.67% {
        opacity: 0;
    }
    33.33% {
        opacity: 0;
    }
    50% {
        opacity: 0;
    }
    66.67% {
        opacity: 1;
    }
    83.33% {
        opacity: 1;
    }
    100% {
        opacity: 0;
    }
}
</style>
