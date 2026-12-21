
function storage() {
    try { return window.localStorage || null; } catch (error) { return null; }
}

function opened() {
    const store = storage();
    if (!store) throw 'browser storage is unavailable';
    return store;
}

export function recoveryAvailable() {
    return storage() !== null;
}

export function recoveryLocks() {
    const locks = navigator.locks;
    return !!locks && typeof locks.request === 'function' && typeof locks.query === 'function';
}

export function recoveryGet(key) {
    return opened().getItem(key);
}

export function recoveryHas(key) {
    return opened().getItem(key) !== null;
}

export function recoverySet(key, value) {
    const store = opened();
    try {
        store.setItem(key, value);
    } catch (error) {
        if (error && (error.name === 'QuotaExceededError' || error.name === 'NS_ERROR_DOM_QUOTA_REACHED')) throw 'browser storage is full';
        throw String((error && error.message) || error);
    }
}

export function recoveryRemove(key) {
    const store = opened();
    try {
        store.removeItem(key);
    } catch (error) {
        throw String((error && error.message) || error);
    }
}

export function recoveryKeys(prefix) {
    const store = opened();
    const keys = [];
    for (let index = 0; index < store.length; index++) {
        const key = store.key(index);
        if (key && key.startsWith(prefix)) keys.push(key);
    }
    return keys.join('\n');
}

const released = new Map();

export function recoveryHold(name) {
    if (!navigator.locks) return Promise.resolve(false);
    return new Promise((resolve) => {
        try {
            navigator.locks.request(name, {ifAvailable: true}, (lock) => {
                if (!lock) { resolve(false); return null; }
                const held = new Promise((release) => released.set(name, release));
                resolve(true);
                return held;
            }).catch(() => resolve(false));
        } catch (_) {
            resolve(false);
        }
    });
}

export function recoveryRelease(name) {
    const release = released.get(name);
    if (release) { released.delete(name); release(); }
}

export function recoveryHeld() {
    if (!navigator.locks || !navigator.locks.query) return Promise.reject('this browser can\'t coordinate recovery between tabs');
    try {
        return navigator.locks.query()
            .then((state) => (state.held || []).map((lock) => lock.name).join('\n'))
            .catch((error) => { throw String((error && error.message) || error); });
    } catch (error) {
        return Promise.reject(String((error && error.message) || error));
    }
}
