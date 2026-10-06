/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_TMDB_API_KEY: String;
}

interface ImportMeta {
    readonly env : ImportMetaEnv;
}