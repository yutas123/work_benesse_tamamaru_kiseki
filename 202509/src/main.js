import App from "./App.vue";
import { createPinia } from "pinia";
// import Colada from 'colada-plugin';
import { ViteSSG } from "vite-ssg/single-page";
import { useAppStore } from "./stores/useAppStore";
import 'core-js/features/promise/all-settled'
import { createPersistedState } from "pinia-plugin-persistedstate";

export const createApp = ViteSSG(App, ({ app, initialState }) => {
    const pinia = createPinia(); // Piniaを初期化し、Vueアプリケーションにインストール
    app.use(pinia); // PiniaをVueアプリケーション全体で利用可能にするための登録

    if (import.meta.env.SSR) {
        // this will be stringified and set to window.__INITIAL_STATE__
        initialState.pinia = pinia.state.value; // pinia.state.valueに保存されたストアの状態をinitialState.piniaにコピー
    } else {
        pinia.use(createPersistedState());
        pinia.state.value = initialState.pinia || {}; // サーバーから送信されたinitialState.piniaをpinia.state.valueに復元
        // on the client side, we restore the state
        // const Colada = import('colada-plugin')
        // pinia.use(Colada.PiniaColadaPlugin);
        // app.use(Colada);
    }

    const store = useAppStore(pinia);
    store.initialize();
});
