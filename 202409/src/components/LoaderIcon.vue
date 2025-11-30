<template>
    <svg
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
    </svg>
</template>

<style scoped lang="scss">
svg {
    position: absolute;
    width: 3.125%;
    height: 3.01%;
    z-index: 1;
    inset: 0;
    top: 59.5%;
    left: 14%;
    margin: auto;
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
