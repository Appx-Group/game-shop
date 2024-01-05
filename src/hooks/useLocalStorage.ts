export function useLocalStorage() {
    const getLocal = <T>(key: string): T => {
        return JSON.parse(localStorage.getItem(key) ?? "");
    };

    const setLocal = <T>(key: string, value: T) => {
        localStorage.setItem(key, JSON.stringify(value));
    };

    const updateLocal = <T>(key: string, newValue: T) => {
        localStorage.setItem(key, JSON.stringify(newValue));
    };

    return { getLocal, setLocal, updateLocal };
}
