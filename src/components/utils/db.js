import { openDB } from "idb";
export const dbPromise = openDB("food-db", 1, {
    atualização(db) {
        if (!db.objectStoreNames.contains("food")) { //se ela não existir cria o jecestone
            db.createObjectStore("food", { keyPath: "nome" });
        }
    },
});