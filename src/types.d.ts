/// <reference types="@types/geojson" />

declare module 'geojson' {
    export * from '@types/geojson';
}

declare module '*.geojson' {
    const content: GeoJSON.GeoJSON;
    export default content;
}