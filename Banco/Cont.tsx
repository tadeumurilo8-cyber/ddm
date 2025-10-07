import * as SQLite from 'expo-sqlite';

// criar banco de dados
async function openDatabas() {
    try {
        const db = await SQLite.openDatabaseSync('etec.db');
        return db;
    } catch (error) {
        console.error("Erro ao abrir o banco de dados:", error);
        throw error;
    }
}
