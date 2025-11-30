import App from "./App.vue";
import { createPinia } from "pinia";
// import Colada from 'colada-plugin';
import { ViteSSG } from "vite-ssg/single-page";
import { useAppStore } from "@/stores/useAppStore";

export const createApp = ViteSSG(App, ({ app, initialState }) => {
    const pinia = createPinia();
    app.use(pinia);

    if (import.meta.env.SSR) {
        // this will be stringified and set to window.__INITIAL_STATE__
        initialState.pinia = pinia.state.value;
    } else {
        pinia.state.value = initialState.pinia || {};
        // on the client side, we restore the state
        // const Colada = import('colada-plugin')
        // pinia.use(Colada.PiniaColadaPlugin);
        // app.use(Colada);
    }

    const store = useAppStore(pinia);
    store.initialize();
});
