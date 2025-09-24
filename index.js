/*
 * Simple promise-based key value store, via IndexedDB and idb.js.
 * See: https://github.com/jakearchibald/idb
 */

import {openDB} from 'idb';

class IDBK{
    /**
     * Create a simple indexeddb backed key-store.
     * @param {string} name
     * @param {number=} version
     * @param {function=} schemaHandler
     */
    constructor(name, version, schemaHandler) {
        this.name = name;
        this.version = version || 1;
        this.schemaHandler = (schemaHandler || function(db){
            db.createObjectStore(this.name);
        }).bind(this);
    }

    async open(){
        const schemaHandler = this.schemaHandler;

        return openDB(this.name, this.version, {
            upgrade(db, oldVersion, newVersion, transaction){

                schemaHandler(db, oldVersion, newVersion, transaction);
            },
        });
    }

    /**
     * Retrieve the value indicated by `key` from the idb.
     * @param key
     * @returns {Promise<*>}
     */
    async get(key){
        return (await this.open()).get(this.name, key);
    }

    /**
     * Return all records in the idb.
     * @param query
     * @param count
     * @returns {Promise<Promise<*>|IDBRequest<any[]>|FormDataEntryValue[]|string[]>}
     */
    async getAll(query, count){
        return (await this.open()).getAll(this.name, query, count);
    }

    /**
     * Set a value on the idb.
     * Note that we use `put` here, which means we overwrite any values with the same key.
     * @param key
     * @param val
     * @returns {Promise<IDBRequest<IDBValidKey> | Promise<void>>}
     */
    async set(key, val){
        return (await this.open()).put(this.name, val, key);
    }

    /**
     * Remove a given entry.
     * @param key
     * @returns {Promise<void|boolean|Promise<boolean>|IDBRequest<undefined>>}
     */
    async remove(key){
        return (await this.open()).delete(this.name, key);
    }

    /**
     * Remove all entries.
     * @returns {Promise<*>}
     */
    async clear(){
        return (await this.open()).clear(this.name);
    }

    /**
     * Get an array of all keys in the idb.
     * @returns {Promise<IDBRequest<IDBValidKey[]>>}
     */
    async keys(){
        return (await this.open()).getAllKeys(this.name);
    }
}

export default IDBK;
